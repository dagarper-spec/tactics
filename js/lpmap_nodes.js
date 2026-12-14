// Maquetas de los nodos del mapa de la run (solo vista): batalla/élite/descanso/cofre = solo un ensanche del camino (el jugador no sabe qué le toca); hoguera = fuego con piedras; mercader = carreta de madera; jefe = fortaleza.
// LM.prop(tipo, estado) -> { g, p, flame? }. estado: 'av' disponible, 'past' ya pasado (más musgo), '' lejano. La disponibilidad se marca con luciérnagas (scene_map3d.js).
window.TT = window.TT || {};
(function () {
  var K = TT.LPHub.kit, box = K.box, cyl = K.cyl, cone = K.cone, put = K.put, geo = K.geo, LM = TT.LPMap;
  function ico(g, r, col, x, y, z, sx, sy, sz) { var o = put(g, geo('ni' + r, function () { return new THREE.IcosahedronGeometry(r, 0); }), col, x, y, z); o.scale.set(sx || 1, sy || 1, sz || 1); return o; }
  // Llama: pivote en la base con 7 lenguas de distinta altura/color (rojo exterior → amarillo en el núcleo) y un brillo; scene_map3d las agita.
  function fire(g, x, y, z) {
    var f = new THREE.Group(); f.position.set(x, y, z); g.add(f);
    [[0, 0, 0.17, 0.62, 0xffd24a], [0.1, 0.02, 0.13, 0.42, 0xffb23d], [-0.09, 0.05, 0.13, 0.46, 0xff9a2a], [0.04, -0.1, 0.12, 0.38, 0xff7a1f], [-0.05, -0.08, 0.11, 0.34, 0xff5a1a], [0.14, -0.05, 0.09, 0.28, 0xff6a20], [-0.14, 0.0, 0.09, 0.3, 0xff6a20]].forEach(function (d, i) {
      var pv = new THREE.Group(); pv.position.set(d[0], 0, d[1]); pv.userData.tz = (d[0] * 0.8); pv.rotation.z = -d[0] * 0.9; pv.rotation.x = d[1] * 0.9; f.add(pv);
      var c = cone(pv, d[2], d[3], 6, d[4], 0, d[3] / 2, 0); c.material = K.mat(d[4], 0xff7a10); c.castShadow = false;
    });
    var gl = ico(f, 0.1, 0xfff0a0, 0, 0.12, 0, 1, 0.8, 1); gl.material = K.mat(0xfff0a0, 0xffe070); gl.castShadow = false;
    return f;
  }
  // Humo: 5 bolitas grises que suben, se ensanchan y se desvanecen encogiéndose; el ciclo lo anima scene_map3d (o.smoke = {p:[{m,ph}], x,y,z}).
  function smoke(g, x, y, z, n) {
    var o = { p: [], x: x, y: y, z: z }, i;
    for (i = 0; i < (n || 5); i++) { var m = ico(g, 0.14, 0xb9b9b4, x, y, z); m.castShadow = false; o.p.push({ m: m, ph: i / (n || 5) }); }
    return o;
  }
  function rnd(i) { var t = Math.sin(i * 91.7 + 3.1) * 43758.5453; return t - Math.floor(t); }

  LM.fire = fire;
  LM.prop = function (type, state, node) {
    if (LM.level === 'tower' && LM.door) return LM.door(type, state, node);
    var g = new THREE.Group(), o = { g: g }, past = state === 'past', big = type === 'boss', i, dirt = 0xc9a46a;
    var p = new THREE.Group(); p.position.y = 0.05; g.add(p); o.p = p;
    // Batalla, élite, descanso y cofre se ven IGUAL: un pequeño ensanche del camino (el jugador no sabe qué le toca).
    if (type === 'battle' || type === 'elite' || type === 'rest' || type === 'chest') {
      box(g, 1.5, 0.05, 1.3, dirt, 0, 0.025, 0).rotation.y = 0.12; box(g, 1.2, 0.05, 1.5, dirt, 0.05, 0.026, 0).rotation.y = -0.2;
    } else if (type === 'shop') {                                                                     // carreta medieval de madera con toldo de lona parda, sacos y barriles
      box(g, 1.5, 0.05, 1.3, dirt, 0, 0.025, 0).rotation.y = 0.12;
      box(p, 1.2, 0.1, 0.7, 0x7a5230, 0, 0.38, 0); box(p, 1.2, 0.26, 0.06, 0x5a3a22, 0, 0.54, 0.33); box(p, 1.2, 0.26, 0.06, 0x5a3a22, 0, 0.54, -0.33); box(p, 0.06, 0.26, 0.7, 0x5a3a22, 0.57, 0.54, 0);
      [-0.45, 0.45].forEach(function (x) { [-1, 1].forEach(function (s) { cyl(p, 0.28, 0.28, 0.06, 8, 0x4a3422, x, 0.28, s * 0.42).rotation.x = Math.PI / 2; box(p, 0.05, 0.5, 0.04, 0x3a2a1a, x, 0.28, s * 0.46); box(p, 0.5, 0.05, 0.04, 0x3a2a1a, x, 0.28, s * 0.46); }); });
      box(p, 0.08, 0.06, 0.9, 0x5a3a22, -0.95, 0.32, 0).rotation.y = 0; box(p, 0.8, 0.06, 0.06, 0x5a3a22, -0.6, 0.34, 0.3); box(p, 0.8, 0.06, 0.06, 0x5a3a22, -0.6, 0.34, -0.3);   // varas de tiro
      [-0.5, 0, 0.5].forEach(function (x, k) { var ar = cyl(p, 0.42, 0.42, 0.04, 8, 0x9a7a4a, x, 0.9 + (k === 1 ? 0.06 : 0), 0); ar.rotation.z = Math.PI / 2; ar.scale.set(1, 1, 1); });   // arcos del toldo
      box(p, 1.16, 0.04, 0.9, 0x8a6a3e, 0, 1.2, 0).rotation.z = 0; box(p, 1.1, 0.04, 0.9, 0x7a5c34, 0, 1.16, 0);
      ico(p, 0.2, 0xb89a6a, 0.35, 0.58, 0.05, 1, 1.2, 1); ico(p, 0.18, 0xa8895a, -0.1, 0.56, -0.1, 1, 1.1, 1); cyl(p, 0.17, 0.19, 0.34, 7, 0x6b4a2a, 0.85, 0.17, 0.5); box(p, 0.34, 0.34, 0.34, 0x8a6a3e, 0.75, 0.17, -0.55).rotation.y = 0.4;
    } else if (type === 'inn') {                                                                      // cabaña de troncos con tejado a dos aguas, puerta, ventana encendida y chimenea
      box(g, 1.7, 0.05, 1.5, dirt, 0, 0.025, 0).rotation.y = 0.12;
      for (i = 0; i < 5; i++) { cyl(p, 0.1, 0.1, 1.2, 6, i % 2 ? 0x7a5232 : 0x6b4a2a, 0, 0.1 + i * 0.17, 0.4).rotation.z = Math.PI / 2; cyl(p, 0.1, 0.1, 1.2, 6, i % 2 ? 0x7a5232 : 0x6b4a2a, 0, 0.1 + i * 0.17, -0.4).rotation.z = Math.PI / 2; }   // paredes de troncos
      [-1, 1].forEach(function (s) { box(p, 0.18, 0.9, 0.9, 0x6b4a2a, s * 0.55, 0.47, 0); });
      var rf = box(p, 1.5, 0.06, 0.7, 0x8a6a3a, 0, 1.18, 0.34); rf.rotation.x = -0.6; rf = box(p, 1.5, 0.06, 0.7, 0x7a5c34, 0, 1.18, -0.34); rf.rotation.x = 0.6;   // tejado de paja
      box(p, 1.3, 0.5, 0.06, 0x6b4a2a, 0, 1.0, 0.62).rotation.z = 0; box(p, 0.3, 0.55, 0.05, 0x3a2418, 0, 0.3, 0.62); box(p, 0.2, 0.2, 0.05, 0xffd070, 0.4, 0.55, 0.62).material = K.mat(0xffd070, 0xffa830);
      box(p, 0.2, 0.55, 0.2, 0x8a8d99, -0.45, 1.45, -0.2); box(p, 0.35, 0.05, 0.3, 0x6b4a2a, 0, 0.05, 0.85);
      o.smoke = smoke(p, -0.45, 1.78, -0.2, 5);                                                       // humo de la chimenea
    } else if (type === 'camp') {                                                                     // fuego en el centro rodeado de piedras
      box(g, 1.5, 0.05, 1.3, dirt, 0, 0.025, 0).rotation.y = 0.12;
      for (i = 0; i < 9; i++) ico(p, 0.11, i % 2 ? 0x7a7d89 : 0x8a8d99, Math.cos(i * 0.7) * 0.42, 0.06, Math.sin(i * 0.7) * 0.42, 1, 0.8, 1);
      [0, 1, 2].forEach(function (k) { var lg = box(p, 0.5, 0.08, 0.08, 0x5a3a22, 0, 0.1 + k * 0.04, 0); lg.rotation.y = k * 1.05; });
      o.flame = fire(p, 0, 0.1, 0); o.smoke = smoke(p, 0, 0.95, 0, 4);                                // llama de varias lenguas + humo
    } else if (type === 'boss' && LM.level === 'cavern') {                                            // torre oscura entre cristales
      cyl(p, 1.15, 1.3, 3.4, 8, 0x4a5260, 0, 1.7, -1.0); cyl(p, 0.95, 1.0, 1.6, 8, 0x555e6c, 0, 4.2, -1.0); cone(p, 1.15, 1.4, 8, 0x2a2f3c, 0, 5.7, -1.0);
      [0, 1.6, 3.2].forEach(function (y) { cyl(p, 1.2 + (y ? 0 : 0.1), 1.2, 0.14, 8, 0x353c48, 0, 0.1 + y, -1.0); });
      box(p, 0.7, 1.1, 0.12, 0x07080c, 0, 0.55, -0.0); var wn = box(p, 0.18, 0.4, 0.08, 0x9a6bff, 0, 2.4, -0.02); wn.material = K.mat(0x9a6bff, 0x7a4bdf); var w2 = box(p, 0.18, 0.4, 0.08, 0x9a6bff, 0, 4.2, -0.08); w2.material = K.mat(0x9a6bff, 0x7a4bdf);
      var ft = cone(p, 0.3, 0.8, 5, 0x9a6bff, 0, 6.5, -1.0); ft.material = K.mat(0x9a6bff, 0x7a4bdf);
      [-2.2, -1.7, 1.7, 2.2].forEach(function (x, k) { var c = cone(p, 0.3, 1.4 + k % 2 * 0.8, 6, k % 2 ? 0x9a6bff : 0x4fd0ff, x, 0.8, -0.2 - k * 0.1); c.material = K.mat(k % 2 ? 0x9a6bff : 0x4fd0ff, k % 2 ? 0x6a3bdf : 0x1f90c0); });
    } else if (type === 'boss' && LM.level === 'grave') {                                             // montaña con cueva
      cone(p, 3.2, 3.6, 6, 0x6a7080, 0, 1.8, -3.2); cone(p, 2.0, 2.2, 6, 0x5d6372, -2.6, 1.1, -2.4); cone(p, 1.8, 2.0, 6, 0x636a7a, 2.5, 1.0, -2.2);
      [[-1.4, 0.4, -0.2], [1.4, 0.35, -0.3], [-2.2, 0.3, 0.3], [2.1, 0.3, 0.2]].forEach(function (r) { var k = box(p, 0.7, 0.6, 0.6, 0x555b69, r[0], r[1], r[2]); k.rotation.y = r[0]; k.rotation.z = r[0] * 0.1; });
      box(p, 0.3, 1.9, 0.5, 0x4a4f5c, -0.95, 0.95, -0.4); box(p, 0.3, 1.9, 0.5, 0x4a4f5c, 0.95, 0.95, -0.4); box(p, 2.2, 0.35, 0.5, 0x4a4f5c, 0, 1.9, -0.4);
      box(p, 1.3, 1.5, 0.4, 0x07080c, 0, 0.75, -0.55);
      [-0.3, 0.3].forEach(function (x) { var e = box(p, 0.12, 0.08, 0.05, 0x58ffb0, x, 1.1, -0.33); e.material = K.mat(0x58ffb0, 0x58ffb0); });
      [-1.25, 1.25].forEach(function (x) { cyl(p, 0.05, 0.05, 0.9, 5, 0xc9c5b0, x, 0.45, 0.1); var sk = ico(p, 0.18, 0xd8d4c0, x, 1.0, 0.1); var fl = ico(p, 0.12, 0x58ffb0, x, 1.3, 0.1); fl.material = K.mat(0x58ffb0, 0x58ffb0); });
    } else if (type === 'boss') {                                                                     // fortaleza con torres
      box(p, 1.5, 1.4, 1.1, 0x8a8d99, 0, 0.7, 0); box(p, 0.5, 0.7, 0.06, 0x2a1e16, 0, 0.35, 0.57); cone(p, 1.0, 0.9, 4, 0x7a2330, 0, 1.85, 0).rotation.y = Math.PI / 4;
      [-0.95, 0.95].forEach(function (x) { [-0.6, 0.6].forEach(function (z) { cyl(p, 0.28, 0.3, 1.6, 7, 0x9a9daa, x, 0.8, z); cone(p, 0.38, 0.5, 7, 0xd9453a, x, 1.85, z); }); });
      box(p, 0.05, 0.9, 0.05, 0x4a3a2a, 0, 2.7, 0); box(p, 0.5, 0.3, 0.04, 0xe8bd5a, 0.28, 3.0, 0);
    }
    if (LM.night()) {                                                  // cementerio y caverna: estaciones apagadas para que no sobresalgan (las llamas conservan su brillo)
      o.g.traverse(function (m) {
        if (!m.material || !m.material.color || !m.material.clone || (m.material.emissive && m.material.emissive.getHex() > 0)) return;
        m.material = m.material.clone(); m.material.color.multiplyScalar(0.45);
      });
    }
    return o;
  };
})();
// FIN DE ARCHIVO
