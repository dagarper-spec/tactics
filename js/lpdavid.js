// David en low poly (diseño del usuario): civil (aldeano) o con la armadura de su padre. Mismo contrato que TT.LPChar.make. Solo vista.
window.TT = window.TT || {};
(function () {
  var K = 0.72, cache = {};                              // K: de las medidas originales (1.7 de alto) a la escala del juego
  function geo(k, f) { return cache[k] || (cache[k] = f()); }
  function B(w, h, d) { return geo('b' + [w, h, d], function () { return new THREE.BoxGeometry(w, h, d); }); }
  function Cy(a, b, h, s, o, t0, t1) { return geo('c' + [a, b, h, s, o, t0], function () { return new THREE.CylinderGeometry(a, b, h, s, 1, !!o, t0 || 0, t1 || Math.PI * 2); }); }
  function Co(r, h) { return geo('o' + [r, h], function () { return new THREE.ConeGeometry(r, h, 4); }); }
  function Ic(r) { return geo('i' + r, function () { return new THREE.IcosahedronGeometry(r, 0); }); }
  function Sp(r, t) { return geo('s' + [r, t], function () { return new THREE.SphereGeometry(r, 7, 5, 0, Math.PI * 2, 0, t || Math.PI); }); }
  function V(a) { return new THREE.Vector3(a[0], a[1], a[2]); }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function mul(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }

  function make(armored) {
    var mats = [], byName = {}, P = {};
    function M(col) {
      if (!byName[col]) { var m = new THREE.MeshStandardMaterial({ color: col, flatShading: true, roughness: 0.95, metalness: 0 }); m.userData.em = 0; m.userData.ei = 1; byName[col] = m; mats.push(m); }
      return byName[col];
    }
    var skin = M(0xe0ac84), hair = M(0x5a3a22), linen = M(0xe8dcc0), cuff = M(0xd2c29c), vest = M(0x6f7a47), pants = M(0x6a4e36), boot = M(0x3e2a1c), bootC = M(0x5a4130),
      belt = M(0x3a2616), gold = M(0xe8bd5a), bag = M(0x9a6b3c), flap = M(0x85592f), red = M(0xb23a2e), dark = M(0x1d1510), strap = M(0x4a3320), button = M(0x7a5a3a);
    var steel = armored ? M(0xc9c9d6) : null, blue = armored ? M(0x4a6fcf) : null;
    vest.side = THREE.DoubleSide;
    function grp(p, x, y, z) { var g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; }
    function add(p, g, m, x, y, z) { var o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; }
    function limb(p, a, b, r1, r2, m, seg) {              // tronco de a hasta b
      var va = V(a), d = V(b).sub(va), len = d.length(), o = add(p, Cy(r2, r1, +len.toFixed(3), seg || 6), m, 0, 0, 0);
      o.position.copy(va).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o;
    }

    var root = new THREE.Group(), body = grp(root, 0, 0.34, 0), upper = grp(body, 0, -0.34, 0);
    upper.scale.setScalar(K);

    // piernas: cadera → rodilla → tobillo
    [['L', -1], ['R', 1]].forEach(function (q) {
      var n = q[0], s = q[1], H = grp(root, s * 0.09 * K, 0.86 * K, 0); H.scale.setScalar(K);
      limb(H, [0, 0, 0], [0, -0.3, 0], 0.082, 0.072, pants);
      var N = grp(H, 0, -0.3, 0); limb(N, [0, 0, 0], [0, -0.32, 0], 0.072, 0.062, pants);
      var A = grp(N, 0, -0.32, 0); A.rotation.y = s * 0.22;
      limb(A, [0, -0.22, 0], [0, 0.01, 0], 0.072, 0.068, armored ? steel : boot); limb(A, [0, 0.01, 0], [0, 0.07, 0], 0.084, 0.08, armored ? gold : bootC);
      add(A, B(0.115, 0.07, 0.17), boot, 0, -0.205, 0.04); add(A, Ic(0.058), boot, 0, -0.2, 0.13).scale.set(1, 0.65, 1.1);
      if (armored) add(N, Ic(0.062), steel, 0, 0, 0.05);
      P['leg' + n] = H; P['knee' + n] = N; P['ankle' + n] = A;
    });

    // pelvis, camisa, chaleco abierto, cinturón
    function flat(o, z) { o.scale.z = z || 0.72; return o; }
    flat(add(upper, Cy(0.17, 0.175, 0.16, 8), pants, 0, 0.82, 0));
    flat(add(upper, Cy(0.2, 0.165, 0.52, 8), linen, 0, 1.13, 0));
    flat(add(upper, Cy(0.222, 0.18, 0.5, 10, true, 0.35, Math.PI * 2 - 0.7), vest, 0, 1.115, 0));
    flat(add(upper, Cy(0.185, 0.215, 0.07, 10, true, 0.35, Math.PI * 2 - 0.7), vest, 0, 1.395, 0));
    flat(add(upper, Cy(0.196, 0.19, 0.065, 10), belt, 0, 0.9, 0), 0.74);
    add(upper, B(0.055, 0.05, 0.02), gold, 0, 0.9, 0.152);
    if (armored) {                                         // peto, ribete, sobrevesta y hombreras
      flat(add(upper, Cy(0.232, 0.2, 0.38, 8), steel, 0, 1.19, 0), 0.8);
      flat(add(upper, Cy(0.205, 0.205, 0.035, 8), gold, 0, 0.99, 0), 0.8);
      add(upper, B(0.11, 0.2, 0.025), blue, 0, 1.2, 0.182); add(upper, Ic(0.035), gold, 0, 1.22, 0.2);
      add(upper, B(0.16, 0.26, 0.025), blue, 0, 0.74, 0.155); add(upper, B(0.2, 0.3, 0.025), blue, 0, 0.72, -0.15);
      [-1, 1].forEach(function (s) { add(upper, Ic(0.115), steel, s * 0.245, 1.38, 0).scale.set(1.05, 0.8, 1.05); add(upper, Ic(0.04), gold, s * 0.29, 1.45, 0); });
    } else {                                               // botones, bolsita, zurrón y correa
      [1.32, 1.26, 1.2].forEach(function (y) { add(upper, Cy(0.015, 0.015, 0.01, 6), button, 0, y, 0.128).rotation.x = Math.PI / 2; });
      [-1, 1].forEach(function (s) { add(upper, Ic(0.09), vest, s * 0.225, 1.37, 0).scale.set(1, 0.85, 1.1); });
      add(upper, B(0.09, 0.09, 0.05), bag, 0.16, 0.84, -0.1).rotation.y = -0.9;
      var sat = grp(upper, -0.225, 0.9, 0);
      add(sat, B(0.08, 0.2, 0.17), bag, 0, -0.16, 0); add(sat, B(0.09, 0.09, 0.18), flap, -0.002, -0.07, 0);
      add(sat, B(0.016, 0.04, 0.04), gold, -0.047, -0.11, 0.04); add(sat, B(0.02, 0.05, 0.04), belt, 0, -0.03, 0);
      var S = [0.16, 1.44, 0];
      [[S, [0.15, 1.37, 0.17]], [[0.15, 1.37, 0.17], [0, 1.12, 0.17]], [[0, 1.12, 0.17], [-0.235, 0.9, 0.08]],
        [S, [0.14, 1.37, -0.15]], [[0.14, 1.37, -0.15], [0, 1.12, -0.15]], [[0, 1.12, -0.15], [-0.235, 0.9, -0.08]]].forEach(function (c) { limb(upper, c[0], c[1], 0.017, 0.017, strap, 4); });
    }

    // cabeza (pivote en la base del cuello), un poco más grande para leerse en el tablero
    var head = grp(upper, 0, 1.43, 0), hd = grp(head, 0, -1.43 * 1.15, 0); hd.scale.setScalar(1.15);
    add(hd, Cy(0.05, 0.055, 0.1, 6), skin, 0, 1.43, 0);
    add(hd, Sp(0.125), skin, 0, 1.6, 0).scale.set(1, 1.1, 1.02);
    [-1, 1].forEach(function (s) { add(hd, Ic(0.03), skin, s * 0.125, 1.6, 0); });
    var cap = add(hd, Sp(0.137, Math.PI * 0.56), hair, 0, 1.625, -0.02); cap.rotation.x = -0.62; cap.scale.y = 1.08;
    for (var i = 0; i < 7; i++) { var a = -1.3 + i * 0.43; add(hd, Co(0.034, 0.085), hair, Math.sin(a) * 0.1, 1.7 + Math.cos(a) * 0.015, Math.cos(a) * 0.085).rotation.set(Math.cos(a) * 0.7, 0, -Math.sin(a) * 0.7); }
    add(hd, Co(0.04, 0.09), hair, 0.07, 1.71, 0.1).rotation.x = 1.9; add(hd, Co(0.035, 0.08), hair, -0.04, 1.72, 0.1).rotation.x = 1.7;
    [-1, 1].forEach(function (s) {
      add(hd, Ic(0.016), dark, s * 0.047, 1.628, 0.113).scale.set(1, 1.3, 0.8);
      add(hd, B(0.05, 0.012, 0.01), hair, s * 0.047, 1.653, 0.113).rotation.z = s * 0.2;
      add(hd, B(0.02, 0.01, 0.008), dark, s * 0.034, 1.572, 0.115).rotation.z = s * 0.6;
    });
    add(hd, Co(0.02, 0.05), skin, 0, 1.6, 0.127).rotation.x = Math.PI / 2;
    add(hd, B(0.05, 0.01, 0.008), dark, 0, 1.565, 0.116);

    // mano: palma, 4 dedos y pulgar, orientada según el antebrazo
    function hand(p, h, side) {
      var g = grp(p, h[0], h[1], h[2]), Y = V(h).normalize(), Z = new THREE.Vector3(0, 0, 1).addScaledVector(Y, -Y.z).normalize(), X = new THREE.Vector3().crossVectors(Y, Z);
      g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
      var hg = grp(g, 0, 0, 0); hg.rotation.y = side * Math.PI / 2;
      add(hg, B(0.07, 0.075, 0.032), skin, 0, 0.04, 0);
      [-0.0255, -0.0085, 0.0085, 0.0255].forEach(function (x, j) { var L = [0.05, 0.06, 0.056, 0.042][j], f = grp(hg, x, 0.0775, 0); f.rotation.x = 0.4 + j * 0.04; add(f, B(0.017, L, 0.02), skin, 0, L / 2, 0); });
      var th = grp(hg, -side * 0.04, 0.02, 0); th.rotation.set(0.3, 0, side * 0.5); add(th, B(0.022, 0.05, 0.022), skin, 0, 0.025, 0);
    }
    function arm(n, side, el, ha, ribbon) {
      var sh = [side * 0.235, 1.36, 0], A = grp(upper, sh[0], sh[1], sh[2]), e = sub(el, sh), h = sub(ha, el);
      limb(A, [0, 0, 0], e, 0.056, 0.052, linen);
      var E = grp(A, e[0], e[1], e[2]);
      limb(E, mul(e, -0.12), mul(h, 0.14), 0.064, 0.064, cuff); limb(E, mul(h, 0.1), h, 0.046, 0.038, skin);
      if (armored) limb(E, mul(h, 0.25), mul(h, 0.68), 0.062, 0.054, steel);
      hand(E, h, side);
      if (ribbon) { limb(E, mul(h, 0.72), mul(h, 0.86), 0.05, 0.05, red); var p = mul(h, 0.79); add(E, B(0.03, 0.06, 0.025), red, p[0] - 0.04, p[1] - 0.02, p[2]).rotation.z = 0.6; }
      P['arm' + n] = A; P['elbow' + n] = E;
      return { E: E, h: h };
    }
    var left = arm('L', -1, [-0.34, 1.1, 0.03], [-0.34, 0.86, 0.07], true);   // brazo con la cinta roja (escudo)
    var right = armored ? arm('R', 1, [0.34, 1.1, 0.03], [0.34, 0.86, 0.07]) : arm('R', 1, [0.38, 1.12, -0.05], [0.27, 0.95, 0.06]);   // civil: mano en la cadera

    var hold = grp(right.E, right.h[0], right.h[1] - 0.05, right.h[2] + 0.02); P.hold = hold;
    if (armored) {
      hold.rotation.x = 0.7;
      add(hold, Cy(0.016, 0.016, 0.14, 5), strap, 0, 0, 0); add(hold, Ic(0.028), gold, 0, -0.085, 0); add(hold, B(0.2, 0.035, 0.05), gold, 0, 0.08, 0);
      add(hold, B(0.055, 0.5, 0.018), steel, 0, 0.345, 0); add(hold, Co(0.039, 0.09), steel, 0, 0.64, 0).rotation.y = Math.PI / 4;
      var sd = grp(left.E, left.h[0] * 0.6 - 0.085, left.h[1] * 0.6, left.h[2] * 0.6);          // escudo en el antebrazo
      sd.rotation.y = 0.8;
      add(sd, Cy(0.2, 0.2, 0.035, 8), gold, 0, 0, 0).rotation.z = Math.PI / 2; add(sd, Cy(0.165, 0.165, 0.05, 8), blue, 0, 0, 0).rotation.z = Math.PI / 2; add(sd, Ic(0.05), gold, -0.03, 0, 0);
    }
    var s = 1.12; root.scale.setScalar(s);
    P.body = body; P.head = head; P.h = 0;
    return { g: root, mats: mats, P: P, scale: s, faceY: 1.29, zoom: 0.65 };          // faceY/zoom: encuadre del retrato
  }
  TT.LPDavid = { make: make };
})();
// FIN DE ARCHIVO
