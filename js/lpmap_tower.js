// Nivel 3 · La torre: mapa de terrazas apiladas (4 niveles, 2 pisos de la run por nivel) unidas por escaleras. Solo vista; el orden de los nodos sigue siendo el de RunMap.
window.TT = window.TT || {};
(function () {
  var K = TT.LPHub.kit, box = K.box, cyl = K.cyl, cone = K.cone, LM = TT.LPMap;
  var RR = [11, 8.6, 6.2, 3.8], STEP = 2.2, HW = 1.4;                    // radio del anillo de nodos por nivel, altura de cada terraza, medio ancho del anillo
  var SIDE = [125, 55, 55, 125, 125, 55, 55];                           // ángulo (grados, 90 = frente) de cada piso: zigzag por la mitad delantera para que nada quede tapado
  var STAIRS = [{ t: 1, a: 20 }, { t: 2, a: 160 }, { t: 3, a: 20 }];   // escalera que sube del nivel t al t+1
  function rad(d) { return d * Math.PI / 180; }
  LM.towerH = function (t) { return (t - 1) * STEP; };
  LM.towerPos = function (n) {                                           // posición 3D del nodo: terraza = ceil(piso/2)
    var f = n.floor, t = Math.min(4, Math.ceil(f / 2));
    if (f >= 8) return { x: 0, y: LM.towerH(4), z: -0.6 };               // jefe: en la cima
    var R = RR[t - 1], a = rad(SIDE[f - 1]) + (n.col - 1) * (2.5 / R) * (SIDE[f - 1] > 90 ? -1 : 1);
    return { x: Math.cos(a) * R, y: LM.towerH(t), z: Math.sin(a) * R };
  };
  LM.towerStart = { x: 0, y: 0, z: 13.4 };
  function tent(g, x, y, z, c) { cone(g, 0.8, 1.0, 5, c, x, y + 0.5, z); box(g, 0.25, 0.4, 0.05, 0x3a2a1a, x, y + 0.2, z + 0.62); }
  function torch(g, x, y, z) { cyl(g, 0.05, 0.06, 0.9, 5, 0x5a3a1a, x, y + 0.45, z); var f = cyl(g, 0.01, 0.13, 0.3, 5, 0xffa030, x, y + 1.05, z, 0xff7a10); (g.userData.torch = g.userData.torch || []).push(f); }
  function tree(g, x, y, z, s, col) { cyl(g, 0.08 * s, 0.12 * s, 0.7 * s, 5, 0x6b4a2a, x, y + 0.35 * s, z); cone(g, 0.7 * s, 1.1 * s, 6, col, x, y + 1.2 * s, z); cone(g, 0.5 * s, 0.9 * s, 6, col, x, y + 1.8 * s, z); }
  function rnd(i) { var t = Math.sin(i * 12.9898) * 43758.5453; return t - Math.floor(t); }

  LM.towerWorld = function (scene) {
    var g = new THREE.Group(), t, i, y;
    cyl(g, 30, 30, 0.5, 24, 0x5f9f48, 0, -0.25, 0);                                      // suelo
    for (t = 0; t < 4; t++) {                                                              // terrazas de piedra apiladas
      var r = RR[t] + HW, h = LM.towerH(t + 1);
      cyl(g, r, r + 0.35, h + 0.6, 20, t ? 0x8a8478 : 0x8a7a5a, 0, (h - 0.6) / 2, 0);   // muro
      cyl(g, r + 0.05, r + 0.05, 0.12, 20, t ? 0xb8b09a : 0x9aae62, 0, h - 0.04, 0);     // superficie
      cyl(g, r - 0.55, r - 0.55, 0.05, 20, t ? 0xa59c86 : 0x8da259, 0, h + 0.03, 0);     // camino del anillo
    }
    var top = LM.towerH(4);
    STAIRS.forEach(function (s) {                                                          // escaleras radiales entre terrazas
      var R = RR[s.t - 1], hy = LM.towerH(s.t), a = rad(s.a);
      for (i = 0; i < 5; i++) { var rr = R - 0.8 + (4 - i) * 0.45, sy = hy + (i + 1) * STEP / 5 - 0.1; box(g, 1.4, STEP / 5 + 0.2, 0.5, 0xc9c1ab, Math.cos(a) * rr, sy - (STEP / 5 + 0.2) / 2 + 0.1 + STEP / 5 * 0, Math.sin(a) * rr).rotation.y = -a + Math.PI / 2; }
    });
    for (i = 0; i < 5; i++) box(g, 2.2, 0.35, 0.6, 0xc9c1ab, 0, i * 0.0 + 0.1, 13.8 + i * 0.0);   // plataforma de entrada
    var cols = [0xc04a3a, 0x3a6aa8, 0xd8b04a, 0x8a5a9a];                                    // campamentos y antorchas en los anillos (mitad trasera, fuera de la ruta)
    for (t = 0; t < 4; t++) {
      y = LM.towerH(t + 1) + 0.05;
      for (i = 0; i < 5; i++) { var a = rad(190 + i * 32 + t * 9), R = RR[t] + (i % 2 ? 0.4 : -0.4); if (i % 2) tent(g, Math.cos(a) * R, y, Math.sin(a) * R, cols[(i + t) % 4]); else box(g, 0.5, 0.45, 0.5, 0x8a5a2a, Math.cos(a) * R, y + 0.22, Math.sin(a) * R); }
      for (i = 0; i < 8; i++) { var b = rad(i * 45 + 20), Rb = RR[t] + HW - 0.15; torch(g, Math.cos(b) * Rb, y, Math.sin(b) * Rb); }
    }
    var pal = [0x2f6a3a, 0x3f7a42, 0x24583a, 0x4a8a3a];
    for (i = 0; i < 70; i++) { var an = rnd(i) * Math.PI * 2, rr2 = 14.5 + rnd(i + 50) * 11; tree(g, Math.cos(an) * rr2, 0, Math.sin(an) * rr2, 0.9 + rnd(i + 9) * 0.9, pal[i % 4]); }
    for (i = 0; i < 24; i++) { var a3 = rnd(i + 77) * Math.PI * 2, r3 = 13 + rnd(i + 3) * 6; cone(g, 0.5 + rnd(i) * 0.5, 0.7 + rnd(i + 5) * 0.8, 5, 0x8a8d99, Math.cos(a3) * r3, 0.3, Math.sin(a3) * r3); }
    scene.add(g); g.userData.deco = { userData: { flames: g.userData.torch || [] } }; return g;
  };
})();
// FIN DE ARCHIVO
