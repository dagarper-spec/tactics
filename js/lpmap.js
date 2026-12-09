// Mundo low poly del mapa de la run: terreno largo con río y montañas, aldea, caminos y una maqueta por tipo de nodo. Solo vista.
window.TT = window.TT || {};
(function () {
  var K = TT.LPHub.kit, box = K.box, cyl = K.cyl, cone = K.cone, Z = 3.2, XS = 2.7;
  var LM = TT.LPMap = { Z: Z, XS: XS };
  LM.pos = function (n) { return { x: (n.col - 1) * XS, z: -(n.floor - 1) * Z }; };
  LM.zEnd = function (F) { return -(F - 1) * Z - 4; };
  function rnd(i) { var t = Math.sin(i * 12.9898) * 43758.5453; return t - Math.floor(t); }

  // Terreno, río (entre los pisos 5 y 6), puentes, montañas, árboles y la aldea de salida.
  LM.world = function (scene, F) {
    var g = new THREE.Group(), z0 = 5.6, z1 = LM.zEnd(F), L = z0 - z1, zc = (z0 + z1) / 2, i, zr = -4.5 * Z;
    box(g, 12, 0.5, L, 0x6fae4f, 0, -0.25, zc); box(g, 11.6, 0.9, L - 0.4, 0x7a5a3a, 0, -0.95, zc); box(g, 10.6, 0.9, L - 1.2, 0x5a4230, 0, -1.8, zc);
    box(g, 12.2, 0.08, 2.0, 0x4a8ad0, 0, 0.03, zr, 0x1a4a90);
    [-XS, 0, XS].forEach(function (x) { box(g, 1.3, 0.14, 2.5, 0x8a5a2a, x, 0.12, zr); [-1, 1].forEach(function (sd) { box(g, 0.08, 0.3, 2.5, 0x6b4a2a, x + sd * 0.6, 0.3, zr); }); });
    for (i = 0; i < 18; i++) {                                           // montañas a los lados y al fondo
      var sd = i % 2 ? 1 : -1, mz = z0 - 1 - (i >> 1) * (L / 9.2), h = 2 + rnd(i) * 2.4, r = 1.3 + rnd(i + 9) * 0.9, mx = sd * (6.2 + rnd(i + 3) * 1.4);
      cone(g, r, h, 5, 0x8a8d99, mx, h / 2 - 0.3, mz); cone(g, r * 0.42, h * 0.3, 5, 0xc6cad6, mx, h - 0.3 - h * 0.12, mz);
    }
    for (i = 0; i < 46; i++) {                                           // árboles en los bordes, lejos de los caminos
      var side = i % 2 ? 1 : -1, tx = side * (4.2 + rnd(i + 20) * 1.5), tz = z0 - 0.5 - rnd(i + 40) * (L - 1);
      if (Math.abs(tz - zr) < 1.6) continue; var t = TT.LPProps.tree(i + 3); t.position.set(tx, 0, tz); t.scale.multiplyScalar(1.1); g.add(t);
    }
    var h1 = K.building({ w: 1.8, d: 1.5, h: 0.9, wall: 0xe8d9b8, beam: 0x7a5232, roof: 0xb4503c, roofH: 0.8, wins: [-0.5, 0.5] }); h1.g.position.set(-3.1, 0, 4.2);
    var h2 = K.building({ w: 1.6, d: 1.4, h: 0.9, wall: 0xc9a98a, beam: 0x5e3e26, roof: 0x3f6fa8, roofH: 0.8, wins: [-0.4, 0.4] }); h2.g.position.set(3.1, 0, 4.3); g.add(h1.g, h2.g);
    scene.add(g); if (LM.decor) g.userData.deco = LM.decor(scene, F); return g;
  };

  // Maqueta del nodo según su tipo; devuelve { g, flame? }. state: 'av' disponible, 'past' ya pasado, '' lejano.
  LM.prop = function (type, state) {
    var g = new THREE.Group(), o = { g: g }, big = type === 'boss', pr = big ? 1.5 : 0.8;
    cyl(g, pr, pr + 0.1, 0.14, 10, state === 'past' ? 0x55555e : 0x7a7d89, 0, 0.07, 0);
    var p = new THREE.Group(); p.position.y = 0.14; g.add(p); o.p = p;
    if (type === 'battle') {
      [-1, 1].forEach(function (s) { var b = box(p, 0.1, 1.1, 0.06, 0xa9b0bf, 0, 0.62, 0); b.rotation.z = s * 0.7; var h = box(p, 0.3, 0.07, 0.08, 0xe8bd5a, s * -0.3, 0.18, 0.02); h.rotation.z = s * 0.7; });
      cyl(p, 0.22, 0.22, 0.05, 6, 0x4a6fcf, 0, 0.62, 0.1).rotation.x = Math.PI / 2;
    } else if (type === 'elite') {
      var sk = K.put(p, K.geo('ski', function () { return new THREE.IcosahedronGeometry(0.34, 0); }), 0xc9c2b0, 0, 0.7, 0); box(p, 0.3, 0.14, 0.26, 0xc9c2b0, 0, 0.42, 0.04);
      box(p, 0.1, 0.1, 0.05, 0x1a1210, -0.12, 0.72, 0.3); box(p, 0.1, 0.1, 0.05, 0x1a1210, 0.12, 0.72, 0.3);
      box(p, 0.06, 1.3, 0.06, 0x4a3a2a, 0.55, 0.65, 0); box(p, 0.4, 0.3, 0.04, 0xd9453a, 0.75, 1.1, 0);
    } else if (type === 'rest') {
      var tn = cone(p, 0.62, 0.85, 4, 0x4a9a5a, 0, 0.43, 0); tn.rotation.y = Math.PI / 4; box(p, 0.22, 0.4, 0.04, 0x2a3a2a, 0, 0.22, 0.43);
    } else if (type === 'chest') {
      box(p, 0.7, 0.4, 0.45, 0x8a5a2a, 0, 0.2, 0); box(p, 0.72, 0.16, 0.47, 0xa8783c, 0, 0.48, 0); box(p, 0.1, 0.5, 0.5, 0xe8bd5a, 0, 0.28, 0); box(p, 0.1, 0.12, 0.06, 0xe8bd5a, 0, 0.42, 0.26);
    } else if (type === 'shop') {
      [-0.45, 0.45].forEach(function (x) { box(p, 0.07, 0.9, 0.07, 0x6b4a2a, x, 0.45, -0.3); box(p, 0.07, 0.7, 0.07, 0x6b4a2a, x, 0.35, 0.3); });
      box(p, 0.9, 0.3, 0.4, 0xa8783c, 0, 0.15, 0.3); for (var i = 0; i < 4; i++) { var st = box(p, 0.24, 0.05, 0.85, i % 2 ? 0xc9c0a8 : 0xc8453a, -0.36 + i * 0.24, 0.84 - 0.03 * (i % 2), 0); st.rotation.x = 0.28; }
    } else if (type === 'camp') {
      [0, 1, 2].forEach(function (k) { var lg = box(p, 0.5, 0.08, 0.08, 0x5a3a22, 0, 0.1 + k * 0.04, 0); lg.rotation.y = k * 1.05; });
      o.flame = cone(p, 0.2, 0.5, 5, 0xffb23d, 0, 0.42, 0); o.flame.material = K.mat(0xffb23d, 0xff8a1f); o.flame.castShadow = false;
      var tt = cone(p, 0.5, 0.7, 4, 0xc9a46a, 0.85, 0.35, -0.3); tt.rotation.y = Math.PI / 4;
      [-0.15, 0.35].forEach(function (x) { box(p, 0.05, 0.62, 0.05, 0x6b4a2a, -0.85 + x, 0.31, 0.25); box(p, 0.05, 0.8, 0.05, 0x6b4a2a, -0.85 + x, 0.4, -0.25); });   // puesto del mercader junto a la hoguera
      box(p, 0.62, 0.22, 0.3, 0xa8783c, -0.7, 0.11, 0.25); for (var q = 0; q < 4; q++) { var aw = box(p, 0.17, 0.04, 0.62, q % 2 ? 0xc9c0a8 : 0xc8453a, -0.95 + q * 0.17, 0.74 - 0.03 * (q % 2), 0); aw.rotation.x = 0.25; }
    } else if (type === 'boss') {
      box(p, 1.5, 1.4, 1.1, 0x8a8d99, 0, 0.7, 0); box(p, 0.5, 0.7, 0.06, 0x2a1e16, 0, 0.35, 0.57); cone(p, 1.0, 0.9, 4, 0x7a2330, 0, 1.85, 0).rotation.y = Math.PI / 4;
      [-0.95, 0.95].forEach(function (x) { [-0.6, 0.6].forEach(function (z) { cyl(p, 0.28, 0.3, 1.6, 7, 0x9a9daa, x, 0.8, z); cone(p, 0.38, 0.5, 7, 0xd9453a, x, 1.85, z); }); });
      box(p, 0.05, 0.9, 0.05, 0x4a3a2a, 0, 2.7, 0); box(p, 0.5, 0.3, 0.04, 0xe8bd5a, 0.28, 3.0, 0);
    }
    return o;
  };
})();
// FIN DE ARCHIVO
