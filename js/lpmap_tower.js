// Nivel 5 del mapa de la run: la torre (solo vista). Un decorado por rellano (`userData.fg[f]`; scene_map3d muestra solo el actual): muro de sillares,
// suelo de losas, escalera de piedra que sube desde la izquierda de la pantalla, columna, vigas, estandartes y antorchas con luz. Las puertas están en lpmap_door.js.
window.TT = window.TT || {};
(function () {
  var D = TT.LPDetail, K = TT.LPHub.kit, box = K.box, cone = K.cone, LM = TT.LPMap, TZ = 3.4, TD = 7.0, TH = 1.8, NS = 9, SW = 0.62;
  function zw(f) { return -(f - 1) * TZ; }
  function glow(m, c, e) { m.material = K.mat(c, e); m.castShadow = false; return m; }
  var ST = [0x5a5560, 0x625d6a, 0x4e4a56, 0x6a6574, 0x56525f];

  // Los rellanos se construyen al mostrarse por primera vez (scene_map3d llama a `userData.build(f)`).
  LM.tower = function (scene, F) {
    var g = new THREE.Group(), fg = {}, fl = [], lights = [], built = {}, f;
    g.userData.fg = fg; g.userData.deco = new THREE.Group(); g.userData.deco.userData.flames = fl; g.userData.deco.userData.lights = lights; scene.add(g);
    for (f = 1; f <= F; f++) { fg[f] = new THREE.Group(); g.add(fg[f]); }
    g.userData.build = function (n) { if (!built[n]) { built[n] = 1; room(fg[n], n, F, fl, lights); } };
    return g;
  };

  // Sala en U: pared del fondo (puerta central) y dos paredes laterales (puertas izquierda y derecha); la escalera llega por delante a la izquierda.
  function room(s, f, F, fl, lights) {
    var y = (f - 1) * TH, z = zw(f), last = f === F, wh = last ? 10 : 9.5, i, k, X0 = -2.4, X1 = 2.4, ZS = z + 3.4, ZF = z + TD;
    function torch(x, ty, tz, ry) {
      box(s, 0.1, 0.5, 0.1, 0x4a3524, x, ty, tz); box(s, 0.24, 0.08, 0.24, 0x23222a, x, ty + 0.27, tz); box(s, 0.05, 0.16, 0.18, 0x23222a, x, ty - 0.2, tz - 0.08);
      fl.push(glow(cone(s, 0.13, 0.36, 6, 0xff8a28, x, ty + 0.48, tz), 0xff8a28, 0xff6a10), glow(cone(s, 0.07, 0.22, 5, 0xffd860, x, ty + 0.42, tz), 0xffd860, 0xffc030));
      if (THREE.PointLight) { var l = new THREE.PointLight(0xffa860, 0.55, 9, 1.6); l.position.set(x, ty + 0.5, tz + 1.4); l.userData.i0 = 0.55; s.add(l); lights.push(l); }
    }
    torch(-1.8, y + 2.2, z + 0.14); torch(1.8, y + 2.2, z + 0.14);
    var cz = z + 3.2, cyh = y + 6.6;                                                                         // lámpara de aro colgada del techo, con velas
    box(s, 0.05, wh - 6.9, 0.05, 0x23222a, 0, y + 6.9 + (wh - 6.9) / 2, cz); if (THREE.PointLight) { var cl = new THREE.PointLight(0xffb070, 0.7, 16, 1.3); cl.position.set(0, cyh - 0.3, cz); cl.userData.i0 = 0.7; s.add(cl); lights.push(cl); }
    for (i = 0; i < 6; i++) { var an = i * 1.0472, cx = Math.cos(an) * 1.0, czz = Math.sin(an) * 1.0; box(s, 0.5, 0.06, 0.1, 0x23222a, cx * 0.5, cyh, cz + czz * 0.5).rotation.y = -an; box(s, 0.05, 0.22, 0.05, 0xe8dcc0, cx, cyh + 0.14, cz + czz); fl.push(glow(cone(s, 0.05, 0.14, 5, 0xffc050, cx, cyh + 0.34, cz + czz), 0xffc050, 0xffa020)); }
    if (!(THREE.BufferGeometry && THREE.Matrix4) || THREE.noMerge || !D || !D.Bake) return;                 // pruebas con THREE falso
    var T = THREE, R = D.rng(f * 31 + 7), col = D.col, geo = D.geo, hard = new D.Bake();
    var bx = geo('b', function () { return new T.BoxGeometry(1, 1, 1); }), cy = geo('y8', function () { return new T.CylinderGeometry(1, 1, 1, 8); }), ic = geo('i', function () { return new T.IcosahedronGeometry(1, 0); });
    function B(gm, c, x, yy, zz, w, h, d, rx, ry, rz) { hard.add(gm, col(c, 0.88 + R() * 0.24), x, yy, zz, w, h, d, rx || 0, ry || 0, rz || 0); }
    function pk() { return ST[Math.floor(R() * ST.length)]; }
    function course(a0, a1, y0, y1, fixed, depth, sc, alongZ, skip) {                                       // hiladas de sillares desplazadas, con juntas (a lo largo de x, o de z)
      var yy = y0, x, h, w, r = 0; sc = sc || 1;
      while (yy < y1 - 0.05) { h = Math.min((0.36 + R() * 0.12) * sc, y1 - yy); x = a0 - (r % 2) * 0.45 * sc;
        while (x < a1) { w = (0.55 + R() * 0.55) * sc; var xa = Math.max(x, a0), xb = Math.min(x + w, a1), ym = yy + h / 2, j = (R() - 0.5) * 0.04;
          if (xb - xa > 0.15 && !(skip && skip(xa, xb, yy + h))) { if (alongZ) B(bx, pk(), fixed + j, ym, (xa + xb) / 2, depth, h * 0.93, (xb - xa) * 0.95); else B(bx, pk(), (xa + xb) / 2, ym, fixed + j, (xb - xa) * 0.95, h * 0.93, depth); }
          x += w; }
        yy += h; r++; }
    }
    B(bx, 0x1e1c24, 0, y + wh / 2 - 1.1, z - 0.55, 40, wh + 2.2, 0.4);                                       // fondo oscuro (juntas)
    course(X0, X1, y - 2.4, y + 3.8, z - 0.25, 0.5); course(X0, X1, y + 3.8, y + wh, z - 0.25, 0.5, 1.7);   // pared del fondo
    course(z, ZS, y - 2.4, y + 3.8, X0 - 0.25, 0.5, 1, true); course(z, ZS, y + 3.8, y + wh, X0 - 0.25, 0.5, 1.7, true);   // pared izquierda (hacia +x)
    course(z, ZF, y - 2.4, y + 3.8, X1 + 0.25, 0.5, 1, true); course(z, ZF, y + 3.8, y + wh, X1 + 0.25, 0.5, 1.7, true);   // pared derecha
    course(-9, X0, y - 2.4, y + 3.8, ZS - 0.25, 0.5); course(-9, X0, y + 3.8, y + wh, ZS - 0.25, 0.5, 1.7);   // frente del bloque izquierdo (sobre la escalera)
    course(X0, X1, y - 2.4, y, ZF - 0.2, 0.4);                                                               // frente del rellano
    B(bx, 0x3a3640, 0, y - 0.5, z + TD / 2, X1 - X0, 1.0, TD - 0.1);                                         // masa bajo el suelo
    B(bx, 0x34303a, -9, y - TH - 0.5, (ZS + ZF) / 2 + 0.3, 14, 1.0, ZF - ZS);
    for (i = 0; i < 5; i++) for (k = 0; k < 7; k++) B(bx, pk(), X0 + 0.5 + i * 0.97, y - 0.06, z + 0.5 + k * 1.0, 0.94, 0.12, 0.94);   // losas
    for (i = 0; i < 6; i++) for (k = 0; k < 4; k++) B(bx, pk(), -2.4 - NS * SW - 0.6 - i * 1.15, y - TH - 0.06, ZS + 0.6 + k * 1.0, 1.1, 0.12, 0.94);   // suelo de abajo
    B(bx, 0x7a7480, 0, y + 0.58, z + 0.07, X1 - X0, 0.1, 0.16); B(bx, 0x7a7480, 0, y + 3.85, z + 0.1, X1 - X0, 0.16, 0.22); B(bx, 0x7a7480, 0, y + wh - 0.5, z + 0.1, X1 - X0, 0.2, 0.26);   // molduras
    B(bx, 0x7a7480, X0 + 0.07, y + 0.58, z + 1.7, 0.16, 0.1, ZS - z); B(bx, 0x7a7480, X1 - 0.07, y + 0.58, z + TD / 2, 0.16, 0.1, TD);
    for (i = 0; i < NS; i++) {                                                                               // escalera: sube de izquierda (abajo) a derecha (rellano)
      var top = y - TH + (i + 1) * (TH / NS), x1 = X0 - (NS - 1 - i) * SW, h = top - (y - 2.4);
      B(bx, i % 2 ? 0x77737f : 0x6c6875, x1 - SW / 2, y - 2.4 + h / 2, z + 4.4, SW + 0.02, h, 2.0); B(bx, 0x8a8590, x1 - SW / 2 + 0.03, top + 0.01, z + 4.4, SW + 0.06, 0.05, 2.04);
      if (i % 2 === 0) B(bx, 0x3a2a1e, x1 - SW / 2, top + 0.4, z + 5.32, 0.09, 0.8, 0.09);
    }
    B(bx, 0x3a2a1e, X0 - NS * SW / 2, y - TH / 2 + 0.78, z + 5.32, NS * SW * 1.02, 0.08, 0.08, 0, 0, Math.atan2(TH, NS * SW)); B(bx, 0x4a3524, X0, y + 0.45, z + 5.32, 0.16, 0.9, 0.16); B(ic, 0x8a7a50, X0, y + 0.98, z + 5.32, 0.1, 0.1, 0.1);
    for (i = 0; i < 5; i++) B(bx, 0x3a2a1e, X0 + (ZF - z - 5.4) * 0 + 0, y + 0.4, z + 5.6 + i * 0.35, 0.09, 0.8, 0.09); B(bx, 0x3a2a1e, X0, y + 0.82, (z + 5.4 + ZF) / 2, 0.08, 0.08, ZF - z - 5.4);   // barandilla del borde izquierdo
    for (i = 0; i < 4; i++) B(bx, 0x2e2018, X0 + 0.0, y + wh - 0.25, z + 0.5 + i * 2.0, 0.4, 0.4, 0.4); [1, 3, 5].forEach(function (zz) { B(bx, 0x2e2018, 0, y + wh - 0.25, z + zz, X1 - X0, 0.4, 0.36); });   // vigas
    [-1.6, 1.6].forEach(function (x) {                                                                       // estandartes largos del piso alto
      B(bx, 0x3a2a1e, x, y + 7.2, z + 0.14, 1.0, 0.07, 0.07); B(bx, 0x7a1f2e, x, y + 6.0, z + 0.1, 0.8, 2.4, 0.04); B(bx, 0xc9a24a, x, y + 7.15, z + 0.13, 0.8, 0.07, 0.03); B(bx, 0xc9a24a, x, y + 4.9, z + 0.13, 0.8, 0.05, 0.03);
      B(ic, 0xc9a24a, x, y + 6.1, z + 0.15, 0.2, 0.24, 0.05); B(bx, 0x7a1f2e, x - 0.27, y + 4.7, z + 0.1, 0.26, 0.3, 0.04, 0, 0, 0.78); B(bx, 0x7a1f2e, x + 0.27, y + 4.7, z + 0.1, 0.26, 0.3, 0.04, 0, 0, 0.78);
    });
    B(bx, 0x10141e, 0, y + 5.6, z + 0.03, 0.9, 2.2, 0.2); B(bx, 0x3a4a7a, 0, y + 5.6, z + 0.1, 0.7, 2.0, 0.02); B(bx, 0x10141e, 0, y + 7.0, z + 0.03, 0.9, 0.5, 0.2, 0, 0, 0.78); B(bx, 0x6a6674, 0, y + 5.6, z + 0.12, 0.05, 2.0, 0.03); B(bx, 0x6a6674, 0, y + 5.6, z + 0.12, 0.7, 0.05, 0.03);   // ventanal
    [-1, 1].forEach(function (d) { var xx = d * (X1 - 0.12); B(bx, 0x10141e, xx, y + 5.6, z + 1.7, 0.2, 2.2, 0.9); B(bx, 0x3a4a7a, xx - d * 0.07, y + 5.6, z + 1.7, 0.02, 2.0, 0.7); });   // ventanas laterales
    B(cy, 0x5a3a24, 1.9, y + 0.35, z + 4.9, 0.34, 0.7, 0.34); B(cy, 0x2a2630, 1.9, y + 0.2, z + 4.9, 0.37, 0.07, 0.37); B(cy, 0x2a2630, 1.9, y + 0.52, z + 4.9, 0.36, 0.07, 0.36);   // barril y cajas
    B(bx, 0x6a4a2e, 1.5, y + 0.28, z + 5.7, 0.55, 0.5, 0.55, 0, 0.3, 0); B(bx, 0x7a5a38, 1.55, y + 0.72, z + 5.7, 0.36, 0.34, 0.36, 0, 0.7, 0);
    s.add(hard.mesh(true));
  }

  LM.towerStand = function (f) { return new THREE.Vector3(0.2, (f - 1) * TH + 0.14, zw(f) + 4.4); };
  LM.towerArrive = function (f) { var V = THREE.Vector3, y = (f - 1) * TH + 0.14, z = zw(f) + 4.4; return [new V(-2.4 - NS * SW - 0.5, y - TH, z), new V(-2.2, y, z), LM.towerStand(f)]; };
  LM.towerAim = function (f) { return { x: -0.5, y: (f - 1) * TH + 3.2, z: zw(f) + 0.0 }; };
  // Casilla donde se para el grupo frente a la puerta de un nodo (las laterales miran al centro de la sala).
  LM.towerFront = function (n) { var q = LM.pos(n), d = n.col === 0 ? 0.95 : n.col === 2 ? -0.95 : 0; return new THREE.Vector3(q.x + d, q.y + 0.14, q.z + (n.col === 1 ? 0.95 : 0)); };
})();
// FIN DE ARCHIVO
