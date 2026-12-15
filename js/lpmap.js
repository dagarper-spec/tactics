// Mundo low poly del mapa de la run: terreno largo con río y montañas, aldea, caminos y una maqueta por tipo de nodo. Solo vista.
window.TT = window.TT || {};
(function () {
  var K = TT.LPHub.kit, box = K.box, cyl = K.cyl, cone = K.cone, Z = 3.2, XS = 2.7;
  var LM = TT.LPMap = { Z: Z, XS: XS };
  // Torre: puertas izquierda y derecha en las paredes laterales, central al fondo.
  LM.pos = function (n) { if (LM.level === 'tower') return { x: (n.col - 1) * 3.2, y: (n.floor - 1) * 1.8, z: -(n.floor - 1) * 3.4 + (n.col === 1 ? 0 : 1.7), ry: (1 - n.col) * Math.PI / 2 }; return { x: (n.col - 1) * XS, z: -(n.floor - 1) * Z }; };
  LM.dry = function () { return LM.level === 'road2' || LM.level === 'grave' || LM.level === 'cavern' || LM.level === 'tower'; };
  LM.night = function () { return LM.level === 'grave' || LM.level === 'cavern' || LM.level === 'tower'; };   // niveles oscuros sin aldea ni anillo exterior   // niveles sin río
  LM.via = function (a, b) { var zr = -4.5 * Z; if (LM.dry()) return [a, b]; return (a.z - zr) * (b.z - zr) < 0 ? [a, { x: 0, z: zr + 1.4 }, { x: 0, z: zr - 1.4 }, b] : [a, b]; };   // los caminos que cruzan el río pasan por el puente central
  LM.zEnd = function (F) { return -(F - 1) * Z - 4; };
  function rnd(i) { var t = Math.sin(i * 12.9898) * 43758.5453; return t - Math.floor(t); }

  // Terreno, río (entre los pisos 5 y 6), puentes, montañas, árboles y la aldea de salida.
  LM.world = function (scene, F) {
    if (LM.level === 'tower' && LM.tower) return LM.tower(scene, F);
    var g = new THREE.Group(), z0 = 5.6, z1 = LM.zEnd(F), L = z0 - z1, zc = (z0 + z1) / 2, i, zr = -4.5 * Z;
    box(g, 26, 0.5, L, LM.level === 'cavern' ? 0x262e38 : LM.level === 'grave' ? 0x3d4540 : LM.level === 'road2' ? 0x8a9a48 : 0x6fae4f, 0, -0.25, zc); box(g, 25.6, 0.9, L - 0.4, 0x7a5a3a, 0, -0.95, zc); box(g, 24.6, 0.9, L - 1.2, 0x5a4230, 0, -1.8, zc);
    var river = !LM.dry();                                   // el camino 2 no tiene río
    if (river) g.userData.water = box(g, 26.2, 0.08, 2.0, 0x4a8ad0, 0, 0.03, zr, 0x1a4a90);   // agua (su brillo late en scene_map3d)
    if (river) [-1, 1].forEach(function (sd) { box(g, 1.3, 0.05, 0.7, 0xc9a46a, 0, 0.025, zr + sd * 1.55); });   // desembarcos del puente: aquí acaban los caminos
    if (river) { box(g, 1.8, 0.14, 2.5, 0x8a5a2a, 0, 0.12, zr); [-1, 1].forEach(function (sd) { box(g, 0.08, 0.3, 2.5, 0x6b4a2a, sd * 0.85, 0.3, zr); }); }   // un único puente, en el centro
    for (i = 0; i < 18; i++) {                                           // montañas a los lados y al fondo
      var sd = i % 2 ? 1 : -1, mz = z0 - 1 - (i >> 1) * (L / 9.2), h = 2 + rnd(i) * 2.4, r = 1.3 + rnd(i + 9) * 0.9, mx = sd * (13.2 + rnd(i + 3) * 1.6);
      var gv = LM.night(), cv = LM.level === 'cavern'; cone(g, r, h, 5, cv ? 0x2c333e : gv ? 0x4a4f5c : 0x8a8d99, mx, h / 2 - 0.3, mz); cone(g, r * 0.42, h * 0.3, 5, cv ? 0x3a4350 : gv ? 0x6a7080 : 0xc6cad6, mx, h - 0.3 - h * 0.12, mz);
    }
    if (LM.level === 'cavern') { if (LM.cave) LM.cave(g, F); } else if (LM.level === 'grave') { if (LM.grave) LM.grave(g, F); } else if (LM.forest) LM.forest(g, F); if (TT.LPDetail && !LM.night()) TT.LPDetail.ring(g, { cx: 0, cz: zc, ex: 13.4, ez: L / 2 + 0.6, y: -0.52, r0: 12, seed: 9 });   // bosque horneado + anillo exterior de pinos y colinas
    if (LM.night()) { scene.add(g); if (LM.decor) g.userData.deco = LM.decor(scene, F); return g; }   // el cementerio no tiene aldea de salida
    var h1 = K.building({ w: 1.8, d: 1.5, h: 0.9, wall: 0xe8d9b8, beam: 0x7a5232, roof: 0xb4503c, roofH: 0.8, wins: [-0.5, 0.5] }); h1.g.position.set(-3.1, 0, 4.2);
    var h2 = K.building({ w: 1.6, d: 1.4, h: 0.9, wall: 0xc9a98a, beam: 0x5e3e26, roof: 0x3f6fa8, roofH: 0.8, wins: [-0.4, 0.4] }); h2.g.position.set(3.1, 0, 4.3); g.add(h1.g, h2.g);
    scene.add(g); if (LM.decor) g.userData.deco = LM.decor(scene, F); return g;
  };

})();
// FIN DE ARCHIVO
