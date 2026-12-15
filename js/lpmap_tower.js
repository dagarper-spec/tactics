// Nivel 5 del mapa de la run: la torre (solo vista). Un decorado por rellano (`userData.fg[f]`; scene_map3d muestra solo el actual): muro de sillares,
// suelo de losas, escalera de piedra que sube desde la izquierda de la pantalla, columna, vigas, estandartes y antorchas con luz. Las puertas están en lpmap_door.js.
window.TT = window.TT || {};
(function () {
  var D = TT.LPDetail, K = TT.LPHub.kit, box = K.box, cone = K.cone, LM = TT.LPMap, TZ = 3.4, DEP = 5.0, TH = 1.8, NS = 9;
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

  // Ventana ojival con marco de piedra, cristal azul luminoso y parteluz (decorado suelto, orientable).
  function win(s, x, y, z, ry, w, h) {
    var g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; s.add(g);
    box(g, w + 0.5, h + 0.5, 0.2, 0x2a2830, 0, 0, -0.06); var gl = box(g, w, h, 0.05, 0x6a8ac0, 0, 0, 0.06, 0x3a5a98); gl.castShadow = false;
    var tp = box(g, w * 0.72, w * 0.72, 0.05, 0x6a8ac0, 0, h / 2 + w * 0.12, 0.06, 0x3a5a98); tp.rotation.z = Math.PI / 4; tp.castShadow = false;
    box(g, 0.06, h + w * 0.7, 0.07, 0x2a2830, 0, w * 0.1, 0.1); box(g, w, 0.06, 0.07, 0x2a2830, 0, h * 0.12, 0.1); box(g, w, 0.06, 0.07, 0x2a2830, 0, -h * 0.28, 0.1);
    [-1, 1].forEach(function (d) { box(g, 0.16, h + 0.4, 0.26, 0x8a8590, d * (w / 2 + 0.2), 0, 0.02); var pt = box(g, w * 0.72, 0.16, 0.26, 0x8a8590, d * (w * 0.2), h / 2 + 0.16 + w * 0.22, 0.02); pt.rotation.z = -d * 0.9; });
    box(g, w + 0.6, 0.14, 0.4, 0x9a95a0, 0, -h / 2 - 0.2, 0.1);
  }

  // Sala en U abierta: pared del fondo (puerta central) y paredes laterales (puertas izquierda y derecha); la escalera cruza el frente de izquierda (abajo) a derecha (arriba).
  function room(s, f, F, fl, lights) {
    var y = (f - 1) * TH, z = zw(f), last = f === F, wh = last ? 10 : 9.5, i, k, X0 = -3.2, X1 = 3.2, ZF = z + DEP, ZB = ZF + 1.7, Y2 = y - TH, SWx = (X1 - X0) / NS;
    function torch(x, ty, tz) {
      box(s, 0.1, 0.5, 0.1, 0x4a3524, x, ty, tz); box(s, 0.24, 0.08, 0.24, 0x23222a, x, ty + 0.27, tz); box(s, 0.05, 0.16, 0.18, 0x23222a, x, ty - 0.2, tz - 0.08);
      fl.push(glow(cone(s, 0.13, 0.36, 6, 0xff8a28, x, ty + 0.48, tz), 0xff8a28, 0xff6a10), glow(cone(s, 0.07, 0.22, 5, 0xffd860, x, ty + 0.42, tz), 0xffd860, 0xffc030));
      if (THREE.PointLight) { var l = new THREE.PointLight(0xffa860, 0.55, 9, 1.6); l.position.set(x, ty + 0.5, tz + 1.4); l.userData.i0 = 0.55; s.add(l); lights.push(l); }
    }
    torch(-1.95, y + 2.2, z + 0.14); torch(1.95, y + 2.2, z + 0.14);
    var cz = z + 2.6, cyh = y + 6.4, R0 = 0.95, an, cx, czz;                                                 // lámpara de hierro: cadena, cubo, aro, radios, portavelas con velas y llama
    for (i = 0; i < 6; i++) { var lk = box(s, 0.07, 0.2, 0.025, 0x23222a, 0, cyh + 0.5 + i * 0.3, cz); lk.rotation.y = i % 2 ? 1.5708 : 0; }
    var top0 = cyh + 2.3; box(s, 0.05, y + wh - top0, 0.05, 0x23222a, 0, (top0 + y + wh) / 2, cz);
    var hub = cone(s, 0.2, 0.4, 8, 0x2a2830, 0, cyh + 0.15, cz); hub.rotation.x = Math.PI; cone(s, 0.12, 0.5, 6, 0x2a2830, 0, cyh - 0.3, cz); box(s, 0.34, 0.07, 0.34, 0x3a3640, 0, cyh + 0.38, cz);
    for (i = 0; i < 12; i++) { an = i * Math.PI / 6; box(s, 0.52, 0.07, 0.07, 0x2a2830, Math.cos(an) * R0, cyh, cz + Math.sin(an) * R0).rotation.y = -(an + Math.PI / 2); }
    for (i = 0; i < 6; i++) { an = i * Math.PI / 3; cx = Math.cos(an) * R0; czz = Math.sin(an) * R0;
      box(s, R0, 0.05, 0.05, 0x2a2830, cx / 2, cyh + 0.05, cz + czz / 2).rotation.y = -an; var up = box(s, 0.05, 0.3, 0.05, 0x2a2830, cx, cyh + 0.15, cz + czz); box(s, 0.16, 0.06, 0.16, 0x3a3640, cx, cyh + 0.3, cz + czz);
      box(s, 0.07, 0.28, 0.07, 0xe8dcc0, cx, cyh + 0.47, cz + czz); fl.push(glow(cone(s, 0.055, 0.15, 5, 0xffc050, cx, cyh + 0.69, cz + czz), 0xffc050, 0xffa020)); }
    if (THREE.PointLight) { var cl = new THREE.PointLight(0xffb070, 0.7, 16, 1.3); cl.position.set(0, cyh + 0.3, cz); cl.userData.i0 = 0.7; s.add(cl); lights.push(cl); }
    win(s, 0, y + 5.4, z + 0.08, 0, 0.9, 2.0); win(s, X0 + 0.08, y + 5.4, z + 1.7, Math.PI / 2, 0.9, 2.0); win(s, X1 - 0.08, y + 5.4, z + 1.7, -Math.PI / 2, 0.9, 2.0);   // ventanales
    if (!(THREE.BufferGeometry && THREE.Matrix4) || THREE.noMerge || !D || !D.Bake) return;                 // pruebas con THREE falso
    var T = THREE, R = D.rng(f * 31 + 7), col = D.col, geo = D.geo, hard = new D.Bake();
    var bx = geo('b', function () { return new T.BoxGeometry(1, 1, 1); }), cy = geo('y8', function () { return new T.CylinderGeometry(1, 1, 1, 8); }), ic = geo('i', function () { return new T.IcosahedronGeometry(1, 0); });
    function B(gm, c, x, yy, zz, w, h, d, rx, ry, rz) { hard.add(gm, col(c, 0.88 + R() * 0.24), x, yy, zz, w, h, d, rx || 0, ry || 0, rz || 0); }
    function pk() { return ST[Math.floor(R() * ST.length)]; }
    function course(a0, a1, y0, y1, fixed, depth, sc, alongZ) {                                             // hiladas de sillares desplazadas, con juntas (a lo largo de x, o de z)
      var yy = y0, x, h, w, r = 0; sc = sc || 1;
      while (yy < y1 - 0.05) { h = Math.min((0.36 + R() * 0.12) * sc, y1 - yy); x = a0 - (r % 2) * 0.45 * sc;
        while (x < a1) { w = (0.55 + R() * 0.55) * sc; var xa = Math.max(x, a0), xb = Math.min(x + w, a1), ym = yy + h / 2, j = (R() - 0.5) * 0.04;
          if (xb - xa > 0.15) { if (alongZ) B(bx, pk(), fixed + j, ym, (xa + xb) / 2, depth, h * 0.93, (xb - xa) * 0.95); else B(bx, pk(), (xa + xb) / 2, ym, fixed + j, (xb - xa) * 0.95, h * 0.93, depth); }
          x += w; }
        yy += h; r++; }
    }
    B(bx, 0x1e1c24, 0, y + wh / 2 - 1.1, z - 0.55, 40, wh + 2.2, 0.4); B(bx, 0x2a2830, X0 - 2.5, y + wh / 2 - 1.1, (z + ZF) / 2 - 0.3, 5, wh + 2.2, ZF - z); B(bx, 0x2a2830, X1 + 2.5, y + wh / 2 - 1.1, (z + ZB) / 2 - 0.3, 5, wh + 2.2, ZB - z);   // fondo y masas laterales
    course(X0, X1, y - 2.4, y + 3.8, z - 0.25, 0.5); course(X0, X1, y + 3.8, y + wh, z - 0.25, 0.5, 1.7);   // pared del fondo
    course(z, ZF, y - 2.4, y + 3.8, X0 - 0.25, 0.5, 1, true); course(z, ZF, y + 3.8, y + wh, X0 - 0.25, 0.5, 1.7, true);   // pared izquierda (cara hacia +x)
    course(z, ZB, y - 2.4, y + 3.8, X1 + 0.25, 0.5, 1, true); course(z, ZB, y + 3.8, y + wh, X1 + 0.25, 0.5, 1.7, true);   // pared derecha
    course(X0 - 5, X0, Y2 - 0.6, y + wh, ZF - 0.25, 0.5, 1.4);                                              // frente del bloque izquierdo
    course(X0, X1, y - 2.4, y, ZF - 0.2, 0.4);                                                               // frente del rellano (sobre la escalera)
    B(bx, 0x3a3640, 0, y - 0.5, (z + ZF) / 2, X1 - X0, 1.0, ZF - z - 0.1);                                   // masa bajo el suelo
    for (i = 0; i < 6; i++) for (k = 0; k < 5; k++) B(bx, pk(), X0 + 0.54 + i * 1.07, y - 0.06, z + 0.5 + k * 1.0, 1.03, 0.12, 0.96);   // losas
    for (i = 0; i < 6; i++) for (k = 0; k < 4; k++) B(bx, pk(), -8.5 + i * 3.1, Y2 - 0.06, ZF + 0.9 + k * 2.6, 3.0, 0.12, 2.5);   // suelo de abajo
    B(bx, 0x7a7480, 0, y + 0.58, z + 0.07, X1 - X0, 0.1, 0.16); B(bx, 0x7a7480, 0, y + 3.85, z + 0.1, X1 - X0, 0.16, 0.22); B(bx, 0x7a7480, 0, y + wh - 0.5, z + 0.1, X1 - X0, 0.2, 0.26);   // molduras
    B(bx, 0x7a7480, X0 + 0.07, y + 0.58, (z + ZF) / 2, 0.16, 0.1, ZF - z); B(bx, 0x7a7480, X1 - 0.07, y + 0.58, (z + ZB) / 2, 0.16, 0.1, ZB - z);
    for (i = 0; i < NS; i++) {                                                                               // escalera: cruza el frente, baja a la izquierda y sube a la derecha
      var top = Y2 + (i + 1) * (TH / NS), xc = X0 + (i + 0.5) * SWx, base = Y2 - 0.6;
      B(bx, i % 2 ? 0x77737f : 0x6c6875, xc, (base + top) / 2, ZF + 0.85, SWx + 0.02, top - base, 1.7); B(bx, 0x8a8590, xc, top + 0.01, ZF + 0.87, SWx + 0.06, 0.05, 1.76);
      if (i % 2 === 0) B(bx, 0x3a2a1e, xc, top + 0.4, ZB - 0.1, 0.09, 0.8, 0.09);
    }
    B(bx, 0x3a2a1e, 0, Y2 + TH / 2 + 0.78, ZB - 0.1, Math.hypot(X1 - X0, TH) * 1.0, 0.08, 0.08, 0, 0, Math.atan2(TH, X1 - X0)); B(bx, 0x4a3524, X0, Y2 + 0.5, ZB - 0.1, 0.16, 1.0, 0.16); B(ic, 0x8a7a50, X0, Y2 + 1.05, ZB - 0.1, 0.1, 0.1, 0.1); B(bx, 0x4a3524, X1 - 0.08, y + 0.5, ZB - 0.1, 0.16, 1.0, 0.16); B(ic, 0x8a7a50, X1 - 0.08, y + 1.05, ZB - 0.1, 0.1, 0.1, 0.1);
    for (i = 0; i < 4; i++) B(bx, 0x2e2018, 0, y + wh - 0.25, z + 0.8 + i * 1.4, X1 - X0, 0.4, 0.36);        // vigas
    [-2.3, 2.3].forEach(function (x) {                                                                       // estandartes del piso alto
      B(bx, 0x3a2a1e, x, y + 7.2, z + 0.14, 1.0, 0.07, 0.07); B(bx, 0x7a1f2e, x, y + 6.0, z + 0.1, 0.8, 2.4, 0.04); B(bx, 0xc9a24a, x, y + 7.15, z + 0.13, 0.8, 0.07, 0.03); B(bx, 0xc9a24a, x, y + 4.9, z + 0.13, 0.8, 0.05, 0.03);
      B(ic, 0xc9a24a, x, y + 6.1, z + 0.15, 0.2, 0.24, 0.05); B(bx, 0x7a1f2e, x - 0.27, y + 4.7, z + 0.1, 0.26, 0.3, 0.04, 0, 0, 0.78); B(bx, 0x7a1f2e, x + 0.27, y + 4.7, z + 0.1, 0.26, 0.3, 0.04, 0, 0, 0.78);
    });
    B(cy, 0x5a3a24, 2.7, y + 0.35, z + 3.9, 0.34, 0.7, 0.34); B(cy, 0x2a2630, 2.7, y + 0.2, z + 3.9, 0.37, 0.07, 0.37); B(cy, 0x2a2630, 2.7, y + 0.52, z + 3.9, 0.36, 0.07, 0.36);   // barril y cajas
    B(bx, 0x6a4a2e, 2.3, y + 0.28, z + 4.5, 0.55, 0.5, 0.55, 0, 0.3, 0); B(bx, 0x7a5a38, 2.35, y + 0.72, z + 4.5, 0.36, 0.34, 0.36, 0, 0.7, 0);
    s.add(hard.mesh(true));
  }

  LM.towerStand = function (f) { return new THREE.Vector3(0, (f - 1) * TH + 0.14, zw(f) + 3.6); };
  // Llegada: desde fuera de pantalla por la izquierda, sube la escalera de lado y entra en la sala.
  LM.towerArrive = function (f) { var V = THREE.Vector3, y = (f - 1) * TH + 0.14, zs = zw(f) + DEP + 0.85; return [new V(-6.4, y - TH, zs), new V(-3.0, y - TH, zs), new V(2.85, y, zs), new V(2.85, y, zw(f) + DEP - 0.7), LM.towerStand(f)]; };
  LM.towerAim = function (f) { return { x: -0.3, y: (f - 1) * TH + 2.5, z: zw(f) + 1.0 }; };
  // Casilla donde se para el grupo frente a la puerta de un nodo (las laterales miran al centro de la sala).
  LM.towerFront = function (n) { var q = LM.pos(n), d = n.col === 0 ? 0.95 : n.col === 2 ? -0.95 : 0; return new THREE.Vector3(q.x + d, q.y + 0.14, q.z + (n.col === 1 ? 0.95 : 0)); };
})();
// FIN DE ARCHIVO
