// Nivel 5 del mapa de la run: la torre (solo vista). Un decorado por rellano (`userData.fg[f]`; scene_map3d muestra solo el actual): muro de sillares,
// suelo de losas, escalera de piedra que sube desde la izquierda de la pantalla, columna, vigas, estandartes y antorchas con luz. Las puertas están en lpmap_door.js.
window.TT = window.TT || {};
(function () {
  var D = TT.LPDetail, K = TT.LPHub.kit, box = K.box, cone = K.cone, LM = TT.LPMap, TZ = 3.4, TH = 1.8, XL = -4.3, XR = 4.6, NS = 9, SW = 0.62;
  function zw(f) { return -(f - 1) * TZ; }
  function glow(m, c, e) { m.material = K.mat(c, e); m.castShadow = false; return m; }
  var ST = [0x5a5560, 0x625d6a, 0x4e4a56, 0x6a6574, 0x56525f];

  LM.tower = function (scene, F) {
    var g = new THREE.Group(), fg = {}, fl = [], lights = [], f;
    g.userData.fg = fg; g.userData.deco = new THREE.Group(); g.userData.deco.userData.flames = fl; g.userData.deco.userData.lights = lights; scene.add(g);
    for (f = 1; f <= F; f++) { var s = new THREE.Group(); fg[f] = s; g.add(s); room(s, f, F, fl, lights); }
    return g;
  };

  function room(s, f, F, fl, lights) {
    var y = (f - 1) * TH, z = zw(f), wh = f === F ? 4.4 : 3.4, i, k;
    [-6.6, -4.2, 4.2].forEach(function (x, n) {                                                            // antorchas: soporte, llama y luz
      var ty = y + 2.0; box(s, 0.1, 0.5, 0.1, 0x4a3524, x, ty, z + 0.14); box(s, 0.24, 0.08, 0.24, 0x23222a, x, ty + 0.27, z + 0.14); box(s, 0.05, 0.16, 0.18, 0x23222a, x, ty - 0.2, z + 0.06);
      fl.push(glow(cone(s, 0.13, 0.36, 6, 0xff8a28, x, ty + 0.48, z + 0.14), 0xff8a28, 0xff6a10), glow(cone(s, 0.07, 0.22, 5, 0xffd860, x, ty + 0.42, z + 0.14), 0xffd860, 0xffc030));
      if (THREE.PointLight) { var l = new THREE.PointLight(0xffa860, 0.9, 9, 1.6); l.position.set(x, ty + 0.5, z + 0.9); l.userData.i0 = 0.9; s.add(l); lights.push(l); }
    });
    if (!(THREE.BufferGeometry && THREE.Matrix4) || THREE.noMerge || !D || !D.Bake) return;                 // pruebas con THREE falso
    var T = THREE, R = D.rng(f * 31 + 7), col = D.col, geo = D.geo, hard = new D.Bake();
    var bx = geo('b', function () { return new T.BoxGeometry(1, 1, 1); }), cy = geo('y8', function () { return new T.CylinderGeometry(1, 1, 1, 8); }), ic = geo('i', function () { return new T.IcosahedronGeometry(1, 0); });
    function B(gm, c, x, yy, zz, w, h, d, rx, ry, rz) { hard.add(gm, col(c, 0.88 + R() * 0.24), x, yy, zz, w, h, d, rx || 0, ry || 0, rz || 0); }
    function pk() { return ST[Math.floor(R() * ST.length)]; }
    function course(x0, x1, y0, y1, zf, depth, skip) {                                                      // hiladas de sillares desplazadas, con juntas
      var yy = y0, x, h, w, r = 0;
      while (yy < y1 - 0.05) { h = Math.min(0.36 + R() * 0.12, y1 - yy); x = x0 - (r % 2) * 0.45;
        while (x < x1) { w = 0.55 + R() * 0.55; var xa = Math.max(x, x0), xb = Math.min(x + w, x1), ym = yy + h / 2;
          if (xb - xa > 0.15 && !(skip && skip(xa, xb, yy + h))) B(bx, pk(), (xa + xb) / 2, ym, zf + (R() - 0.5) * 0.04, (xb - xa) * 0.95, h * 0.93, depth);
          x += w; }
        yy += h; r++; }
    }
    B(bx, 0x1e1c24, -3.5, y + wh / 2 - 1.1, z - 0.55, 16, wh + 2.2, 0.4);                                    // fondo oscuro (juntas)
    course(-11.5, XR, y - 2.2, y + wh, z - 0.25, 0.5, function (a, b, top) { return a >= XL && top <= y + 0.02; });   // muro trasero con puertas y escalera
    course(XL, XR, y - 2.4, y, z + TZ - 0.2, 0.4);                                                           // frente del rellano
    B(bx, 0x3a3640, (XL + XR) / 2, y - 0.5, z + TZ / 2, XR - XL, 1.0, TZ - 0.1);                             // masa bajo el suelo
    for (i = 0; XL + i * 1.1 < XR - 0.1; i++) for (k = 0; k < 3; k++) B(bx, pk(), XL + 0.55 + i * 1.1, y - 0.06, z + 0.55 + k * 1.1, 1.05, 0.12, 1.05);   // losas
    B(bx, 0x6a2a34, -0.4, y + 0.02, z + 1.9, 2.4, 0.03, 3.0); B(bx, 0xc9a24a, -1.65, y + 0.04, z + 1.9, 0.08, 0.02, 3.0); B(bx, 0xc9a24a, 0.85, y + 0.04, z + 1.9, 0.08, 0.02, 3.0);   // alfombra con ribete
    B(bx, 0x3d3a44, (XR + 0.4), y + wh / 2 - 1.1, z + TZ / 2 - 0.3, 0.8, wh + 2.2, TZ + 0.4);                // muro derecho
    B(bx, 0x7a7480, -3.5, y + 0.58, z + 0.07, 16, 0.1, 0.16); B(bx, 0x7a7480, -3.5, y + wh - 0.42, z + 0.07, 16, 0.14, 0.2);   // molduras
    for (i = 0; i < NS; i++) {                                                                               // escalera: sube de izquierda (abajo) a derecha (rellano)
      var top = y - TH + (i + 1) * (TH / NS), x1 = XL - (NS - 1 - i) * SW, h = top - (y - 2.4);
      B(bx, i % 2 ? 0x77737f : 0x6c6875, x1 - SW / 2, y - 2.4 + h / 2, z + 1.8, SW + 0.02, h, 2.2); B(bx, 0x8a8590, x1 - SW / 2 + 0.03, top + 0.01, z + 1.8, SW + 0.06, 0.05, 2.28);
      if (i % 2 === 0) { B(bx, 0x3a2a1e, x1 - SW / 2, top + 0.4, z + 2.82, 0.09, 0.8, 0.09); }
    }
    B(bx, 0x3a2a1e, XL - NS * SW / 2, y - TH / 2 + 0.78, z + 2.82, NS * SW * 1.02, 0.08, 0.08, 0, 0, Math.atan2(TH, NS * SW)); B(bx, 0x4a3524, XL, y + 0.45, z + 2.82, 0.16, 0.9, 0.16); B(ic, 0x8a7a50, XL, y + 0.98, z + 2.82, 0.1, 0.1, 0.1);   // barandilla y poste
    B(cy, 0x3d3a44, XR - 0.35, y + 0.15, z + TZ - 0.6, 0.38, 0.3, 0.38); B(cy, 0x6a6674, XR - 0.35, y + wh / 2, z + TZ - 0.6, 0.26, wh - 0.5, 0.26); B(bx, 0x3d3a44, XR - 0.35, y + wh - 0.2, z + TZ - 0.6, 0.7, 0.3, 0.7); B(cy, 0x4a4650, XR - 0.35, y + 1.2, z + TZ - 0.6, 0.31, 0.12, 0.31);   // columna
    for (i = 0; i < 5; i++) B(bx, 0x2e2018, -9 + i * 3.3, y + wh - 0.2, z + TZ / 2 + 0.4, 0.3, 0.34, TZ + 1.2);   // vigas
    B(bx, 0x2e2018, -3.5, y + wh - 0.5, z + TZ + 0.1, 16, 0.26, 0.3);
    [-7.2, -9.4].forEach(function (x) {                                                                      // estandartes
      B(bx, 0x3a2a1e, x, y + 2.95, z + 0.12, 1.0, 0.07, 0.07); B(bx, 0x7a1f2e, x, y + 2.05, z + 0.1, 0.8, 1.7, 0.04); B(bx, 0xc9a24a, x, y + 2.9, z + 0.13, 0.8, 0.07, 0.03); B(bx, 0xc9a24a, x, y + 1.45, z + 0.13, 0.8, 0.05, 0.03);
      B(ic, 0xc9a24a, x, y + 2.15, z + 0.15, 0.17, 0.2, 0.05); B(bx, 0x7a1f2e, x - 0.27, y + 1.15, z + 0.1, 0.26, 0.3, 0.04, 0, 0, 0.78); B(bx, 0x7a1f2e, x + 0.27, y + 1.15, z + 0.1, 0.26, 0.3, 0.04, 0, 0, 0.78);
    });
    B(bx, 0x10141e, -8.3, y + 2.0, z + 0.03, 0.34, 1.1, 0.2); B(bx, 0x3a4a7a, -8.3, y + 2.0, z + 0.1, 0.16, 0.95, 0.02);   // aspillera
    B(cy, 0x5a3a24, 3.75, y + 0.35, z + 2.55, 0.34, 0.7, 0.34); B(cy, 0x2a2630, 3.75, y + 0.2, z + 2.55, 0.37, 0.07, 0.37); B(cy, 0x2a2630, 3.75, y + 0.52, z + 2.55, 0.36, 0.07, 0.36);   // barril y cajas
    B(bx, 0x6a4a2e, 3.0, y + 0.28, z + 2.95, 0.55, 0.5, 0.55, 0, 0.3, 0); B(bx, 0x7a5a38, 3.05, y + 0.72, z + 2.95, 0.36, 0.34, 0.36, 0, 0.7, 0);
    s.add(hard.mesh(true));
  }

  LM.towerStand = function (f) { return new THREE.Vector3(-1.2, (f - 1) * TH + 0.14, zw(f) + 1.8); };
  LM.towerArrive = function (f) { var V = THREE.Vector3, y = (f - 1) * TH + 0.14, z = zw(f) + 1.8; return [new V(XL - NS * SW - 0.5, y - TH, z), new V(XL + 0.2, y, z), LM.towerStand(f)]; };
  LM.towerAim = function (f) { return { x: -0.9, y: (f - 1) * TH + (f === 7 ? 2.1 : 1.45), z: zw(f) + 1.0 }; };
})();
// FIN DE ARCHIVO
