// Maquetas de los nodos del mapa de la run (solo vista): cada punto es una escena pequeña metida en un claro del bosque (sin plataforma ni aro).
// LM.prop(tipo, estado) -> { g, p, flame? }. estado: 'av' disponible, 'past' ya pasado (más musgo), '' lejano. La disponibilidad se marca con luciérnagas (scene_map3d.js).
window.TT = window.TT || {};
(function () {
  var K = TT.LPHub.kit, box = K.box, cyl = K.cyl, cone = K.cone, put = K.put, geo = K.geo, LM = TT.LPMap;
  function ico(g, r, col, x, y, z, sx, sy, sz) { var o = put(g, geo('ni' + r, function () { return new THREE.IcosahedronGeometry(r, 0); }), col, x, y, z); o.scale.set(sx || 1, sy || 1, sz || 1); return o; }
  function rnd(i) { var t = Math.sin(i * 91.7 + 3.1) * 43758.5453; return t - Math.floor(t); }

  LM.prop = function (type, state) {
    var g = new THREE.Group(), o = { g: g }, past = state === 'past', big = type === 'boss', r = big ? 1.6 : 1.0, i;
    var dc = past ? [0x6f7a48, 0x62703f] : [0x9a7c4c, 0x86693f];                                      // claro de tierra pisada (musgoso si ya se pasó)
    cyl(g, r, r + 0.1, 0.05, 8, dc[0], 0, 0.025, 0).rotation.y = 0.2; cyl(g, r * 0.7, r * 0.78, 0.07, 7, dc[1], 0.12, 0.03, -0.06).rotation.y = 0.6;
    for (i = 0; i < 12; i++) { var a = i * 0.55 + rnd(i) * 0.4, rr = r * (1.0 + rnd(i + 3) * 0.35); if (i % 3 === 0) ico(g, 0.09 + rnd(i) * 0.08, 0x8a8d99, Math.cos(a) * rr, 0.06, Math.sin(a) * rr, 1, 0.7, 1.1); else cone(g, 0.05, 0.2 + rnd(i + 5) * 0.12, 4, i % 2 ? 0x4f8a38 : 0x62a043, Math.cos(a) * rr, 0.12, Math.sin(a) * rr); }   // piedras y matas en el borde
    var p = new THREE.Group(); p.position.y = 0.05; g.add(p); o.p = p;
    if (type === 'battle') {                                                                          // barricada derribada, espadas clavadas y estandarte roto
      [-0.5, 0.05, 0.55].forEach(function (x, k) { var st = box(p, 0.09, 0.95 - k * 0.12, 0.09, 0x6b4a2a, x, 0.4, -0.45); st.rotation.z = (k - 1) * 0.28; cone(p, 0.06, 0.16, 4, 0x6b4a2a, x - (k - 1) * 0.11, 0.9 - k * 0.1, -0.45); });
      box(p, 1.3, 0.08, 0.08, 0x5a3a22, 0, 0.35, -0.42).rotation.z = 0.08; box(p, 1.1, 0.08, 0.08, 0x5a3a22, 0.1, 0.6, -0.42).rotation.z = -0.1;
      [-1, 1].forEach(function (s) { var b = box(p, 0.08, 0.95, 0.03, 0xb4bcc8, s * 0.1, 0.55, 0.15); b.rotation.set(0.12, 0, s * 0.35); var h = box(p, 0.26, 0.06, 0.07, 0x6a4a2a, s * 0.1 - s * 0.14, 0.86, 0.17); h.rotation.z = s * 0.35; });
      cyl(p, 0.24, 0.24, 0.05, 6, 0x4a6fcf, 0.62, 0.26, 0.3).rotation.set(1.2, 0, 0.4); box(p, 0.05, 1.4, 0.05, 0x5a3a22, -0.75, 0.7, 0.2); box(p, 0.38, 0.3, 0.03, 0xb03a30, -0.57, 1.18, 0.2).rotation.z = -0.12;
    } else if (type === 'elite') {                                                                    // empalizada con cráneo, huesos y antorchas
      box(p, 0.07, 1.15, 0.07, 0x4a3a2a, 0, 0.58, -0.1); ico(p, 0.2, 0xd8d2c0, 0, 1.22, -0.1, 1, 1.05, 1.1); box(p, 0.22, 0.1, 0.2, 0xd8d2c0, 0, 1.06, -0.04); [-1, 1].forEach(function (s) { box(p, 0.07, 0.07, 0.05, 0x1a1210, s * 0.08, 1.24, 0.08); cone(p, 0.05, 0.32, 4, 0xd8d2c0, s * 0.22, 1.36, -0.1).rotation.z = -s * 0.7; });
      for (i = 0; i < 5; i++) { var bn = box(p, 0.4, 0.06, 0.06, 0xd8d2c0, -0.5 + rnd(i) * 0.6, 0.05 + (i % 2) * 0.05, 0.4 + rnd(i + 2) * 0.3); bn.rotation.y = rnd(i + 4) * 3; }
      [-0.8, 0.8].forEach(function (x) { box(p, 0.06, 1.0, 0.06, 0x4a3a2a, x, 0.5, 0.1); cone(p, 0.1, 0.24, 5, 0xffb23d, x, 1.12, 0.1).material = K.mat(0xffb23d, 0xff8a1f); });
      box(p, 0.05, 1.5, 0.05, 0x4a3a2a, 0.62, 0.75, -0.5); box(p, 0.42, 0.34, 0.03, 0x8a2a2a, 0.83, 1.3, -0.5);
    } else if (type === 'rest') {                                                                     // tienda verde, troncos de asiento y piedras de fogata apagada
      var tn = cone(p, 0.7, 0.95, 4, 0x4a9a5a, 0, 0.48, -0.1); tn.rotation.y = Math.PI / 4; box(p, 0.24, 0.45, 0.04, 0x2a3a2a, 0, 0.23, 0.34);
      [-0.55, 0.65].forEach(function (x, k) { cyl(p, 0.14, 0.14, 0.5, 6, 0x7a5232, x, 0.14, 0.6 + k * 0.1).rotation.z = Math.PI / 2; });
      for (i = 0; i < 6; i++) ico(p, 0.07, 0x7a7d89, 0.1 + Math.cos(i * 1.05) * 0.22, 0.05, 0.75 + Math.sin(i * 1.05) * 0.2, 1, 0.8, 1);
    } else if (type === 'chest') {                                                                    // cofre medio oculto entre rocas, arbusto y setas
      box(p, 0.7, 0.4, 0.45, 0x8a5a2a, 0, 0.2, 0); box(p, 0.72, 0.16, 0.47, 0xa8783c, 0, 0.48, 0); box(p, 0.1, 0.5, 0.5, 0xe8bd5a, 0, 0.28, 0); box(p, 0.1, 0.12, 0.06, 0xe8bd5a, 0, 0.42, 0.26);
      ico(p, 0.38, 0x8a8d99, -0.62, 0.2, -0.1, 1.2, 0.8, 1); ico(p, 0.26, 0x767986, -0.35, 0.12, -0.4, 1, 0.7, 1); ico(p, 0.3, 0x3f7a3a, 0.62, 0.14, -0.2, 1.2, 0.8, 1); ico(p, 0.2, 0x4c8a3a, 0.8, 0.1, 0.1, 1, 0.8, 1);
      [0.35, 0.5].forEach(function (x, k) { cyl(p, 0.013, 0.013, 0.1, 4, 0xe8e0d0, x, 0.05, 0.5 + k * 0.05); cone(p, 0.06, 0.05, 6, k ? 0xd9453a : 0xb8703a, x, 0.12, 0.5 + k * 0.05).rotation.x = Math.PI; });
    } else if (type === 'shop') {                                                                     // carreta del mercader con toldo, barriles y cajas
      box(p, 1.2, 0.1, 0.7, 0x8a5a2a, 0, 0.38, 0); box(p, 1.2, 0.26, 0.06, 0x6b4a2a, 0, 0.54, 0.33); box(p, 1.2, 0.26, 0.06, 0x6b4a2a, 0, 0.54, -0.33);
      [-0.45, 0.45].forEach(function (x) { cyl(p, 0.27, 0.27, 0.06, 8, 0x4a3a2a, x, 0.27, 0.42).rotation.x = Math.PI / 2; cyl(p, 0.27, 0.27, 0.06, 8, 0x4a3a2a, x, 0.27, -0.42).rotation.x = Math.PI / 2; });
      box(p, 0.08, 0.06, 0.8, 0x6b4a2a, -0.95, 0.3, 0); [-0.5, 0.5].forEach(function (x) { box(p, 0.05, 0.6, 0.05, 0x6b4a2a, x, 0.75, 0.3); box(p, 0.05, 0.6, 0.05, 0x6b4a2a, x, 0.75, -0.3); });
      for (i = 0; i < 4; i++) { var st = box(p, 0.3, 0.04, 0.9, i % 2 ? 0xc9c0a8 : 0xc8453a, -0.45 + i * 0.3, 1.08 - 0.03 * (i % 2), 0); st.rotation.x = 0; }
      cyl(p, 0.17, 0.19, 0.34, 7, 0x8a5a2a, 0.85, 0.17, 0.5); box(p, 0.34, 0.34, 0.34, 0xa8783c, 0.75, 0.17, -0.5).rotation.y = 0.4; box(p, 0.4, 0.3, 0.1, 0xe8bd5a, 0.4, 0.72, 0);
    } else if (type === 'camp') {                                                                     // hoguera con troncos, tienda y puesto del mercader
      [0, 1, 2].forEach(function (k) { var lg = box(p, 0.5, 0.08, 0.08, 0x5a3a22, 0, 0.1 + k * 0.04, 0); lg.rotation.y = k * 1.05; });
      for (i = 0; i < 7; i++) ico(p, 0.07, 0x7a7d89, Math.cos(i * 0.9) * 0.34, 0.05, Math.sin(i * 0.9) * 0.34, 1, 0.8, 1);
      o.flame = cone(p, 0.2, 0.5, 5, 0xffb23d, 0, 0.42, 0); o.flame.material = K.mat(0xffb23d, 0xff8a1f); o.flame.castShadow = false;
      var tt = cone(p, 0.5, 0.7, 4, 0xc9a46a, 0.9, 0.35, -0.35); tt.rotation.y = Math.PI / 4;
      [-0.15, 0.35].forEach(function (x) { box(p, 0.05, 0.62, 0.05, 0x6b4a2a, -0.85 + x, 0.31, 0.25); box(p, 0.05, 0.8, 0.05, 0x6b4a2a, -0.85 + x, 0.4, -0.25); });
      box(p, 0.62, 0.22, 0.3, 0xa8783c, -0.7, 0.11, 0.25); for (i = 0; i < 4; i++) box(p, 0.17, 0.04, 0.62, i % 2 ? 0xc9c0a8 : 0xc8453a, -0.95 + i * 0.17, 0.74 - 0.03 * (i % 2), 0).rotation.x = 0.25;
    } else if (type === 'boss') {                                                                     // fortaleza con torres
      box(p, 1.5, 1.4, 1.1, 0x8a8d99, 0, 0.7, 0); box(p, 0.5, 0.7, 0.06, 0x2a1e16, 0, 0.35, 0.57); cone(p, 1.0, 0.9, 4, 0x7a2330, 0, 1.85, 0).rotation.y = Math.PI / 4;
      [-0.95, 0.95].forEach(function (x) { [-0.6, 0.6].forEach(function (z) { cyl(p, 0.28, 0.3, 1.6, 7, 0x9a9daa, x, 0.8, z); cone(p, 0.38, 0.5, 7, 0xd9453a, x, 1.85, z); }); });
      box(p, 0.05, 0.9, 0.05, 0x4a3a2a, 0, 2.7, 0); box(p, 0.5, 0.3, 0.04, 0xe8bd5a, 0.28, 3.0, 0);
    }
    return o;
  };
})();
// FIN DE ARCHIVO
