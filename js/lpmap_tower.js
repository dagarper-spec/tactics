// Nivel 5 del mapa de la run: la torre (solo vista). Un decorado por rellano (`userData.fg[f]`; scene_map3d muestra solo el actual): muro de sillares,
// suelo de losas, escalera de piedra que sube desde la izquierda de la pantalla, columna, vigas, estandartes y antorchas con luz. Las puertas están en lpmap_door.js.
window.TT = window.TT || {};
(function () {
  var D = TT.LPDetail, K = TT.LPHub.kit, box = K.box, cone = K.cone, LM = TT.LPMap, TZ = 3.4, TD = 8.6, TH = 1.8, XL = -4.3, XR = 4.6, NS = 9, SW = 0.62;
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

  function room(s, f, F, fl, lights) {
    var y = (f - 1) * TH, z = zw(f), last = f === F, wh = last ? 10 : 9.5, i, k;
    function torch(x, ty, tz, on) {
      box(s, 0.1, 0.5, 0.1, 0x4a3524, x, ty, tz); box(s, 0.24, 0.08, 0.24, 0x23222a, x, ty + 0.27, tz); box(s, 0.05, 0.16, 0.18, 0x23222a, x, ty - 0.2, tz - 0.08);
      fl.push(glow(cone(s, 0.13, 0.36, 6, 0xff8a28, x, ty + 0.48, tz), 0xff8a28, 0xff6a10), glow(cone(s, 0.07, 0.22, 5, 0xffd860, x, ty + 0.42, tz), 0xffd860, 0xffc030));
      if (on && THREE.PointLight) { var l = new THREE.PointLight(0xffa860, 1.0, 11, 1.5); l.position.set(x, ty + 0.5, tz + 1.0); l.userData.i0 = 1.0; s.add(l); lights.push(l); }
    }
    [-6.6, -4.3, 4.3].forEach(function (x, n) { torch(x, y + 2.0, z + 0.14, true); });
    var cz = z + 4.6, cyh = y + 6.6;                                                                         // lámpara de aro colgada del techo, con velas
    box(s, 0.05, wh - 6.9, 0.05, 0x23222a, 0, y + 6.9 + (wh - 6.9) / 2, cz); if (THREE.PointLight) { var cl = new THREE.PointLight(0xffb070, 1.1, 16, 1.3); cl.position.set(0, cyh - 0.3, cz); cl.userData.i0 = 1.1; s.add(cl); lights.push(cl); }
    for (i = 0; i < 6; i++) { var an = i * 1.0472, cx = Math.cos(an) * 1.0, czz = Math.sin(an) * 1.0; box(s, 0.5, 0.06, 0.1, 0x23222a, cx * 0.5, cyh, cz + czz * 0.5).rotation.y = -an; box(s, 0.05, 0.22, 0.05, 0xe8dcc0, cx, cyh + 0.14, cz + czz); fl.push(glow(cone(s, 0.05, 0.14, 5, 0xffc050, cx, cyh + 0.34, cz + czz), 0xffc050, 0xffa020)); }
    if (!(THREE.BufferGeometry && THREE.Matrix4) || THREE.noMerge || !D || !D.Bake) return;                 // pruebas con THREE falso
    var T = THREE, R = D.rng(f * 31 + 7), col = D.col, geo = D.geo, hard = new D.Bake();
    var bx = geo('b', function () { return new T.BoxGeometry(1, 1, 1); }), cy = geo('y8', function () { return new T.CylinderGeometry(1, 1, 1, 8); }), ic = geo('i', function () { return new T.IcosahedronGeometry(1, 0); });
    function B(gm, c, x, yy, zz, w, h, d, rx, ry, rz) { hard.add(gm, col(c, 0.88 + R() * 0.24), x, yy, zz, w, h, d, rx || 0, ry || 0, rz || 0); }
    function pk() { return ST[Math.floor(R() * ST.length)]; }
    function course(x0, x1, y0, y1, zf, depth, skip, sc) {                                                  // hiladas de sillares desplazadas, con juntas
      var yy = y0, x, h, w, r = 0; sc = sc || 1;
      while (yy < y1 - 0.05) { h = Math.min((0.36 + R() * 0.12) * sc, y1 - yy); x = x0 - (r % 2) * 0.45 * sc;
        while (x < x1) { w = (0.55 + R() * 0.55) * sc; var xa = Math.max(x, x0), xb = Math.min(x + w, x1), ym = yy + h / 2;
          if (xb - xa > 0.15 && !(skip && skip(xa, xb, yy + h))) B(bx, pk(), (xa + xb) / 2, ym, zf + (R() - 0.5) * 0.04, (xb - xa) * 0.95, h * 0.93, depth);
          x += w; }
        yy += h; r++; }
    }
    var XA = -16, ZF = z + TD;
    B(bx, 0x1e1c24, (XA + XR) / 2, y + wh / 2 - 1.1, z - 0.55, XR - XA, wh + 2.2, 0.4);                      // fondo oscuro (juntas)
    course(XA, XR, y - 2.4, y + 3.8, z - 0.25, 0.5, function (a, b, top) { return a >= XL && top <= y + 0.02; });   // muro trasero (planta baja)
    course(XA, XR, y + 3.8, y + wh, z - 0.25, 0.5, null, 1.7);                                               // piso alto: sillares grandes
    course(XL, XR, y - 2.4, y, ZF - 0.2, 0.4);                                                               // frente del rellano
    course(XA, XL - NS * SW, y - TH - 2.4, y - TH, ZF - 0.2, 0.4, null, 1.2);                                // frente del suelo de abajo (izquierda)
    B(bx, 0x3a3640, (XL + XR) / 2, y - 0.5, z + TD / 2, XR - XL, 1.0, TD - 0.1); B(bx, 0x34303a, (XA + XL - NS * SW) / 2, y - TH - 0.5, z + TD / 2, XL - NS * SW - XA, 1.0, TD - 0.1);
    for (i = 0; XL + i * 1.15 < XR - 0.1; i++) for (k = 0; k < 8; k++) B(bx, pk(), XL + 0.57 + i * 1.15, y - 0.06, z + 0.55 + k * 1.08, 1.1, 0.12, 1.04);   // losas
    for (i = 0; i < 4; i++) for (k = 0; k < 8; k++) B(bx, pk(), XL - NS * SW - 0.6 - i * 1.15, y - TH - 0.06, z + 0.55 + k * 1.08, 1.1, 0.12, 1.04);
    B(bx, 0x3d3a44, XR + 0.4, y + wh / 2 - 1.1, z + TD / 2 - 0.3, 0.8, wh + 2.2, TD + 0.4);                  // muro derecho
    B(bx, 0x7a7480, (XA + XR) / 2, y + 0.58, z + 0.07, XR - XA, 0.1, 0.16); B(bx, 0x7a7480, (XA + XR) / 2, y + 3.85, z + 0.1, XR - XA, 0.16, 0.22); B(bx, 0x7a7480, (XA + XR) / 2, y + wh - 0.5, z + 0.1, XR - XA, 0.2, 0.26);   // molduras
    for (i = 0; i < NS; i++) {                                                                               // gran escalera: sube de izquierda (abajo) a derecha (rellano)
      var top = y - TH + (i + 1) * (TH / NS), x1 = XL - (NS - 1 - i) * SW, h = top - (y - 2.4);
      B(bx, i % 2 ? 0x77737f : 0x6c6875, x1 - SW / 2, y - 2.4 + h / 2, z + TD / 2, SW + 0.02, h, TD - 0.1); B(bx, 0x8a8590, x1 - SW / 2 + 0.03, top + 0.01, z + TD / 2, SW + 0.06, 0.05, TD - 0.02);
      if (i % 2 === 0) B(bx, 0x3a2a1e, x1 - SW / 2, top + 0.4, ZF - 0.12, 0.09, 0.8, 0.09);
    }
    B(bx, 0x3a2a1e, XL - NS * SW / 2, y - TH / 2 + 0.78, ZF - 0.12, NS * SW * 1.02, 0.08, 0.08, 0, 0, Math.atan2(TH, NS * SW)); B(bx, 0x4a3524, XL, y + 0.45, ZF - 0.12, 0.16, 0.9, 0.16); B(ic, 0x8a7a50, XL, y + 0.98, ZF - 0.12, 0.1, 0.1, 0.1);
    for (i = 0; i < 10; i++) B(bx, 0x3a2a1e, XL + 0.7 + i * 0.9, y + 0.4, ZF - 0.12, 0.09, 0.8, 0.09); B(bx, 0x3a2a1e, (XL + XR) / 2, y + 0.82, ZF - 0.12, XR - XL, 0.08, 0.08);   // barandilla del borde
    B(cy, 0x3d3a44, XR - 0.5, y + 0.15, z + 2.4, 0.42, 0.3, 0.42); B(cy, 0x6a6674, XR - 0.5, y + wh / 2, z + 2.4, 0.3, wh, 0.3); B(bx, 0x3d3a44, XR - 0.5, y + wh - 0.2, z + 2.4, 0.8, 0.3, 0.8); B(cy, 0x4a4650, XR - 0.5, y + 1.2, z + 2.4, 0.35, 0.12, 0.35);   // columna
    for (i = 0; i < 4; i++) B(bx, 0x2e2018, -12 + i * 5.2, y + wh - 0.25, z + TD / 2, 0.36, 0.4, TD + 0.2);   // vigas del techo
    [-7.2, -9.4, -11.6].forEach(function (x) {                                                               // estandartes largos
      B(bx, 0x3a2a1e, x, y + 3.35, z + 0.14, 1.0, 0.07, 0.07); B(bx, 0x7a1f2e, x, y + 2.35, z + 0.1, 0.8, 2.0, 0.04); B(bx, 0xc9a24a, x, y + 3.3, z + 0.13, 0.8, 0.07, 0.03); B(bx, 0xc9a24a, x, y + 1.45, z + 0.13, 0.8, 0.05, 0.03);
      B(ic, 0xc9a24a, x, y + 2.4, z + 0.15, 0.17, 0.2, 0.05); B(bx, 0x7a1f2e, x - 0.27, y + 1.35, z + 0.1, 0.26, 0.3, 0.04, 0, 0, 0.78); B(bx, 0x7a1f2e, x + 0.27, y + 1.35, z + 0.1, 0.26, 0.3, 0.04, 0, 0, 0.78);
    });
    for (i = 0; i < 5; i++) { var wx = -9.6 + i * 3.4; B(bx, 0x10141e, wx, y + 6.0, z + 0.03, 0.7, 2.0, 0.2); B(bx, 0x3a4a7a, wx, y + 6.0, z + 0.1, 0.5, 1.8, 0.02); B(bx, 0x10141e, wx, y + 7.2, z + 0.03, 0.7, 0.4, 0.2, 0, 0, 0.78); B(bx, 0x6a6674, wx, y + 6.0, z + 0.12, 0.05, 1.8, 0.03); B(bx, 0x6a6674, wx, y + 6.0, z + 0.12, 0.5, 0.05, 0.03); }   // ventanales del piso alto
    B(cy, 0x5a3a24, 3.7, y + 0.35, z + 5.2, 0.34, 0.7, 0.34); B(cy, 0x2a2630, 3.7, y + 0.2, z + 5.2, 0.37, 0.07, 0.37); B(cy, 0x2a2630, 3.7, y + 0.52, z + 5.2, 0.36, 0.07, 0.36);   // barril y cajas
    B(bx, 0x6a4a2e, 2.9, y + 0.28, z + 5.7, 0.55, 0.5, 0.55, 0, 0.3, 0); B(bx, 0x7a5a38, 2.95, y + 0.72, z + 5.7, 0.36, 0.34, 0.36, 0, 0.7, 0);
    s.add(hard.mesh(true));
  }

  LM.towerStand = function (f) { return new THREE.Vector3(-0.6, (f - 1) * TH + 0.14, zw(f) + 4.6); };
  LM.towerArrive = function (f) { var V = THREE.Vector3, y = (f - 1) * TH + 0.14, z = zw(f) + 4.6; return [new V(XL - NS * SW - 0.5, y - TH, z), new V(XL + 0.2, y, z), LM.towerStand(f)]; };
  LM.towerAim = function (f) { return { x: -0.4, y: (f - 1) * TH + 3.2, z: zw(f) + 0.6 }; };
})();
// FIN DE ARCHIVO
