// Diorama low poly de la aldea (hub): casa, herrería, taberna, pozo, puerta de salida y decorado. Solo vista; devuelve edificios tocables y animaciones.
window.TT = window.TT || {};
(function () {
  var Gc = {}, Mc = {};
  function geo(k, f) { return Gc[k] || (Gc[k] = f()); }
  function mat(c, em) { var k = c + '|' + (em || 0); return Mc[k] || (Mc[k] = new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.95, metalness: 0, emissive: em || 0, emissiveIntensity: em ? 1 : 0 })); }
  function put(g, gm, col, x, y, z, em) { var o = new THREE.Mesh(gm, mat(col, em)); o.position.set(x, y, z); o.castShadow = !em; o.receiveShadow = true; g.add(o); return o; }
  function box(g, w, h, d, col, x, y, z, em) { return put(g, geo('b' + w + '_' + h + '_' + d, function () { return new THREE.BoxGeometry(w, h, d); }), col, x, y, z, em); }
  function cyl(g, a, b, h, s, col, x, y, z, em) { return put(g, geo('c' + a + '_' + b + '_' + h + '_' + s, function () { return new THREE.CylinderGeometry(a, b, h, s); }), col, x, y, z, em); }
  function cone(g, r, h, s, col, x, y, z) { return put(g, geo('o' + r + '_' + h + '_' + s, function () { return new THREE.ConeGeometry(r, h, s); }), col, x, y, z); }

  // Casas y objetos viven en un plano 8 x 12 (x a la derecha, z hacia la cámara). Las puertas miran a +z.
  var L = { house: { x: 1.8, z: 1.8 }, bar: { x: 5.6, z: 1.7 }, smith: { x: 1.5, z: 7.7 }, gate: { x: 4, z: 10.4 }, plaza: { x: 3.2, z: 5.4 }, center: { x: 4, z: 5.4 },
    david: { x: 4, z: 6.4, yaw: 0 }, tabernera: { x: 5.6, z: 3.6, yaw: 0 }, herrero: { x: 0.75, z: 9.1, yaw: 0.5 },
    helen: { x: 5.6, z: 4.8, yaw: Math.PI / 2 }, marta: { x: 7.2, z: 4.6, yaw: -Math.PI / 2 }, clara: { x: 6.4, z: 5.9, yaw: Math.PI } };

  // Edificio con cimiento, vigas, tejado a cuatro aguas, puerta, ventanas y chimenea. o: w,d,h,wall,roof,roofH,beam
  function building(o) {
    var g = new THREE.Group(), w = o.w, d = o.d, h = o.h, y0 = 0.14;
    box(g, w + 0.14, y0, d + 0.14, 0x7d7d88, 0, y0 / 2, 0);
    box(g, w, h, d, o.wall, 0, y0 + h / 2, 0);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (c) { box(g, 0.16, h + 0.04, 0.16, o.beam, c[0] * w / 2, y0 + h / 2, c[1] * d / 2); });
    box(g, w + 0.04, 0.1, d + 0.04, o.beam, 0, y0 + h * 0.52, 0);                                     // travesaño
    var rg = new THREE.Group(), rc = put(rg, geo('rf', function () { return new THREE.ConeGeometry(1, 1, 4); }), o.roof, 0, 0, 0); rc.rotation.y = Math.PI / 4;
    rg.scale.set((w + 0.55) / 1.4142, o.roofH, (d + 0.55) / 1.4142); rg.position.y = y0 + h + o.roofH / 2; g.add(rg);
    var dx = o.doorX || 0, fz = d / 2;
    box(g, 0.66, 0.96, 0.05, o.beam, dx, y0 + 0.48, fz + 0.02); box(g, 0.5, 0.82, 0.07, 0x4a2e1c, dx, y0 + 0.43, fz + 0.04);
    box(g, 0.05, 0.05, 0.09, 0xe8bd5a, dx + 0.16, y0 + 0.42, fz + 0.06);
    var wins = o.wins || [-0.9, 0.9];
    wins.forEach(function (x) { box(g, 0.44, 0.44, 0.05, o.beam, x, y0 + h * 0.62, fz + 0.02); box(g, 0.32, 0.32, 0.07, 0xffd98a, x, y0 + h * 0.62, fz + 0.04, 0xffb040); });
    var chx = o.chX === undefined ? w * 0.28 : o.chX, top = y0 + h + o.roofH;
    box(g, 0.34, 0.9, 0.34, 0x8a8d99, chx, top - o.roofH * 0.35, -d * 0.12);
    var smoke = [0, 1, 2].map(function (i) { var s = put(g, geo('sm', function () { return new THREE.IcosahedronGeometry(0.16, 0); }), 0xe4e4ec, chx, top + 0.3, -d * 0.12); s.castShadow = false; s.userData.ph = i / 3; s.userData.cx = chx; s.userData.y0 = top + 0.35; s.userData.cz = -d * 0.12; return s; });
    return { g: g, smoke: smoke, top: top, w: w, d: d, h: h, doorZ: fz };
  }

  function seg(g, a, b, wd, col) {                                    // tira de camino entre dos puntos
    var dx = b.x - a.x, dz = b.z - a.z, len = Math.sqrt(dx * dx + dz * dz), o = box(g, wd, 0.05, len + 0.1, col, (a.x + b.x) / 2, 0.025, (a.z + b.z) / 2); o.rotation.y = Math.atan2(dx, dz); o.castShadow = false;
  }
  function barrel(g, x, z) { cyl(g, 0.2, 0.22, 0.42, 7, 0x8a5a2a, x, 0.21, z); cyl(g, 0.225, 0.225, 0.05, 7, 0x4a3a2a, x, 0.12, z); cyl(g, 0.225, 0.225, 0.05, 7, 0x4a3a2a, x, 0.32, z); }
  function crate(g, x, z, r) { var o = box(g, 0.42, 0.42, 0.42, 0xa8783c, x, 0.21, z); o.rotation.y = r || 0; box(g, 0.44, 0.06, 0.44, 0x6b4a2a, x, 0.41, z).rotation.y = r || 0; }

  TT.LPHub = {
    L: L, kit: { mat: mat, put: put, box: box, cyl: cyl, cone: cone, geo: geo, building: building, seg: seg },
    // Construye el diorama dentro de scene. Devuelve { list: {house, smith, bar, gate}, update(dt, time), bump(id) }.
    build: function (scene) {
      var root = new THREE.Group(), list = {}, anim = { smoke: [], flames: [], glows: [] }, bumps = {};
      scene.add(root);
      if (TT.LPDetail) TT.LPDetail.ring(root, { cx: 4, cz: 5.4, ex: 5.3, ez: 7.1, y: -0.55, r0: 9, seed: 3 });   // anillo exterior: suelo, pinos y colinas
      // Suelo: losa de hierba sobre un zócalo de tierra y rocas en el borde.
      box(root, 9.4, 0.5, 12.8, 0x6fae4f, 4, -0.25, 5.4); box(root, 9.0, 0.9, 12.4, 0x7a5a3a, 4, -0.95, 5.4); box(root, 8.2, 0.9, 11.6, 0x5a4230, 4, -1.8, 5.4);
      for (var i = 0; i < 14; i++) { var ra = put(root, geo('rk', function () { return new THREE.IcosahedronGeometry(0.42, 0); }), i % 2 ? 0x8a8d99 : 0x767986, -0.6 + (i % 7) * 1.4, -0.9 - (i % 3) * 0.3, i < 7 ? -1.1 : 11.9); ra.scale.set(1.2, 1, 1); ra.rotation.set(i, i * 2, 0); }
      for (i = 0; i < 6; i++) { var rs = put(root, geo('rk', function () { return new THREE.IcosahedronGeometry(0.42, 0); }), 0x7a7d89, i % 2 ? -0.75 : 8.75, -0.9, 0.2 + i * 2.2); rs.rotation.set(i, i, 0); }
      // Caminos y plaza.
      var P = L.plaza, dirt = 0xc9a46a;
      seg(root, { x: L.house.x, z: 2.75 }, { x: L.house.x, z: 3.7 }, 0.7, dirt); seg(root, { x: L.house.x, z: 3.7 }, { x: 2.5, z: 4.5 }, 0.7, dirt);
      seg(root, { x: L.bar.x, z: 2.95 }, { x: L.bar.x, z: 3.9 }, 0.7, dirt); seg(root, { x: L.bar.x, z: 3.9 }, { x: 4.2, z: 4.7 }, 0.7, dirt);
      seg(root, { x: 3.4, z: 6.5 }, { x: 4, z: 7.4 }, 0.8, dirt); seg(root, { x: 4, z: 7.4 }, { x: 4, z: 11.6 }, 0.9, dirt); seg(root, { x: L.smith.x + 0.2, z: 8.8 }, { x: 4, z: 9.2 }, 0.6, dirt);
      var pl = cyl(root, 1.45, 1.5, 0.1, 10, 0xa8a8b4, P.x, 0.05, P.z); pl.rotation.y = 0.3;
      for (i = 0; i < 6; i++) { var a = i * 1.05; box(root, 0.3, 0.02, 0.3, 0x8a8a96, P.x + Math.cos(a) * 0.95, 0.11, P.z + Math.sin(a) * 0.95).rotation.y = a; }
      // Pozo.
      cyl(root, 0.5, 0.56, 0.5, 8, 0x8a8d99, P.x, 0.35, P.z); cyl(root, 0.38, 0.38, 0.04, 8, 0x4a8ad0, P.x, 0.58, P.z, 0x1a4a90);
      box(root, 0.07, 0.9, 0.07, 0x6b4a2a, P.x - 0.48, 0.95, P.z); box(root, 0.07, 0.9, 0.07, 0x6b4a2a, P.x + 0.48, 0.95, P.z); cone(root, 0.72, 0.4, 4, 0xa0472f, P.x, 1.6, P.z).rotation.y = Math.PI / 4;
      // Casa de David.
      var H = building({ w: 2.2, d: 1.8, h: 1.1, wall: 0xe8d9b8, beam: 0x7a5232, roof: 0xb4503c, roofH: 0.95, wins: [-0.7, 0.7], chX: 0.6 }); H.g.position.set(L.house.x, 0, L.house.z); root.add(H.g);
      var cx = L.house.x + 1.05; crate(root, cx, 2.9, 0.3); box(root, 0.5, 0.28, 0.32, 0x8a5a2a, L.house.x - 1.1, 0.14, 2.95); box(root, 0.52, 0.1, 0.34, 0xe8bd5a, L.house.x - 1.1, 0.31, 2.95);   // cofre
      for (i = 0; i < 4; i++) { box(root, 0.08, 0.4, 0.08, 0x8a6a42, 0.5 + i * 0.7, 0.2, 3.4 + (i % 2) * 0.01); }                                                               // valla
      box(root, 2.2, 0.06, 0.06, 0x8a6a42, 1.5, 0.3, 3.4);
      // Taberna: dos alturas, cartel con jarra y barriles.
      var T = building({ w: 3.2, d: 2.4, h: 1.5, wall: 0xd9b88a, beam: 0x5e3e26, roof: 0x8a3a2a, roofH: 1.1, wins: [-1.05, 1.05], doorX: 0, chX: 1.0 }); T.g.position.set(L.bar.x, 0, L.bar.z); root.add(T.g);
      box(T.g, 3.3, 0.12, 0.1, 0x5e3e26, 0, 0.14 + 1.5 * 0.98, 1.2); [-0.7, 0.7].forEach(function (x) { box(T.g, 0.36, 0.36, 0.05, 0xffd98a, x, 1.25, 1.22, 0xffb040); box(T.g, 0.44, 0.44, 0.04, 0x5e3e26, x, 1.25, 1.2); });
      box(T.g, 0.06, 0.06, 0.6, 0x4a2e1c, 1.55, 1.1, 1.4); var sg = box(T.g, 0.5, 0.4, 0.06, 0xe8bd5a, 1.55, 0.88, 1.68); cyl(T.g, 0.1, 0.09, 0.16, 6, 0x8a5a2a, 1.55, 0.88, 1.72);
      barrel(root, 7.55, 3.0); barrel(root, 7.9, 3.3); barrel(root, 7.5, 3.5);
      // Mesa de la taberna con taburetes.
      cyl(root, 0.5, 0.5, 0.06, 8, 0xa8783c, 6.4, 0.62, 4.85); cyl(root, 0.08, 0.1, 0.6, 5, 0x6b4a2a, 6.4, 0.3, 4.85);
      [[5.7, 4.85], [7.1, 4.85], [6.4, 5.6]].forEach(function (s) { cyl(root, 0.18, 0.2, 0.3, 6, 0x8a5a2a, s[0], 0.15, s[1]); });
      cyl(root, 0.07, 0.06, 0.12, 6, 0xc9a46a, 6.25, 0.72, 4.8);
      // Herrería: edificio, fragua con brasas, yunque y chimenea con humo.
      var Sm = building({ w: 2.2, d: 2.0, h: 1.1, wall: 0xb8b0a0, beam: 0x4a3a2a, roof: 0x3f6fa8, roofH: 0.9, wins: [-0.72], doorX: 0.5, chX: -0.5 }); Sm.g.position.set(L.smith.x, 0, L.smith.z); root.add(Sm.g);
      var fg = new THREE.Group(); fg.position.set(L.smith.x + 1.55, 0, L.smith.z + 0.3); root.add(fg);
      box(fg, 0.7, 0.5, 0.6, 0x6a6a76, 0, 0.25, 0); var coals = box(fg, 0.5, 0.06, 0.4, 0xff7a2a, 0, 0.52, 0, 0xff5a10); anim.glows.push(coals);
      var an = new THREE.Group(); an.position.set(3.3, 0, 8.65); root.add(an); box(an, 0.3, 0.3, 0.3, 0x5a3a22, 0, 0.15, 0); box(an, 0.56, 0.14, 0.24, 0x3a3a44, 0, 0.37, 0); box(an, 0.18, 0.1, 0.22, 0x3a3a44, 0.34, 0.37, 0);
      // Puerta de salida: dos postes, dintel con tejadillo, antorchas y camino.
      var G = new THREE.Group(); G.position.set(L.gate.x, 0, L.gate.z); root.add(G);
      box(G, 0.34, 1.9, 0.34, 0x6b4a2a, -1.15, 0.95, 0); box(G, 0.34, 1.9, 0.34, 0x6b4a2a, 1.15, 0.95, 0); box(G, 2.9, 0.26, 0.4, 0x7a5232, 0, 1.85, 0); box(G, 2.5, 0.14, 0.3, 0x4a3a2a, 0, 1.62, 0);
      [-1, 1].forEach(function (sd) { var sl = box(G, 1.75, 0.09, 0.62, 0x9a6a3a, sd * 0.78, 2.22, 0); sl.rotation.z = -sd * 0.38; });           // tejadillo a dos aguas
      box(G, 0.1, 0.1, 0.66, 0x6b4a2a, 0, 2.5, 0);
      box(G, 0.4, 0.28, 0.06, 0xe8bd5a, 0, 1.2, 0.2, 0x5a3a08);                                        // placa
      [-1.7, 1.7].forEach(function (x) { var t = TT.LPProps.torch(); t.g.position.set(x, 0, 0.5); root.add(t.g); t.g.position.x += L.gate.x; t.g.position.z += L.gate.z; anim.flames.push(t.flame); });
      var lamp = TT.LPProps.torch(); lamp.g.position.set(P.x + 1.55, 0, P.z - 0.9); root.add(lamp.g); anim.flames.push(lamp.flame);
      // Árboles y rocas de decorado.
      [[-0.1, -0.3], [3.7, -0.5], [7.9, -0.2], [8.3, 2.3], [8.1, 6.1], [8.2, 8.6], [-0.1, 4.9], [-0.1, 10.9], [7.3, 10.2], [8.3, 11.2], [0.1, 3.8], [4.5, 0.2]].forEach(function (t, k) { var tr = TT.LPProps.tree(k + 1); tr.position.set(t[0], 0, t[1]); tr.scale.multiplyScalar(1.25); root.add(tr); });
      [[7.3, 7.6], [0.4, 10.4], [7.8, 9.4], [3.0, 11.1]].forEach(function (t, k) { var r = TT.LPProps.rock(k + 2); r.position.set(t[0], 0, t[1]); root.add(r); });
      [[2.2, 5.0], [4.6, 6.6], [5.2, 8.2], [6.6, 7.0], [1.0, 6.3]].forEach(function (t, k) { var bsh = put(root, geo('bs', function () { return new THREE.IcosahedronGeometry(0.22, 0); }), k % 2 ? 0x4c8a3a : 0x5a9a44, t[0], 0.12, t[1]); bsh.scale.set(1.2, 0.8, 1.2); });
      list.house = { g: H.g, top: H.top, door: { x: L.house.x, z: 2.7 } }; list.bar = { g: T.g, top: T.top, door: { x: L.bar.x, z: 2.9 } };
      list.smith = { g: Sm.g, top: Sm.top, door: { x: L.smith.x + 0.5, z: 8.7 } }; list.gate = { g: G, top: 2.5, door: { x: L.gate.x, z: L.gate.z } };
      var pk = { house: [2.4, H.top, 2.0], bar: [3.4, T.top, 2.6], smith: [3.2, Sm.top, 2.2], gate: [3.2, 2.4, 1.2] };
      Object.keys(list).forEach(function (k) {                                                           // cajas invisibles para tocar
        var s = pk[k], b = new THREE.Mesh(geo('pk' + s.join('_'), function () { return new THREE.BoxGeometry(s[0], s[1], s[2]); }), new THREE.MeshBasicMaterial({ visible: false }));
        b.position.set(list[k].g.position.x + (k === 'smith' ? 0.5 : 0), s[1] / 2, list[k].g.position.z); b.userData.hub = k; list[k].pick = b; root.add(b);
      });
      [H, T, Sm].forEach(function (b) { b.smoke.forEach(function (s) { anim.smoke.push(s); }); });
      return {
        list: list, root: root,
        bump: function (id) { bumps[id] = 0.35; },                                                      // rebote al tocar un edificio
        update: function (dt, time) {
          anim.smoke.forEach(function (s) { var p = (time * 0.35 + s.userData.ph) % 1; s.position.set(s.userData.cx + Math.sin(p * 6 + s.userData.ph * 9) * 0.12, s.userData.y0 + p * 1.1, s.userData.cz); var k = 0.4 + p * 0.9; s.scale.set(k, k, k); s.visible = p < 0.95; });
          anim.flames.forEach(function (f, i) { var kk = 1 + 0.18 * Math.sin(time * 13 + i) + 0.08 * Math.sin(time * 29 + i); f.scale.set(kk, 1.1 - (kk - 1) * 1.2, kk); });
          anim.glows.forEach(function (m) { m.scale.y = 1 + 0.3 * Math.sin(time * 9); });
          Object.keys(bumps).forEach(function (k) {
            var b = bumps[k] = Math.max(0, bumps[k] - dt), s = Math.sin(Math.PI * (1 - b / 0.35)) * 0.06;
            list[k].g.scale.set(1 + s * 0.4, 1 - s, 1 + s * 0.4); if (!b) { list[k].g.scale.set(1, 1, 1); delete bumps[k]; }
          });
        }
      };
    }
  };
})();
// FIN DE ARCHIVO
