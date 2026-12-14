// Nivel 5 del mapa de la run: la torre (solo vista). Rellanos apilados (cada pared trasera = la puerta del piso; su borde superior es el suelo del siguiente),
// escalera a la izquierda y puertas con el símbolo de lo que hay detrás. LM.pos (lpmap.js) coloca los nodos; aquí van el mundo, las puertas y el camino del grupo.
window.TT = window.TT || {};
(function () {
  var K = TT.LPHub.kit, box = K.box, cyl = K.cyl, cone = K.cone, put = K.put, geo = K.geo, LM = TT.LPMap, TZ = 3.4, TH = 1.8, SX = -5.5, CX = -0.8, W = 11.2;
  function ico(g, r, col, x, y, z, em) { return put(g, geo('ti' + r, function () { return new THREE.IcosahedronGeometry(r, 0); }), col, x, y, z, em); }
  function glow(m, c, e) { m.material = K.mat(c, e); m.castShadow = false; return m; }
  function zw(f) { return -(f - 1) * TZ; }

  // Mundo: losas, paredes, escalera, antorchas y bordes de cada rellano.
  LM.tower = function (scene, F) {
    var g = new THREE.Group(), fl = [], f, k;
    for (f = 1; f <= F; f++) {
      var y = (f - 1) * TH, z = zw(f), last = f === F, wh = last ? 3.6 : TH, col = f % 2 ? 0x6a6670 : 0x5f5b66;
      box(g, W, y + 0.5, TZ, col, CX, (y - 0.5) / 2, z + TZ / 2).castShadow = false;                              // masa de piedra bajo el rellano
      box(g, W, 0.12, TZ - 0.02, f % 2 ? 0x7a7682 : 0x6f6b78, CX, y + 0.02, z + TZ / 2);                          // suelo
      box(g, W, wh, 0.5, 0x4a4650, CX, y + wh / 2, z - 0.25);                                                     // pared trasera (con las puertas)
      box(g, W, 0.1, 0.16, 0x8a8590, CX, y + 0.05, z + TZ - 0.06); box(g, 0.3, 0.5, TZ, 0x4a4650, 4.9, y + 0.25, z + TZ / 2);   // borde delantero y pretil derecho
      box(g, 0.3, 0.5, TZ, 0x4a4650, -6.5, y + 0.25, z + TZ / 2); box(g, 0.34, wh + 0.3, 0.6, 0x3d3a44, 4.9, y + wh / 2 + 0.1, z - 0.2); box(g, 0.34, wh + 0.3, 0.6, 0x3d3a44, -6.5, y + wh / 2 + 0.1, z - 0.2);   // pilares de las esquinas
      [-1.35, 1.35].forEach(function (x) { box(g, 0.08, 0.5, 0.08, 0x2a2630, x, y + 1.05, z + 0.1); var fm = glow(cone(g, 0.09, 0.28, 5, 0xffa030, x, y + 1.42, z + 0.1), 0xffa030, 0xff7a10); fl.push(fm); });   // antorchas entre puertas
      if (!last) for (k = 0; k < 9; k++) { var st = (k + 1) * (TH / 9); box(g, 1.5, st, TZ / 9, k % 2 ? 0x77737f : 0x6c6875, SX, y + st / 2, z + TZ - (k + 0.5) * (TZ / 9)); }   // escalera hasta el rellano siguiente
    }
    scene.add(g); var deco = new THREE.Group(); deco.userData.flames = fl; g.userData.deco = deco; return g;
  };

  // Camino del grupo de un nodo al siguiente: por la escalera de la izquierda (de rellano en rellano) y luego hasta la puerta.
  LM.towerPath = function (start, n) {
    var q = LM.pos(n), V = THREE.Vector3, pts = [start.clone()], cf = Math.round(start.y / TH) + 1;
    if (n.floor > cf) { var yc = (cf - 1) * TH + 0.14; pts.push(new V(SX, yc, zw(cf) + TZ - 0.1), new V(SX, yc + TH, zw(cf) - 0.2)); }
    pts.push(new V(q.x, q.y + 0.14, q.z + 0.9)); return pts;
  };
  LM.towerAim = function (n) { var q = LM.pos(n); return { x: CX, y: q.y + 1.3, z: q.z - 0.4 }; };

  // Puerta de un nodo: marco de piedra, hoja de madera y su símbolo luminoso encima; disponible = marco dorado, ya pasada = abierta y oscura.
  LM.door = function (type, state) {
    var g = new THREE.Group(), o = { g: g }, p = new THREE.Group(), boss = type === 'boss', past = state === 'past', av = state === 'av', w = boss ? 2.6 : 1.4, h = boss ? 2.9 : 1.4, i;
    g.add(p); o.p = p;
    box(p, 0.3, h + 0.1, 0.4, 0x8a8590, -w / 2 - 0.15, h / 2, 0.1); box(p, 0.3, h + 0.1, 0.4, 0x8a8590, w / 2 + 0.15, h / 2, 0.1); box(p, w + 0.9, 0.3, 0.44, 0x9a95a0, 0, h + 0.15, 0.1);
    if (av) { var tr = glow(box(p, w + 0.9, 0.06, 0.46, 0xffc040, 0, h + 0.33, 0.1), 0xffc040, 0xffa010); }
    box(p, w, h, 0.08, past ? 0x0b0b10 : boss ? 0x2a1a1a : 0x5a3a24, 0, h / 2, 0.02);
    if (!past) { for (i = -1; i <= 1; i += 2) box(p, 0.08, h, 0.06, 0x2a1e16, i * w / 4, h / 2, 0.08); box(p, w, 0.07, 0.06, 0x2a1e16, 0, h * 0.35, 0.08); box(p, w, 0.07, 0.06, 0x2a1e16, 0, h * 0.7, 0.08); }
    var sy = h + 0.62, sc = boss ? 1.6 : 1, S = new THREE.Group(); S.position.set(0, sy, 0.3); S.scale.setScalar(sc * (past ? 0.8 : 1)); p.add(S);
    var wc = past ? 0x555560 : 0xd8dce8, we = past ? 0 : 0x8890a8;
    if (type === 'battle') { [0.78, -0.78].forEach(function (a) { var s = box(S, 0.09, 0.8, 0.05, wc, 0, 0, 0, we); s.rotation.z = a; s.castShadow = false; }); }
    else if (type === 'elite' || boss) {
      var sk = ico(S, 0.2, past ? 0x555560 : 0xe8d8c0, 0, 0.05, 0, past ? 0 : 0xa03020), jw = box(S, 0.22, 0.1, 0.16, past ? 0x555560 : 0xe8d8c0, 0, -0.17, 0, past ? 0 : 0xa03020);
      [-0.08, 0.08].forEach(function (x) { box(S, 0.07, 0.08, 0.05, 0x000000, x, 0.07, 0.18); });
      [0.78, -0.78].forEach(function (a) { var s = box(S, 0.07, 0.8, 0.04, 0xb04030, 0, 0, -0.1, past ? 0 : 0x801810); s.rotation.z = a; });
    } else if (type === 'camp') { o.flame = LM.fire(S, 0, -0.25, 0); o.flame.scale.setScalar(0.8); box(S, 0.4, 0.07, 0.07, 0x5a3a22, 0, -0.26, 0).rotation.z = 0.2; box(S, 0.4, 0.07, 0.07, 0x5a3a22, 0, -0.26, 0).rotation.z = -0.2; }
    else if (type === 'shop') { var cn = cyl(S, 0.3, 0.3, 0.07, 10, past ? 0x6a6050 : 0xe8bd5a, 0, 0, 0, past ? 0 : 0xc09020); cn.rotation.x = Math.PI / 2; box(S, 0.08, 0.34, 0.09, 0x9a7a20, 0, 0, 0.02); }
    else if (type === 'inn') { box(S, 0.5, 0.32, 0.08, past ? 0x6a6050 : 0xffcf70, 0, -0.1, 0, past ? 0 : 0xd09030); var rf = cone(S, 0.42, 0.28, 4, past ? 0x4a4038 : 0xd9453a, 0, 0.2, 0); rf.rotation.y = Math.PI / 4; }
    if (boss) { [-1, 1].forEach(function (d) { box(p, 0.1, 1.0, 0.1, 0x2a2630, d * (w / 2 + 0.9), 0.5, 0.2); var bf = glow(cone(p, 0.16, 0.45, 5, 0xff5a20, d * (w / 2 + 0.9), 1.25, 0.2), 0xff5a20, 0xff3a10); }); box(p, 0.7, 0.05, 0.05, 0xd9453a, 0, h * 0.5, 0.09, 0x801810); }
    return o;
  };
})();
// FIN DE ARCHIVO
