// Caverna del mapa de la run (nivel 4, solo vista): estalagmitas, rocas, racimos de cristales, setas luminosas y huesos,
// horneados en 2 mallas (TT.LPDetail.Bake). Deja libres caminos y nodos igual que el bosque. Todo en tonos fríos y apagados.
window.TT = window.TT || {};
(function () {
  var D = TT.LPDetail, LM = TT.LPMap;
  var STONE = [0x4a5260, 0x3f4754, 0x555e6c, 0x353c48], CRYS = [0x4fd0ff, 0x7be8ff, 0x9a6bff, 0xb48cff], SHROOM = [0x58ffb0, 0x7affc8, 0x58d8ff], DUST = [0x3a4450, 0x323b46];
  function dseg(px, pz, a) { var dx = a[2] - a[0], dz = a[3] - a[1], l = dx * dx + dz * dz, t = l ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / l)) : 0, ex = a[0] + dx * t - px, ez = a[1] + dz * t - pz; return Math.sqrt(ex * ex + ez * ez); }

  LM.cave = function (g, F) {
    if (!THREE.BufferGeometry || !THREE.Matrix4 || THREE.noMerge || !D || !D.Bake) return;           // pruebas con THREE falso
    var T = THREE, R = D.rng(177), col = D.col, geo = D.geo, hard = new D.Bake(), soft = new D.Bake(), Z = LM.Z, XS = LM.XS, z0 = 5.6, z1 = LM.zEnd(F), L = z0 - z1, i, j, f, c, c2;
    var cone4 = geo('c', function () { return new T.ConeGeometry(1, 1, 4); }), cone6 = geo('c6', function () { return new T.ConeGeometry(1, 1, 6); }), cyl = geo('y', function () { return new T.CylinderGeometry(1, 1, 1, 5); }), ico = geo('i', function () { return new T.IcosahedronGeometry(1, 0); }), bx = geo('bx', function () { return new T.BoxGeometry(1, 1, 1); });
    var segs = [[0, 3, 0, 2.2]], pts = [[0, 3]];
    for (c = 0; c < 3; c++) segs.push([0, 3, (c - 1) * XS, 0]);
    for (f = 1; f <= F; f++) for (c = 0; c < 3; c++) { pts.push([(c - 1) * XS, -(f - 1) * Z]); if (f < F) for (c2 = 0; c2 < 3; c2++) if (Math.abs(c - c2) < 2) { var A = { x: (c - 1) * XS, z: -(f - 1) * Z }, E = { x: (c2 - 1) * XS, z: -f * Z }; segs.push([A.x, A.z, E.x, E.z]); } }
    function reserved(x, z) { return z > 2.0 && Math.abs(x) < 1.6 || (z < z1 + 3.5 && Math.abs(x) < 4.6); }   // entrada y zona del jefe
    function free(x, z, rs, rn) { if (reserved(x, z)) return false; for (var k = 0; k < segs.length; k++) if (dseg(x, z, segs[k]) < rs) return false; for (k = 0; k < pts.length; k++) if (Math.hypot(x - pts[k][0], z - pts[k][1]) < rn) return false; return true; }
    function pick(a) { return a[Math.floor(R() * a.length)]; }
    function B(gm, c0, x, y, z, w, h, d, rx, ry, rz) { hard.add(gm, col(c0, 0.9 + R() * 0.2), x, y, z, w, h, d, rx || 0, ry || 0, rz || 0); }
    function stalag(x, z, s) { var c0 = pick(STONE), h = (0.7 + R() * 0.9) * s; B(cone6, c0, x, h / 2, z, 0.22 * s, h, 0.22 * s, 0, R() * 3, 0); if (R() < 0.6) B(cone6, c0, x + 0.2 * s, h * 0.2, z + 0.1 * s, 0.13 * s, h * 0.45, 0.13 * s, 0, R() * 3, 0); }
    function boulder(x, z, s) { var c0 = pick(STONE); B(ico, c0, x, 0.16 * s, z, 0.38 * s, 0.26 * s, 0.34 * s, 0, R() * 3, 0); if (R() < 0.5) B(ico, c0, x + 0.3 * s, 0.07 * s, z + 0.1 * s, 0.17 * s, 0.12 * s, 0.15 * s, 0, R() * 3, 0); }
    function crystal(x, z, s) { var c0 = pick(CRYS), k; B(ico, 0x2a3038, x, 0.06 * s, z, 0.26 * s, 0.1 * s, 0.24 * s); for (k = 0; k < 4; k++) { var a = k * 1.7 + R(), h = (0.35 + R() * 0.55) * s; hard.add(cone6, col(c0, 1.0), x + Math.cos(a) * 0.12 * s, h / 2, z + Math.sin(a) * 0.12 * s, 0.09 * s, h, 0.09 * s, Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3); } }
    function shroom(x, z, s) { var c0 = pick(SHROOM), k; for (k = 0; k < 3; k++) { soft.add(cyl, col(0xd8d4c0, 1), x + k * 0.07 * s, 0.05 * s, z + (k % 2) * 0.06 * s, 0.015 * s, 0.1 * s, 0.015 * s); soft.add(cone6, col(c0, 1.1), x + k * 0.07 * s, 0.12 * s, z + (k % 2) * 0.06 * s, 0.06 * s, 0.05 * s, 0.06 * s); } }
    function bones(x, z) { soft.add(ico, col(0xcfc8b4, 1), x, 0.04, z, 0.06, 0.05, 0.06, 0, R() * 3, 0); soft.add(cyl, col(0xcfc8b4, 1), x + 0.08, 0.02, z, 0.014, 0.2, 0.014, 1.57, R() * 3, 0); }
    function pebble(x, z) { soft.add(ico, col(pick(DUST), 1), x, 0.03, z, 0.09, 0.05, 0.08, 0, R() * 3, 0); }
    var placed = []; function room(x, z, r) { for (var k = 0; k < placed.length; k++) if (Math.hypot(x - placed[k][0], z - placed[k][1]) < r + placed[k][2]) return false; placed.push([x, z, r]); return true; }
    room(0, z1 + 1.5, 4);                                                // zona reservada: el jefe
    for (i = 0; i < 6000; i++) {
      var x = (R() - 0.5) * 26, z = z0 - 0.2 - R() * (L - 0.4), edge = Math.abs(x) > 3.8, r = R(), s;
      if (reserved(x, z)) continue;
      if (edge) {
        if (r < 0.3) { s = 1.0 + R() * 1.4; if (room(x, z, 0.3 * s)) stalag(x, z, s); }
        else if (r < 0.45) { s = 0.8 + R() * 0.9; if (room(x, z, 0.35 * s)) crystal(x, z, s); }
        else if (r < 0.6) { s = 0.8 + R() * 0.9; if (room(x, z, 0.3 * s)) boulder(x, z, s); }
        else if (r < 0.68) shroom(x, z, 0.8 + R() * 0.8); else if (r < 0.74) bones(x, z); else pebble(x, z);
      } else if (free(x, z, 0.45, 1.25)) {
        if (r < 0.22) { s = 0.8 + R() * 1.0; if (room(x, z, 0.3 * s)) stalag(x, z, s); }
        else if (r < 0.34) { s = 0.7 + R() * 0.7; if (room(x, z, 0.3 * s)) crystal(x, z, s); }
        else if (r < 0.46) { s = 0.6 + R() * 0.6; if (room(x, z, 0.3 * s)) boulder(x, z, s); }
        else if (r < 0.54) shroom(x, z, 0.8); else if (r < 0.58) bones(x, z); else pebble(x, z);
      }
    }
    g.add(hard.mesh(true), soft.mesh(false));
  };
})();
// FIN DE ARCHIVO
