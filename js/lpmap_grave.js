// Cementerio del mapa de la run (nivel 3, solo vista): lápidas, cruces, tumbas con túmulo, sarcófagos, obeliscos, estatuas, panteones, verjas rotas, árboles muertos, zarzas y huesos,
// horneados en 2 mallas (TT.LPDetail.Bake). Deja libres caminos y nodos igual que el bosque. Todo en tonos fríos y apagados.
window.TT = window.TT || {};
(function () {
  var D = TT.LPDetail, LM = TT.LPMap;
  var STONE = [0x6c717d, 0x5d626e, 0x7b808c, 0x4f5460], MOSS = [0x56685a, 0x4a5c50, 0x607464], DEADW = [0x3a3430, 0x2e2a28, 0x453c34], BRAMBLE = [0x2f3d38, 0x26332f, 0x384a40], GRASS = [0x55604a, 0x4a5642, 0x636d52], EARTH = [0x4a3e36, 0x3e342e];
  function dseg(px, pz, a) { var dx = a[2] - a[0], dz = a[3] - a[1], l = dx * dx + dz * dz, t = l ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / l)) : 0, ex = a[0] + dx * t - px, ez = a[1] + dz * t - pz; return Math.sqrt(ex * ex + ez * ez); }

  LM.grave = function (g, F) {
    if (!THREE.BufferGeometry || !THREE.Matrix4 || THREE.noMerge || !D || !D.Bake) return;           // pruebas con THREE falso
    var T = THREE, R = D.rng(133), col = D.col, geo = D.geo, hard = new D.Bake(), soft = new D.Bake(), Z = LM.Z, XS = LM.XS, z0 = 5.6, z1 = LM.zEnd(F), L = z0 - z1, i, j, f, c, c2;
    var cone4 = geo('c', function () { return new T.ConeGeometry(1, 1, 4); }), cone6 = geo('c6', function () { return new T.ConeGeometry(1, 1, 6); }), cyl = geo('y', function () { return new T.CylinderGeometry(1, 1, 1, 5); }), ico = geo('i', function () { return new T.IcosahedronGeometry(1, 0); }), bx = geo('bx', function () { return new T.BoxGeometry(1, 1, 1); });
    var segs = [[0, 3, 0, 2.2]], pts = [[0, 3]];
    for (c = 0; c < 3; c++) segs.push([0, 3, (c - 1) * XS, 0]);
    for (f = 1; f <= F; f++) for (c = 0; c < 3; c++) { pts.push([(c - 1) * XS, -(f - 1) * Z]); if (f < F) for (c2 = 0; c2 < 3; c2++) if (Math.abs(c - c2) < 2) { var A = { x: (c - 1) * XS, z: -(f - 1) * Z }, E = { x: (c2 - 1) * XS, z: -f * Z }; segs.push([A.x, A.z, E.x, E.z]); } }
    function reserved(x, z) { return z > 2.0 && (Math.abs(x) < 1.2 || Math.hypot(Math.abs(x) - 3.1, z - 4.25) < 1.7) || (z < z1 + 3.5 && Math.abs(x) < 4.6); }   // entrada y panteón del fondo
    function free(x, z, rs, rn) { if (reserved(x, z)) return false; for (var k = 0; k < segs.length; k++) if (dseg(x, z, segs[k]) < rs) return false; for (k = 0; k < pts.length; k++) if (Math.hypot(x - pts[k][0], z - pts[k][1]) < rn) return false; return true; }
    function pick(a) { return a[Math.floor(R() * a.length)]; }
    function B(gm, c0, x, y, z, w, h, d, rx, ry, rz) { hard.add(gm, col(c0, 0.9 + R() * 0.2), x, y, z, w, h, d, rx || 0, ry || 0, rz || 0); }
    function headstone(x, z, s) { var c0 = pick(STONE), a = (R() - 0.5) * 0.5, t = (R() - 0.5) * 0.18; B(bx, c0, x, 0.2 * s, z, 0.3 * s, 0.4 * s, 0.07 * s, t, a, t); B(ico, c0, x, 0.4 * s, z, 0.15 * s, 0.1 * s, 0.05 * s, 0, a, 0); }
    function cross(x, z, s) { var c0 = pick(STONE), a = (R() - 0.5) * 0.6, t = (R() - 0.5) * 0.25; B(bx, c0, x, 0.3 * s, z, 0.07 * s, 0.6 * s, 0.07 * s, t, a, t); B(bx, c0, x, 0.43 * s, z, 0.3 * s, 0.07 * s, 0.07 * s, t, a, t); }
    function mound(x, z, s) { var a = R() * 3; hard.add(ico, col(pick(EARTH), 1), x, 0.05 * s, z, 0.32 * s, 0.1 * s, 0.55 * s, 0, a, 0); B(bx, pick(STONE), x - Math.sin(a) * 0.5 * s, 0.17 * s, z - Math.cos(a) * 0.5 * s, 0.26 * s, 0.34 * s, 0.06 * s, 0, a, 0); }
    function chest(x, z, s) { var c0 = pick(STONE), a = R() * 3; B(bx, c0, x, 0.14 * s, z, 0.85 * s, 0.28 * s, 0.42 * s, 0, a, 0); B(bx, c0, x, 0.3 * s, z, 0.9 * s, 0.07 * s, 0.46 * s, 0, a, 0); }
    function obelisk(x, z, s) { var c0 = pick(STONE); B(bx, c0, x, 0.1 * s, z, 0.4 * s, 0.2 * s, 0.4 * s); B(bx, c0, x, 0.55 * s, z, 0.2 * s, 0.7 * s, 0.2 * s); B(cone4, c0, x, 1.05 * s, z, 0.17 * s, 0.3 * s, 0.17 * s, 0, 0.78, 0); }
    function statue(x, z, s) { var c0 = pick(STONE); B(bx, c0, x, 0.15 * s, z, 0.4 * s, 0.3 * s, 0.4 * s); B(bx, c0, x, 0.5 * s, z, 0.2 * s, 0.4 * s, 0.14 * s); B(ico, c0, x, 0.8 * s, z, 0.11 * s, 0.12 * s, 0.11 * s); B(bx, c0, x - 0.17 * s, 0.6 * s, z, 0.04 * s, 0.34 * s, 0.22 * s, 0, 0, 0.3); B(bx, c0, x + 0.17 * s, 0.6 * s, z, 0.04 * s, 0.34 * s, 0.22 * s, 0, 0, -0.3); }
    function crypt(x, z, s, ry) {                                       // panteón: cuerpo, tejado a cuatro aguas, puerta oscura y dos columnas
      var c0 = pick(STONE), cs = Math.cos(ry), sn = Math.sin(ry);
      B(bx, c0, x, 0.5 * s, z, 1.4 * s, 1.0 * s, 1.1 * s, 0, ry, 0); B(bx, 0x55596a, x, 1.04 * s, z, 1.5 * s, 0.08 * s, 1.2 * s, 0, ry, 0); B(cone4, 0x4a4e5c, x, 1.4 * s, z, 1.2 * s, 0.7 * s, 1.0 * s, 0, ry + 0.78, 0);
      B(bx, 0x14161e, x + sn * 0.56 * s, 0.32 * s, z + cs * 0.56 * s, 0.4 * s, 0.6 * s, 0.06 * s, 0, ry, 0);
      [-1, 1].forEach(function (d) { B(cyl, 0x8a8f9b, x + cs * d * 0.48 * s + sn * 0.58 * s, 0.5 * s, z - sn * d * 0.48 * s + cs * 0.58 * s, 0.07 * s, 1.0 * s, 0.07 * s); });
    }
    function fence(x, z, s, a) {                                        // verja de hierro, a trozos rotos
      var n = 4 + Math.floor(R() * 3), k, ox = Math.cos(a) * 0.2 * s, oz = -Math.sin(a) * 0.2 * s;
      for (k = 0; k < n; k++) if (R() > 0.15) B(cone4, 0x23262e, x + ox * k, 0.32 * s, z + oz * k, 0.04 * s, 0.64 * s, 0.04 * s, 0, 0.78, (R() - 0.5) * 0.15);
      B(bx, 0x23262e, x + ox * (n - 1) / 2, 0.22 * s, z + oz * (n - 1) / 2, 0.2 * s * n, 0.03 * s, 0.03 * s, 0, a, 0);
    }
    function dead(x, z, s) {                                            // árbol muerto retorcido: tronco inclinado, raíces, 6 ramas con ramitas
      var c0 = pick(DEADW), lx = (R() - 0.5) * 0.3, lz = (R() - 0.5) * 0.3, k;
      B(cyl, c0, x, 0.6 * s, z, 0.1 * s, 1.2 * s, 0.1 * s, lz, 0, lx); B(cone6, c0, x, 0.08 * s, z, 0.2 * s, 0.25 * s, 0.2 * s);
      for (k = 0; k < 3; k++) { var ra = k * 2.1 + R(); B(cyl, c0, x + Math.cos(ra) * 0.16 * s, 0.05 * s, z + Math.sin(ra) * 0.16 * s, 0.03 * s, 0.34 * s, 0.03 * s, Math.sin(ra) * 1.2, 0, -Math.cos(ra) * 1.2); }
      for (j = 0; j < 6; j++) {
        var a = j * 1.1 + R(), hy = (0.55 + j * 0.13) * s, bl = (0.5 - j * 0.03) * s, bx2 = x + Math.cos(a) * 0.2 * s, bz2 = z + Math.sin(a) * 0.2 * s;
        B(cyl, c0, bx2, hy, bz2, 0.028 * s, bl, 0.028 * s, Math.sin(a) * 1.0, 0, -Math.cos(a) * 1.0);
        B(cyl, c0, bx2 + Math.cos(a) * 0.3 * s, hy + 0.2 * s, bz2 + Math.sin(a) * 0.3 * s, 0.014 * s, 0.3 * s, 0.014 * s, Math.sin(a + 0.9) * 0.7, 0, -Math.cos(a + 0.9) * 0.7);
      }
    }
    function bramble(x, z, s) { var gc = pick(BRAMBLE); for (j = 0; j < 3; j++) soft.add(ico, col(gc, 0.8 + j * 0.12), x + (j - 1) * 0.15 * s, 0.1 * s, z + (j % 2) * 0.1 * s, 0.2 * s, 0.14 * s, 0.18 * s, 0, R() * 3, 0); }
    function bones(x, z) { soft.add(ico, col(0xcfc8b4, 1), x, 0.04, z, 0.06, 0.05, 0.06, 0, R() * 3, 0); soft.add(cyl, col(0xcfc8b4, 1), x + 0.08, 0.02, z, 0.014, 0.2, 0.014, 1.57, R() * 3, 0); }
    function tuft(x, z) { var gc = pick(GRASS), h = 0.1 + R() * 0.1; for (j = 0; j < 2; j++) soft.add(cone4, col(gc, 0.85 + j * 0.1), x + (j - 1) * 0.03, h / 2, z + (j % 2) * 0.03, 0.022, h, 0.022, (j - 1) * 0.25, j, (1 - j) * 0.2); }
    function rock(x, z, s) { B(ico, pick(STONE), x, 0.1 * s, z, 0.26 * s, 0.17 * s, 0.22 * s, 0, R() * 3, 0); }
    var placed = []; function room(x, z, r) { for (var k = 0; k < placed.length; k++) if (Math.hypot(x - placed[k][0], z - placed[k][1]) < r + placed[k][2]) return false; placed.push([x, z, r]); return true; }
    for (i = 0; i < 6; i++) { var cz = z0 - 6 - i * (L - 14) / 5, cs = i % 2 ? 1 : -1; if (room(cs * 6.2, cz, 1.3)) crypt(cs * 6.2, cz, 1.2 + R() * 0.3, cs * -1.57 + (R() - 0.5) * 0.3); }   // panteones a los lados
    crypt(0, z1 + 1.2, 2.2, 0); [-1, 1].forEach(function (d) { crypt(d * 3.2, z1 + 2.4, 1.2, 0); room(d * 3.2, z1 + 2.4, 1.5); });             // gran panteón al fondo, junto al jefe
    for (i = 0; i < 6200; i++) {
      var x = (R() - 0.5) * 26, z = z0 - 0.2 - R() * (L - 0.4), edge = Math.abs(x) > 3.8, r = R(), s;
      if (reserved(x, z)) continue;
      if (edge) {
        if (r < 0.34) { s = 0.8 + R() * 0.7; if (room(x, z, 0.3 * s)) pick([headstone, headstone, cross, cross, mound, chest])(x, z, s); }
        else if (r < 0.5) { s = 1.0 + R() * 1.0; if (room(x, z, 0.45 * s)) pick([dead, dead, dead, obelisk, statue])(x, z, s); }
        else if (r < 0.48) fence(x, z, 0.9 + R() * 0.4, R() * 3.14); else if (r < 0.62) bramble(x, z, 0.8 + R() * 0.8); else if (r < 0.7) rock(x, z, 0.8 + R() * 0.8);
        else if (r < 0.74) bones(x, z); else tuft(x, z);
      } else if (free(x, z, 0.45, 1.25)) {
        if (r < 0.3) { s = 0.7 + R() * 0.5; if (room(x, z, 0.25 * s)) pick([headstone, cross, mound, headstone, cross])(x, z, s); }
        else if (r < 0.46) { s = 1.0 + R() * 0.9; if (room(x, z, 0.5 * s)) pick([dead, dead, dead, chest, obelisk])(x, z, s); }
        else if (r < 0.54) fence(x, z, 0.8, R() * 3.14); else if (r < 0.64) bramble(x, z, 0.7 + R() * 0.5); else if (r < 0.7) rock(x, z, 0.6); else if (r < 0.74) bones(x, z); else tuft(x, z);
      }
    }
    g.add(hard.mesh(true), soft.mesh(false));
  };
})();
// FIN DE ARCHIVO
