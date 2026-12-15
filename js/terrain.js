// Terreno 3D de bloques, agua y puente. Solo vista: lee TT.Map, no lo modifica.
window.TT = window.TT || {};
(function () {
  var P = TT.PAL, PX = TT.PX, M = TT.Map, LV = M.LV, hex = TT.hex;
  var BED_Y = -0.45, WATER_Y = 0.3, BASE_Y = -0.5;

  // Low poly: color liso con variación leve por casilla (sin texturas pixel).
  function shade(c, k) { var r = Math.min(255, Math.round(((c >> 16) & 255) * k)), g = Math.min(255, Math.round(((c >> 8) & 255) * k)), b = Math.min(255, Math.round((c & 255) * k)); return (r << 16) | (g << 8) | b; }
  function dusk(c) { var r = (c >> 16) & 255, g = (c >> 8) & 255, b = c & 255, m = (r + g + b) / 3; return (Math.round((r * 0.4 + m * 0.6) * 0.5 + 8) << 16) | (Math.round((g * 0.4 + m * 0.6) * 0.5 + 10) << 8) | Math.round((b * 0.4 + m * 0.6) * 0.52 + 22); }   // gris azulado oscuro
  function sandy(c) { var l = (((c >> 16) & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + (c & 255) * 0.11) / 255; return shade(0xe0b870, 0.55 + l * 0.9); }   // desierto: cualquier color del mapa pasa a tono de arena según su luminosidad
  function flat(c, k) { var v = typeof c === 'string' ? hex(c) : c; if (M.theme === 'desert') v = sandy(v); if (M.theme === 'grave' || M.theme === 'cave' || M.theme === 'hall') v = dusk(v); return new THREE.MeshLambertMaterial({ color: shade(v, k || 1) }); }

  function lambert(canvas, repeatY) {
    var t = PX.tex(canvas, !!repeatY);
    if (repeatY) t.repeat.set(1, repeatY);
    return new THREE.MeshLambertMaterial({ map: t });
  }

  TT.Terrain = {
    build: function (scene, quality) {
      var group = new THREE.Group(), pick = [], shadows = !!(quality && quality.shadows);
      var topGeo = new THREE.BoxGeometry(1, LV, 1), baseGeo = {};
      var topM = [], sideM = [], baseM = {};

      // Materiales compartidos: 3 alturas x 2 variantes.
      for (var h = 0; h < 4; h++) {
        topM[h] = []; sideM[h] = [];
        for (var v = 0; v < 2; v++) {
          if (TT.LP) { topM[h][v] = flat(P.terrain[h].top, v ? 0.93 : 1.06); sideM[h][v] = flat(P.terrain[h].side, v ? 0.93 : 1.0); continue; }
          topM[h][v] = lambert(PX.topTile(P.terrain[h].top, 11 + h * 7 + v));
          sideM[h][v] = lambert(PX.sideTile(P.terrain[h].top, P.terrain[h].side, 31 + h * 5 + v));
        }
      }
      var soilTop = [], soilSide = [];                                        // tierra (casillas 'D'): 4 alturas x 2 variantes, más clara cuanto más alta
      for (h = 0; h < 4; h++) { soilTop[h] = [flat(P.soil.top, 0.9 + h * 0.06), flat(P.soil.top, 0.84 + h * 0.06)]; soilSide[h] = [flat(P.soil.side, 1), flat(P.soil.side, 0.92)]; }
      var dirtCanvas = PX.sideTile(P.dirt, P.dirt, 77);
      var sandTop = TT.LP ? flat('#B09A6A') : lambert(PX.topTile('#8C7A55', 5)), sandSide = TT.LP ? flat('#7A6646') : lambert(PX.sideTile('#8C7A55', P.dirt, 6));

      function baseMat(n) {
        if (!baseM[n]) baseM[n] = TT.LP ? flat(P.dirt, 0.85) : lambert(dirtCanvas, n);
        return baseM[n];
      }
      function addMesh(geo, mat, x, y, z, cell, isPick) {
        var m = new THREE.Mesh(geo, mat);
        m.position.set(x, y, z);
        m.castShadow = shadows; m.receiveShadow = shadows;
        if (cell) m.userData.cell = cell;
        group.add(m);
        if (isPick) pick.push(m);
        return m;
      }

      for (var y = 0; y < M.N; y++) {
        for (var x = 0; x < M.N; x++) {
          var c = M.cells[y][x], v = (x + y) % 2, top = M.topY(x, y);
          if (c.type === 'deep') continue;
          if (c.type === 'ford') {
            var fh = top - BASE_Y, fg = new THREE.BoxGeometry(1, fh, 1);
            addMesh(fg, [sandSide, sandSide, sandTop, sandSide, sandSide, sandSide], x, BASE_Y + fh / 2, y, c, true);
            continue;
          }
          if (c.type === 'bridge') { TT.Terrain._bridge(group, x, y, top, shadows, pick, c); continue; }
          // Bloque superior (con hierba) + columna de tierra debajo.
          var s = c.soil && TT.LP ? soilSide[c.h][v] : sideM[c.h][v], tm = c.soil && TT.LP ? soilTop[c.h][v] : topM[c.h][v];
          addMesh(topGeo, [s, s, tm, s, s, s], x, top - LV / 2, y, c, true);
          var n = c.h + 1;
          if (!baseGeo[n]) baseGeo[n] = new THREE.BoxGeometry(1, n * LV, 1);
          var bm = baseMat(n);
          addMesh(baseGeo[n], bm, x, BASE_Y + (n * LV) / 2, y, null, false);
        }
      }

      // Lecho del río (oscuro) bajo el agua profunda; solo en escenarios con agua.
      var hasWater = M.cells.some(function (r) { return r.some(function (q) { return q.type === 'deep' || q.type === 'ford'; }); }), water, wmat, wt;
      if (hasWater) {
      var bed = new THREE.Mesh(new THREE.PlaneGeometry(M.N, M.N), new THREE.MeshLambertMaterial({ color: 0x1d2b3a }));
      bed.rotation.x = -Math.PI / 2; bed.position.set(M.N / 2 - 0.5, BED_Y, M.N / 2 - 0.5);
      group.add(bed);

      // Agua: un solo plano animado por desplazamiento de textura.
      wt = PX.tex(PX.waterTile(P.water.deep, P.water.foam, 9), true);
      wt.repeat.set(M.N / 2, M.N / 2);
      wmat = TT.LP ? new THREE.MeshStandardMaterial({ color: 0x3f7fb8, transparent: true, opacity: 0.82, roughness: 0.25, metalness: 0.1, emissive: 0x1a4a7a, emissiveIntensity: 0.35 }) : new THREE.MeshBasicMaterial({ map: wt, color: 0xc8c8c8, transparent: true, opacity: 0.8 });
      water = new THREE.Mesh(new THREE.PlaneGeometry(M.N, M.N), wmat);
      water.rotation.x = -Math.PI / 2; water.position.set(M.N / 2 - 0.5, WATER_Y, M.N / 2 - 0.5);
      water.userData.water = true;
      group.add(water); pick.push(water);
      }

      if (TT.LP && TT.LPDetail) TT.LPDetail.build(group, M, shadows);          // matas, flores, riscos, anillo exterior
      scene.add(group);
      var acc = 0;
      return {
        group: group, pickables: pick, water: water,
        update: function (dt) {
          acc += dt * 0.6;
          var q = Math.floor(acc * 8) / 8; // pasos discretos: aspecto pixel
          if (!hasWater) return;
          if (TT.LP) { wmat.emissiveIntensity = 0.35 + 0.12 * Math.sin(acc * 3); wmat.opacity = 0.8 + 0.04 * Math.sin(acc * 2.1); return; }
          wt.offset.set(q * 0.12, q * 0.05);
        }
      };
    },

    _bridge: function (group, x, y, top, shadows, pick, cell) {
      var plank = TT.LP ? flat(P.wood.light) : new THREE.MeshLambertMaterial({ map: (function () {
        var t = PX.tex(PX.plankTile(P.wood, 3), true); t.repeat.set(1, 1); return t;
      })() });
      var dark = new THREE.MeshLambertMaterial({ color: hex(P.wood.dark) });
      var mid = new THREE.MeshLambertMaterial({ color: hex(P.wood.mid) });
      function box(w, h, d, mat, px, py, pz, isPick) {
        var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
        m.position.set(px, py, pz); m.castShadow = shadows; m.receiveShadow = shadows;
        group.add(m);
        if (isPick) { m.userData.cell = cell; pick.push(m); }
      }
      box(0.9, 0.1, 1, plank, x, top - 0.05, y, true);          // tablero
      box(0.06, 0.22, 1, mid, x - 0.42, top + 0.11, y);         // barandillas
      box(0.06, 0.22, 1, mid, x + 0.42, top + 0.11, y);
      var zs = [-0.45, 0.45];
      for (var i = 0; i < 2; i++) {                             // postes hasta el lecho
        var ph = top - BED_Y;
        box(0.1, ph, 0.1, dark, x - 0.42, BED_Y + ph / 2, y + zs[i]);
        box(0.1, ph, 0.1, dark, x + 0.42, BED_Y + ph / 2, y + zs[i]);
      }
    }
  };
})();
// FIN DE ARCHIVO
