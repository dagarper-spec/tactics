// Bosque del mapa de la run (solo vista): pinos, robles, abedules, arbustos, helechos, troncos, tocones, rocas, setas, flores y hierba, todo horneado en 2 mallas (TT.LPDetail.Bake).
// Deja libres los caminos y los claros de los nodos (posiciones deterministas: columna*XS, piso*Z) para que cada punto del mapa quede metido en el bosque, no sobre una plataforma.
window.TT = window.TT || {};
(function () {
  var D = TT.LPDetail, LM = TT.LPMap;
  var PINE = [0x2c6e46, 0x378553, 0x2a6040, 0x3f8a58], OAK = [0x4f8a38, 0x5c9a40, 0x6aa848, 0x8a9a3a, 0xc08a3a], BIRCH = [0x8ab84e, 0x9ac85a, 0xb8c85a], FLOWER = [0xf2d04a, 0xf0f0f4, 0xd96a9a, 0x8ab4f0, 0xe8803a], STONE = [0x8a8d99, 0x767986, 0x9a9da8, 0x6a6d78], GRASS = [0x4f8a38, 0x62a043, 0x76b24e, 0x3f7a30];
  function dseg(px, pz, a) { var dx = a[2] - a[0], dz = a[3] - a[1], l = dx * dx + dz * dz, t = l ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / l)) : 0, ex = a[0] + dx * t - px, ez = a[1] + dz * t - pz; return Math.sqrt(ex * ex + ez * ez); }

  LM.forest = function (g, F) {
    if (!THREE.BufferGeometry || !THREE.Matrix4 || THREE.noMerge || !D || !D.Bake) return;           // pruebas con THREE falso
    var T = THREE, road2 = LM.level === 'road2', R = D.rng(road2 ? 77 : 41), col = D.col, geo = D.geo, hard = new D.Bake(), soft = new D.Bake(), Z = LM.Z, XS = LM.XS, z0 = 5.6, z1 = LM.zEnd(F), L = z0 - z1, zr = -4.5 * Z, i, j, f, c, c2;
    var cone6 = geo('c6', function () { return new T.ConeGeometry(1, 1, 6); }), cone4 = geo('c', function () { return new T.ConeGeometry(1, 1, 4); }), cyl = geo('y', function () { return new T.CylinderGeometry(1, 1, 1, 5); }), ico = geo('i', function () { return new T.IcosahedronGeometry(1, 0); });
    var segs = [[0, 3, 0, 2.2]], pts = [[0, 3]];                                                      // caminos y nodos posibles
    for (c = 0; c < 3; c++) segs.push([0, 3, (c - 1) * XS, 0]);
    for (f = 1; f <= F; f++) for (c = 0; c < 3; c++) { pts.push([(c - 1) * XS, -(f - 1) * Z]); if (f < F) for (c2 = 0; c2 < 3; c2++) if (Math.abs(c - c2) < 2) { var A = { x: (c - 1) * XS, z: -(f - 1) * Z }, B = { x: (c2 - 1) * XS, z: -f * Z }, V = LM.via(A, B); for (j = 0; j < V.length - 1; j++) segs.push([V[j].x, V[j].z, V[j + 1].x, V[j + 1].z]); } }
    var camps = []; for (i = 0; i < Math.floor((L - 8) / 5); i++) camps.push([(i % 2 ? 1 : -1) * 4.5, z0 - 5.2 - i * 5]);   // campamentos de lpmap_decor.js
    function reserved(x, z) { if ((!road2 && Math.abs(z - zr) < 1.7) || (z > 2.0 && (Math.abs(x) < 1.2 || Math.hypot(Math.abs(x) - 3.1, z - 4.25) < 1.7)) || (road2 && z < z1 + 3.5 && Math.abs(x) < 4.6)) return true; for (var k = 0; k < camps.length; k++) if (Math.hypot(x - camps[k][0], z - camps[k][1]) < 1.9) return true; return false; }
    function free(x, z, rs, rn) {
      if (reserved(x, z)) return false;                       // río y aldea de salida
      for (var k = 0; k < segs.length; k++) if (dseg(x, z, segs[k]) < rs) return false;
      for (k = 0; k < pts.length; k++) if (Math.hypot(x - pts[k][0], z - pts[k][1]) < rn) return false;
      return true;
    }
    PINE = road2 ? [0x2a5a3a, 0x24503a, 0x305f3c, 0x3a6a42] : [0x2c6e46, 0x378553, 0x2a6040, 0x3f8a58]; OAK = road2 ? [0xc08a3a, 0xd89a3a, 0xa8642a, 0x8a9a3a, 0xb8782a] : [0x4f8a38, 0x5c9a40, 0x6aa848, 0x8a9a3a, 0xc08a3a]; BIRCH = road2 ? [0xd8b84a, 0xc89a3a, 0xe0c060] : [0x8ab84e, 0x9ac85a, 0xb8c85a]; GRASS = road2 ? [0x8a9a3a, 0x7a8a34, 0x9aa844, 0x6a7a30] : [0x4f8a38, 0x62a043, 0x76b24e, 0x3f7a30];   // paleta: bosque verde o otoño (camino 2)
    function pick(a) { return a[Math.floor(R() * a.length)]; }
    function trunk(x, z, s, w, h, c0) { hard.add(cyl, col(c0, 1), x, h * s / 2, z, w * s, h * s, w * s); }
    function pine(x, z, s) { var gc = pick(PINE); trunk(x, z, s, 0.07, 0.6, 0x5a3e24); for (j = 0; j < 4; j++) hard.add(cone6, col(gc, 0.85 + j * 0.1), x, s * (0.55 + j * 0.42), z, (0.62 - j * 0.12) * s, 0.8 * s, (0.62 - j * 0.12) * s, 0, R() * 3, 0); }
    function oak(x, z, s) { var gc = pick(OAK); trunk(x, z, s, 0.09, 0.8, 0x6b4a2a); for (j = 0; j < 3; j++) hard.add(ico, col(gc, 0.88 + j * 0.08), x + (j - 1) * 0.22 * s, s * (1.0 + (j % 2) * 0.22), z + (j % 2 ? 0.12 : -0.1) * s, 0.55 * s, 0.45 * s, 0.55 * s, R() * 3, R() * 3, 0); }
    function birch(x, z, s) { var gc = pick(BIRCH); trunk(x, z, s, 0.05, 1.1, 0xe4e0d4); hard.add(cyl, col(0x3a3a3a, 1), x, 0.5 * s, z, 0.052 * s, 0.05 * s, 0.052 * s); for (j = 0; j < 2; j++) hard.add(ico, col(gc, 0.9 + j * 0.1), x, s * (1.15 + j * 0.3), z, (0.38 - j * 0.08) * s, 0.36 * s, (0.38 - j * 0.08) * s, R() * 3, R() * 3, 0); }
    function fir(x, z, s) { var gc = pick(PINE); trunk(x, z, s, 0.06, 0.5, 0x4a3420); for (j = 0; j < 5; j++) hard.add(cone6, col(gc, 0.8 + j * 0.08), x, s * (0.45 + j * 0.34), z, (0.42 - j * 0.07) * s, 0.7 * s, (0.42 - j * 0.07) * s, 0, R() * 3, 0); }          // abeto estrecho
    function poplar(x, z, s) { var gc = pick(BIRCH); trunk(x, z, s, 0.05, 0.6, 0x6b5a3a); for (j = 0; j < 3; j++) hard.add(ico, col(gc, 0.85 + j * 0.1), x, s * (0.9 + j * 0.45), z, 0.26 * s, 0.5 * s, 0.26 * s, 0, R() * 3, 0); }   // chopo alto
    function willow(x, z, s) { trunk(x, z, s, 0.1, 0.7, 0x5a4a30); hard.add(ico, col(0x6a9a4a, 1), x, s * 0.95, z, 0.6 * s, 0.4 * s, 0.6 * s); for (j = 0; j < 6; j++) { var a = j * 1.05; hard.add(cone4, col(0x5a8a40, 0.9), x + Math.cos(a) * 0.5 * s, s * 0.6, z + Math.sin(a) * 0.5 * s, 0.1 * s, 0.7 * s, 0.1 * s, Math.PI, 0, 0); } }   // sauce llorón
    function dead(x, z, s) { trunk(x, z, s, 0.06, 1.0, 0x5a4a3a); [-1, 1].forEach(function (d) { hard.add(cyl, col(0x5a4a3a, 1), x + d * 0.14 * s, s * 0.75, z, 0.025 * s, 0.4 * s, 0.025 * s, 0, 0, d * 0.7); }); }   // árbol seco
    function stones(x, z, s) { var n = 2 + Math.floor(R() * 3); for (j = 0; j < n; j++) { var h = (0.35 + R() * 0.55) * s, w = (0.1 + R() * 0.07) * s; hard.add(cyl, col(pick(STONE), 0.85 + R() * 0.25), x + (j - n / 2) * 0.2 * s, h / 2, z + (j % 2) * 0.14 * s, w, h, w * 0.9, (R() - 0.5) * 0.3, R() * 3, (R() - 0.5) * 0.3); } hard.add(ico, col(0x767986, 1), x, 0.08 * s, z, 0.3 * s, 0.12 * s, 0.26 * s, 0, R() * 3, 0); }   // menhires y rocas altas agrupadas
    function bush(x, z, s) { var gc = pick(GRASS); for (j = 0; j < 3; j++) soft.add(ico, col(gc, 0.8 + j * 0.1), x + (j - 1) * 0.16 * s, 0.1 * s + (j % 2) * 0.04, z + (j % 2) * 0.1 * s, 0.2 * s, 0.14 * s, 0.18 * s, 0, R() * 3, 0); if (R() < 0.3) soft.add(ico, col(pick(FLOWER), 1), x, 0.22 * s, z + 0.1, 0.04, 0.04, 0.04); }
    function fern(x, z, s) { for (j = 0; j < 5; j++) { var a = j * 1.26; soft.add(cone4, col(0x3f8a3a, 0.9 + (j % 2) * 0.15), x + Math.cos(a) * 0.07 * s, 0.07 * s, z + Math.sin(a) * 0.07 * s, 0.035 * s, 0.22 * s, 0.035 * s, Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9); } }
    function rock(x, z, s) { var n = 1 + Math.floor(R() * 3); for (j = 0; j < n; j++) hard.add(ico, col(pick(STONE), 0.9 + R() * 0.2), x + j * 0.22 * s, 0.1 * s, z + (j % 2) * 0.15 * s, (0.26 - j * 0.05) * s, (0.17 - j * 0.03) * s, (0.22 - j * 0.04) * s, R() * 3, R() * 3, R() * 3); }
    function log(x, z, s, a) { hard.add(cyl, col(0x6b4a2a, 1), x, 0.1 * s, z, 0.09 * s, 0.9 * s, 0.09 * s, Math.PI / 2, a, 0); hard.add(cyl, col(0xc9a46a, 1), x + Math.sin(a) * 0.45 * s, 0.1 * s, z + Math.cos(a) * 0.45 * s, 0.08 * s, 0.02, 0.08 * s, Math.PI / 2, a, 0); }
    function stump(x, z, s) { hard.add(cyl, col(0x6b4a2a, 1), x, 0.1 * s, z, 0.14 * s, 0.2 * s, 0.14 * s); hard.add(cyl, col(0xc9a46a, 1), x, 0.205 * s, z, 0.12 * s, 0.01, 0.12 * s); }
    function mush(x, z) { for (j = 0; j < 2; j++) { var mx = x + j * 0.1, mz = z + j * 0.06, h = 0.07 + j * 0.03; soft.add(cyl, col(0xe8e0d0, 1), mx, h / 2, mz, 0.014, h, 0.014); soft.add(cone6, col(j ? 0xd9453a : 0xb8703a, 1), mx, h + 0.02, mz, 0.05, 0.04, 0.05, Math.PI, 0, 0); } }
    function tuft(x, z) { var gc = pick(GRASS), h = 0.12 + R() * 0.12; for (j = 0; j < 3; j++) soft.add(cone4, col(gc, 0.85 + j * 0.1), x + (j - 1) * 0.03, h / 2, z + (j % 2) * 0.03, 0.022, h, 0.022, (j - 1) * 0.25, j, (1 - j) * 0.2); }
    function flower(x, z) { soft.add(cyl, col(0x3f7a2e, 1), x, 0.08, z, 0.008, 0.16, 0.008); soft.add(ico, col(pick(FLOWER), 1), x, 0.17, z, 0.05, 0.04, 0.05, R() * 3, R() * 3, 0); }
    var placed = [];
    function room(x, z, r) { for (var k = 0; k < placed.length; k++) if (Math.hypot(x - placed[k][0], z - placed[k][1]) < r + placed[k][2]) return false; placed.push([x, z, r]); return true; }
    // Árboles y maleza a los lados (|x| > 3.8) y entre los caminos (solo cosas bajas o árboles jóvenes, lejos de caminos y nodos).
    for (i = 0; i < 6500; i++) {
      var x = (R() - 0.5) * 25, z = z0 - 0.2 - R() * (L - 0.4), edge = Math.abs(x) > 3.8, r = R(), s;
      if (reserved(x, z)) continue;
      if (edge) {
        if (r < 0.8) { s = 0.9 + R() * 0.9; if (room(x, z, 0.3 * s)) pick([pine, pine, oak, oak, birch, fir, fir, poplar, willow, dead, oak])(x, z, s); }
        else if (r < 0.86) bush(x, z, 0.8 + R() * 0.8); else if (r < 0.9) fern(x, z, 1 + R()); else if (r < 0.96) stones(x, z, 0.9 + R() * 0.8);
        else if (r < 0.975) log(x, z, 0.8 + R() * 0.6, R() * 3); else if (r < 0.985) stump(x, z, 0.8 + R() * 0.6); else mush(x, z);
      } else if (free(x, z, 0.45, 1.25)) {
        if (r < 0.5) { s = 0.6 + R() * 0.6; if (room(x, z, 0.28 * s)) pick([pine, oak, birch, fir, poplar, oak])(x, z, s); }
        else if (r < 0.6) bush(x, z, 0.7 + R() * 0.5); else if (r < 0.68) fern(x, z, 0.9 + R() * 0.6); else if (r < 0.78) stones(x, z, 0.6 + R() * 0.5); else if (r < 0.82) rock(x, z, 0.5 + R() * 0.5);
        else if (r < 0.85) log(x, z, 0.6 + R() * 0.4, R() * 3); else if (r < 0.88) stump(x, z, 0.7); else if (r < 0.93) mush(x, z); else flower(x, z);
      }
    }
    for (i = 0; i < 450; i++) { var tx = (R() - 0.5) * 25, tz = z0 - R() * L; if ((Math.abs(tx) > 3.8 ? !reserved(tx, tz) : free(tx, tz, 0.4, 1.0))) (R() < 0.12 ? flower : tuft)(tx, tz); }   // hierba y flores
    g.add(hard.mesh(true), soft.mesh(false));
  };
})();
// FIN DE ARCHIVO
