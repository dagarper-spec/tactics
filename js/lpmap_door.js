// Puertas de la torre (nivel 5): jambas y arco de dovelas, hoja de tablones con herrajes y, en el tímpano, un medallón con el símbolo de lo que hay detrás.
// Disponible = medallón brillante con luz; sin elegir = apagado; ya pasada = abierta y oscura. Solo vista.
window.TT = window.TT || {};
(function () {
  var D = TT.LPDetail, K = TT.LPHub.kit, box = K.box, cyl = K.cyl, cone = K.cone, put = K.put, geo = K.geo, LM = TT.LPMap;
  function em(m, c, e) { m.material = K.mat(c, e); m.castShadow = false; return m; }
  function ico(g, r, c, x, y, z, e) { return em(put(g, geo('di' + r, function () { return new THREE.IcosahedronGeometry(r, 0); }), c, x, y, z), c, e); }
  var GLOW = { battle: [0xdde2ee, 0x6a7ab0], elite: [0xe8d8c0, 0xc02818], boss: [0xe8d8c0, 0xd02010], camp: [0xffb040, 0xff7a10], shop: [0xf0c850, 0xc89418], inn: [0xffd070, 0xd09030] };

  // Símbolo (z hacia fuera, y arriba), centrado en el origen y de ~0.7 de alto.
  var BACK = { battle: 0x1c2848, elite: 0x4a1010, boss: 0x4a1010, camp: 0x5a2a0a, shop: 0x4a3a0a, inn: 0x4a2a14 };   // fondo del medallón por tipo: contraste con el símbolo
  function symbol(S, type, st, o) {
    var g = GLOW[type], c = st === 'past' ? 0x55555f : g[0], e = st === 'av' ? g[1] : st === 'past' ? 0 : 0x15151c, a;
    function blade(rz, col, ee) { var b = new THREE.Group(); b.rotation.z = rz; S.add(b); box(b, 0.085, 0.56, 0.03, col, 0, 0.05, 0, ee); cone(b, 0.0425, 0.12, 4, col, 0, 0.39, 0).material = K.mat(col, ee); box(b, 0.3, 0.05, 0.06, col, 0, -0.22, 0, ee); box(b, 0.05, 0.16, 0.05, 0x4a3524, 0, -0.33, 0); ico(b, 0.05, col, 0, -0.43, 0, ee); }
    if (type === 'battle') { blade(0.75, c, e); blade(-0.75, c, e); }
    else if (type === 'elite' || type === 'boss') {
      blade(0.78, 0xb04030, st === 'past' ? 0 : e === 0x15151c ? 0x15151c : 0x601008); blade(-0.78, 0xb04030, st === 'past' ? 0 : e === 0x15151c ? 0x15151c : 0x601008);
      var sk = ico(S, 0.2, c, 0, 0.04, 0.12, e); sk.scale.set(1, 0.9, 0.9); box(S, 0.2, 0.1, 0.14, c, 0, -0.17, 0.1, e); box(S, 0.07, 0.09, 0.05, 0x050505, -0.08, 0.06, 0.3); box(S, 0.07, 0.09, 0.05, 0x050505, 0.08, 0.06, 0.3); box(S, 0.04, 0.06, 0.05, 0x050505, 0, -0.04, 0.3);
      if (type === 'boss') { [-1, 1].forEach(function (d) { var h = cone(S, 0.07, 0.3, 5, c, d * 0.22, 0.24, 0.12); h.rotation.z = -d * 0.5; h.material = K.mat(c, e); }); }
    }
    else if (type === 'camp') { o.flame = LM.fire(S, 0, -0.2, 0.05); o.flame.scale.setScalar(0.85); [0.35, -0.35].forEach(function (r) { box(S, 0.5, 0.08, 0.08, 0x5a3a22, 0, -0.24, 0.02).rotation.z = r; }); for (a = 0; a < 5; a++) ico(S, 0.06, 0x6a6a74, Math.cos(a * 1.3) * 0.3, -0.3, Math.sin(a * 1.3) * 0.08 + 0.05, 0); }
    else if (type === 'shop') { [[-0.12, -0.12], [0.12, -0.14], [0, -0.04]].forEach(function (p, i) { var cn = cyl(S, 0.2, 0.2, 0.05, 12, c, p[0], p[1] - 0.05 + i * 0.0, 0.05 + i * 0.01, e); cn.rotation.x = Math.PI / 2; cn.material = K.mat(c, e); }); var cd = cyl(S, 0.22, 0.22, 0.05, 14, c, 0.0, 0.16, 0.12, e); cd.rotation.x = Math.PI / 2; cd.material = K.mat(c, e); box(S, 0.05, 0.22, 0.03, 0xb89018, 0, 0.16, 0.16, e); }
    else if (type === 'inn') { var mg = cyl(S, 0.18, 0.15, 0.34, 10, c, -0.03, -0.04, 0.1, e); mg.material = K.mat(c, e); box(S, 0.06, 0.2, 0.06, c, 0.22, -0.02, 0.1, e); box(S, 0.14, 0.05, 0.06, c, 0.17, 0.08, 0.1, e); box(S, 0.14, 0.05, 0.06, c, 0.17, -0.12, 0.1, e); ico(S, 0.14, 0xf4f0e0, -0.03, 0.17, 0.1, st === 'av' ? 0x807860 : 0); box(S, 0.3, 0.05, 0.05, 0x3a2a1e, 0, -0.24, 0.1); }
  }

  LM.door = function (type, state, node) {
    var g = new THREE.Group(), o = { g: g }, p = new THREE.Group(), boss = type === 'boss', st = state === 'av' ? 'av' : state === 'past' ? 'past' : 'off', ow = boss ? 2.2 : 1.5, oh = boss ? 2.4 : 1.8, i, v = node ? (node.floor * 5 + node.col * 3) % 3 : 0;   // v = variante: 0 lisa, 1 oscura con reja, 2 clara con musgo
    g.add(p); o.p = p;
    var S = new THREE.Group(); S.position.set(0, oh + ow * (boss ? 0.2 : 0.27), 0.16); S.scale.setScalar(boss ? 1.9 : 1.55);   // medallón grande para que se lea el símbolo p.add(S);
    var rim = cyl(S, 0.5, 0.5, 0.08, 18, 0xc89c40, 0, 0, -0.03); rim.rotation.x = Math.PI / 2; var bk = cyl(S, 0.4, 0.4, 0.1, 18, BACK[type] || 0x14121a, 0, 0, -0.02); bk.rotation.x = Math.PI / 2;
    symbol(S, type, st, o);
    if (st === 'av' && THREE.PointLight) { var l = new THREE.PointLight(GLOW[type][1], 0.4, 5, 1.5); l.position.set(0, oh + 0.3, 2.2); p.add(l); }
    if (THREE.BufferGeometry && THREE.Matrix4 && !THREE.noMerge && D && D.Bake) {                       // marco, arco y hoja horneados
      var T = THREE, R = D.rng(boss ? 5 : 11), col = D.col, bx = D.geo('b', function () { return new T.BoxGeometry(1, 1, 1); }), cy = D.geo('y8', function () { return new T.CylinderGeometry(1, 1, 1, 14); }), ic = D.geo('i', function () { return new T.IcosahedronGeometry(1, 0); }), bk2 = new D.Bake();
      var B = function (gm, c, x, y, z, w, h, d, rx, ry, rz) { bk2.add(gm, col(c, 0.88 + R() * 0.24), x, y, z, w, h, d, rx || 0, ry || 0, rz || 0); }, STN = [[0x8a8590, 0x7a7580, 0x9a95a0, 0x6f6a78], [0x6a6a7c, 0x5f5f72, 0x77778a, 0x55556a], [0x9a8f80, 0x8a8072, 0xa89c8a, 0x7a7064]][v], WOOD = [[0x5a3a24, 0x4e3220, 0x654229], [0x3a2a24, 0x30221c, 0x40302a], [0x7a5a34, 0x6e4f2e, 0x846238]][v], pick = function (a) { return a[Math.floor(R() * a.length)]; };
      var n = Math.round(oh / 0.45), bh = oh / n, ro = ow / 2 + 0.2, nv = boss ? 13 : 9;
      for (i = 0; i < n; i++) { [-1, 1].forEach(function (d) { B(bx, pick(STN), d * ro, bh * (i + 0.5), 0.1, 0.4, bh * 0.96, 0.4); }); }
      for (i = 0; i < nv; i++) { var th = Math.PI * (i + 0.5) / nv, kc = i === (nv - 1) / 2; B(bx, kc ? 0xb0aab8 : pick(STN), Math.cos(th) * ro, oh + Math.sin(th) * ro, kc ? 0.15 : 0.1, (Math.PI * ro / nv) * 0.98, kc ? 0.5 : 0.4, kc ? 0.5 : 0.4, 0, 0, th - Math.PI / 2); }
      B(cy, 0x14121a, 0, oh, 0.0, ow / 2 + 0.01, 0.1, ow / 2 + 0.01, Math.PI / 2, 0, 0);                         // tímpano
      B(bx, 0x6a6674, 0, 0.04, 0.38, ow + 1.0, 0.1, 0.7);                                                       // umbral
      if (st === 'past') B(bx, 0x050408, 0, oh / 2, 0.04, ow, oh, 0.08);
      else { var np = boss ? 8 : 5, pw = ow / np; for (i = 0; i < np; i++) B(bx, WOOD[i % 3], -ow / 2 + pw * (i + 0.5), oh / 2, 0.06, pw * 0.96, oh, 0.1);
        (v === 1 ? [0.18, 0.8] : [0.2, 0.52, 0.84]).forEach(function (k) { B(bx, 0x23222a, 0, oh * k, 0.13, ow, 0.1, 0.05); for (var r = 0; r < np + 1; r++) B(ic, 0x4a4a54, -ow / 2 + pw * r, oh * k, 0.17, 0.035, 0.035, 0.035); });
        var hx = boss ? -0.12 : (v === 1 ? -0.45 : 0.45); B(bx, 0x23222a, hx, oh * 0.45, 0.14, 0.1, 0.22, 0.06); B(cy, 0x23222a, hx, oh * 0.45, 0.18, v === 2 ? 0.11 : 0.07, 0.03, v === 2 ? 0.11 : 0.07, Math.PI / 2, 0, 0);
        if (v === 1 && !boss) { B(bx, 0x050408, 0, oh * 0.64, 0.12, 0.44, 0.3, 0.05); for (var gb = -1; gb <= 1; gb++) B(bx, 0x6a6a74, gb * 0.12, oh * 0.64, 0.16, 0.03, 0.32, 0.03); }
        if (boss) { B(bx, 0x14121a, 0, oh / 2, 0.14, 0.06, oh, 0.05); B(bx, 0x23222a, 0.12, oh * 0.45, 0.14, 0.1, 0.22, 0.06); } }
      p.add(bk2.mesh(true));
    } else { box(p, ow, oh, 0.1, 0x5a3a24, 0, oh / 2, 0.06); box(p, 0.4, oh, 0.4, 0x8a8590, -ow / 2 - 0.2, oh / 2, 0.1); box(p, 0.4, oh, 0.4, 0x8a8590, ow / 2 + 0.2, oh / 2, 0.1); }
    if (boss) [-1, 1].forEach(function (d) { box(p, 0.12, 1.1, 0.12, 0x2a2630, d * (ow / 2 + 0.85), 0.55, 0.45); box(p, 0.4, 0.1, 0.4, 0x2a2630, d * (ow / 2 + 0.85), 1.12, 0.45); var bf = LM.fire(p, d * (ow / 2 + 0.85), 1.17, 0.45); (o.flames = o.flames || []).push(bf); });
    return o;
  };
})();
// FIN DE ARCHIVO
