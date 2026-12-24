// Detalle low poly del terreno (solo vista): matas, flores, piedrecillas, arbustos, rocas en los riscos y, fuera del tablero, un anillo de pinos y colinas.
// Todo se hornea en 2 mallas con colores por vértice (1 llamada de dibujo cada una; las rocas proyectan sombra). Determinista: mismo mapa, mismo decorado.
window.TT = window.TT || {};
(function () {
  var G = {};
  function geo(k, f) { return G[k] || (G[k] = f()); }
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function col(c, k) { var r = Math.min(255, ((c >> 16) & 255) * k), g = Math.min(255, ((c >> 8) & 255) * k), b = Math.min(255, (c & 255) * k); return [r / 255, g / 255, b / 255]; }

  // Acumulador de piezas: cada una con geometría, color, posición, giro y escala.
  function Bake() { this.p = []; this.n = []; this.c = []; this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler(); this.t = new THREE.Vector3(); this.s = new THREE.Vector3(); }
  Bake.prototype.add = function (g, c, x, y, z, sx, sy, sz, rx, ry, rz) {
    this.e.set(rx || 0, ry || 0, rz || 0); this.q.setFromEuler(this.e); this.t.set(x, y, z); this.s.set(sx, sy, sz); this.m.compose(this.t, this.q, this.s);
    var q = g.index ? g.toNonIndexed() : g.clone(); q.applyMatrix4(this.m);
    var p = q.getAttribute('position').array, nn = q.getAttribute('normal').array, i;
    for (i = 0; i < p.length; i++) { this.p.push(p[i]); this.n.push(nn[i]); }
    for (i = 0; i < p.length / 3; i++) this.c.push(c[0], c[1], c[2]);
  };
  Bake.prototype.mesh = function (shadow) {
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.p), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.n), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(this.c), 3));
    var m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.95, metalness: 0 }));
    m.castShadow = !!shadow; m.receiveShadow = true; m.frustumCulled = false; return m;
  };

  var GRASS = [0x4f8a38, 0x62a043, 0x76b24e], DRY = [0xa89a58, 0xb8a866], FLOWER = [0xf2d04a, 0xf0f0f4, 0xd96a9a, 0x8ab4f0], STONE = [0x8a8d99, 0x767986, 0x9a9da8, 0x6a6d78], SOIL = [0x7d5d3a, 0x8a6a42];
  var DX = [[0, -1], [1, 0], [0, 1], [-1, 0]];

  TT.LPDetail = {
    // group: grupo del terreno; M: TT.Map; shadows: ¿hay sombras reales?
    build: function (group, M, shadows) {
      if (!THREE.BufferGeometry || !THREE.Matrix4 || THREE.noMerge) return;            // pruebas con THREE falso
      if (M.theme === 'desert' && TT.LPDetail.desert) return TT.LPDetail.desert(group, M, shadows);   // escenarios del desierto: js/lpdetail_desert.js
      var T = THREE, LV = M.LV, R = rng(M.id === 'river' ? 11 : 29), soft = new Bake(), hard = new Bake(), x, y, i, j;
      var cone = geo('c', function () { return new T.ConeGeometry(1, 1, 4); }), ico = geo('i', function () { return new T.IcosahedronGeometry(1, 0); }), cyl = geo('y', function () { return new T.CylinderGeometry(1, 1, 1, 5); }), cone6 = geo('c6', function () { return new T.ConeGeometry(1, 1, 6); });
      function pick(a) { return a[Math.floor(R() * a.length)]; }
      var HL = M.theme === 'hall', GV = M.theme === 'grave' || M.theme === 'cave' || HL, DEADG = [0x45503f, 0x3a4536, 0x535c46];
      for (y = 0; y < M.N; y++) for (x = 0; x < M.N; x++) {
        var c = M.cells[y][x], top = M.topY(x, y), lit = 0.92 + c.h * 0.05;
        if (c.type !== 'ground' && c.type !== 'tree' && c.type !== 'rock') continue;
        var free = c.type === 'ground';
        if (free) {
          var tufts = HL ? 0 : c.soil ? (R() < 0.2 ? 1 : 0) : (R() < 0.5 ? 1 + (R() < 0.3 ? 1 : 0) : 0);
          for (i = 0; i < tufts; i++) {                                                  // mata: tres hojas cónicas
            var tx = x + (R() - 0.5) * 0.8, tz = y + (R() - 0.5) * 0.8, base = GV ? pick(DEADG) : c.soil ? pick(DRY) : pick(GRASS), hh = 0.14 + R() * 0.14;
            for (j = 0; j < 3; j++) soft.add(cone, col(base, lit * (0.9 + j * 0.08)), tx + (j - 1) * 0.035, top + hh / 2, tz + (j % 2) * 0.03, 0.022, hh, 0.022, (j - 1) * 0.25, j, (1 - j) * 0.2);
          }
          if (!GV && !c.soil && R() < 0.1) { var fx = x + (R() - 0.5) * 0.7, fz = y + (R() - 0.5) * 0.7; soft.add(cyl, col(0x3f7a2e, lit), fx, top + 0.08, fz, 0.008, 0.16, 0.008); soft.add(ico, col(pick(FLOWER), 1), fx, top + 0.17, fz, 0.05, 0.04, 0.05, R() * 3, R() * 3); }   // flor
          var peb = c.soil ? (R() < 0.4 ? 1 : 0) : (R() < 0.05 ? 1 : 0);
          for (i = 0; i < peb; i++) soft.add(ico, col(c.soil ? pick(STONE) : pick(STONE), lit), x + (R() - 0.5) * 0.85, top + 0.015, y + (R() - 0.5) * 0.85, 0.045 + R() * 0.04, 0.025, 0.04 + R() * 0.04, 0, R() * 6);   // piedrecillas
          if (!c.soil && !HL && R() < (GV ? 0.03 : 0.07)) { var bx = x + (R() - 0.5) * 0.5, bz = y + (R() - 0.5) * 0.5; soft.add(ico, col(GV ? 0x2f3d38 : 0x3f7a3a, lit), bx, top + 0.1, bz, 0.2, 0.15, 0.18, 0, R() * 3); soft.add(ico, col(GV ? 0x26332f : 0x4c8a3a, lit), bx + 0.14, top + 0.07, bz + 0.05, 0.13, 0.1, 0.12, 0, R() * 3); }   // arbusto
          if (!GV && !c.soil && R() < 0.05) { var mx = x + (R() - 0.5) * 0.6, mz = y + (R() - 0.5) * 0.6; soft.add(cyl, col(0xe8e0d0, 1), mx, top + 0.04, mz, 0.015, 0.08, 0.015); soft.add(cone6, col(0xd9453a, 1), mx, top + 0.1, mz, 0.05, 0.05, 0.05, Math.PI, 0, 0); }   // seta
        }
        // Risco: rocas apiladas en la cara que cae 2 o más niveles.
        for (var d = 0; d < 4; d++) {
          var nx = x + DX[d][0], ny = y + DX[d][1]; if (!M.inBounds(nx, ny)) continue;
          var nc = M.cells[ny][nx]; if (nc.type === 'deep' || nc.type === 'ford' || nc.type === 'bridge' || c.h - nc.h < 2) continue;
          var drop = (c.h - nc.h) * LV, n = Math.ceil(drop / 0.26) + 1, ox = DX[d][0], oz = DX[d][1];
          for (i = 0; i < n * 2; i++) {
            var f = R(), yy = top - 0.04 - f * (drop - 0.05), al = (R() - 0.5) * 0.85, sz = 0.2 + R() * 0.16;
            hard.add(ico, col(pick(STONE), 0.85 + (1 - f) * 0.25), x + ox * 0.5 + (ox ? 0 : al) + ox * 0.04, yy, y + oz * 0.5 + (oz ? 0 : al) + oz * 0.04, ox ? 0.12 : sz, sz * 0.75, oz ? 0.12 : sz, R() * 3, R() * 3, R() * 3);
          }
        }
      }
      TT.LPDetail.ring(group, { cx: M.N / 2 - 0.5, cz: M.N / 2 - 0.5, ex: M.N / 2 + 0.9, ez: M.N / 2 + 0.9, y: -0.52, r0: 8.5, seed: M.id === 'river' ? 5 : 7, dark: GV, bare: HL }, hard);
      group.add(soft.mesh(false)); group.add(hard.mesh(!!shadows));
    },
    // Anillo exterior: suelo, pinos y colinas nevadas alrededor de un rectángulo (centro cx,cz; semiancho ex,ez). Sirve para el tablero, el pueblo, etc.
    ring: function (group, o, hardIn) {
      if (!THREE.BufferGeometry || !THREE.Matrix4 || THREE.noMerge) return;
      var T = THREE, R = rng(o.seed || 7), hard = hardIn || new Bake(), i, j;
      var cone6 = geo('c6', function () { return new T.ConeGeometry(1, 1, 6); }), cyl = geo('y', function () { return new T.CylinderGeometry(1, 1, 1, 5); });
      function pick(a) { return a[Math.floor(R() * a.length)]; }
      var gnd = new T.Mesh(new T.CircleGeometry(34, 10), new T.MeshStandardMaterial({ color: o.dark ? 0x1b2127 : (TT.Run && TT.Run.cur && TT.Run.cur() && TT.Run.cur().level === 'road2') ? 0x6a7a38 : 0x3a6a30, flatShading: true, roughness: 1 })); gnd.rotation.x = -Math.PI / 2; gnd.position.set(o.cx, o.y, o.cz); gnd.receiveShadow = true; group.add(gnd);
      for (i = 0; i < (o.bare ? 0 : 150); i++) {
        var a = R() * 6.2832, r = (o.r0 || 8.5) + R() * 20, px = o.cx + Math.cos(a) * r, pz = o.cz + Math.sin(a) * r;
        if (Math.abs(px - o.cx) < o.ex && Math.abs(pz - o.cz) < o.ez) continue;
        var s = 0.8 + R() * 1.0 + r * 0.03, gc = (TT.Run && TT.Run.cur && TT.Run.cur() && TT.Run.cur().level === 'road2') ? pick([0xc08a3a, 0xd89a3a, 0xa8642a, 0x8a9a3a, 0x2c6e46, 0x378553, 0xb8782a]) : pick([0x2c6e46, 0x378553, 0x3a7a3a]), y0 = o.y + 0.12;
        if (o.dark) { hard.add(cyl, col(0x2a2622, 1), px, y0 + 0.7 * s, pz, 0.07 * s, 1.5 * s, 0.07 * s); for (j = 0; j < 3; j++) hard.add(cyl, col(0x2a2622, 1), px + Math.cos(j * 2.1) * 0.2 * s, y0 + (0.9 + j * 0.25) * s, pz + Math.sin(j * 2.1) * 0.2 * s, 0.025 * s, 0.7 * s, 0.025 * s, Math.sin(j * 2.1) * 0.9, 0, -Math.cos(j * 2.1) * 0.9); continue; }
        hard.add(cyl, col(0x6b4a2a, 1), px, y0 + 0.15 * s, pz, 0.08 * s, 0.5 * s, 0.08 * s);
        for (j = 0; j < 3; j++) hard.add(cone6, col(gc, 0.9 + j * 0.1), px, y0 + 0.2 + s * (0.55 + j * 0.42), pz, (0.55 - j * 0.12) * s, 0.8 * s, (0.55 - j * 0.12) * s, 0, R() * 3);
      }
      for (i = 0; i < (o.bare ? 0 : 9); i++) {                                                             // colinas / montañas del fondo
        var ah = -2.2 + i * 0.7 + R() * 0.3, rr = 17 + R() * 7, hx = o.cx + Math.cos(ah) * rr, hz = o.cz + Math.sin(ah) * rr, hs = 3 + R() * 3;
        hard.add(cone6, col(pick(o.dark ? [0x2a313b, 0x252b34, 0x30373f] : [0x5a7a6a, 0x66808c, 0x4f6a5a]), 1), hx, o.y + hs * 0.5, hz, hs * 0.9, hs, hs * 0.9, 0, R() * 3);
        if (hs > 4.2 && !o.dark) hard.add(cone6, col(0xe8eef4, 1), hx, o.y + hs * 0.88, hz, hs * 0.28, hs * 0.26, hs * 0.28);                      // cumbre nevada
      }
      if (!hardIn) group.add(hard.mesh(true));
    }
  };
  TT.LPDetail.Bake = Bake; TT.LPDetail.col = col; TT.LPDetail.rng = rng; TT.LPDetail.geo = geo;   // para el bosque del mapa de la run (lpmap_forest.js)
})();
// FIN DE ARCHIVO
