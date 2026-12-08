// Modelos low poly de personajes: un rig de piezas con pivotes (piernas, cuerpo, cabeza, brazos) y accesorios por tipo. Solo vista.
window.TT = window.TT || {};
// Interruptor del estilo low poly: ?lp=0 lo apaga (vuelve al pixel art) y ?lp=1 lo enciende; se recuerda en localStorage.
(function () { var m = /[?&]lp=([01])/.exec(location.search), v = null; try { if (m) localStorage.setItem('tt_lp', m[1]); v = localStorage.getItem('tt_lp'); } catch (e) { v = m ? m[1] : null; } TT.LP = v !== '0'; if (TT.LP && window.document && document.documentElement) document.documentElement.classList.add('lp'); })();
(function () {
  var SKIN = 0xe0b48a;
  // Tipos: colores de armadura/pantalón/adorno y escala. h = altura de vuelo (hechicero flota).
  var K = {
    warrior:  { armor: 0x4a6fcf, pants: 0x35384a, trim: 0xe8bd5a, scale: 1.12 },
    archer:   { armor: 0x4f9a5a, pants: 0x4a3a28, trim: 0xb8e08a, scale: 1.08 },
    mage:     { armor: 0x8a5ad0, pants: 0x3a2a5a, trim: 0xf0d27a, scale: 1.08 },
    cleric:   { armor: 0xe8e0c8, pants: 0x8a7a5a, trim: 0xe8bd5a, scale: 1.1 },
    soldier:  { armor: 0xb5473f, pants: 0x4a3a30, trim: 0xc9c9d6, scale: 1.12 },
    crossbow: { armor: 0x6b7a3a, pants: 0x4a3a28, trim: 0xb89a5a, scale: 1.08 },
    sorcerer: { armor: 0x3a2a55, pants: 0x241a38, trim: 0xd9453a, scale: 1.1, h: 0.12 },
    captain:  { armor: 0x7a2330, pants: 0x2f2a30, trim: 0xe8bd5a, scale: 1.38 },
    traveler: { armor: 0x8a6a48, pants: 0x4a3a28, trim: 0xc9a46a, scale: 1.1 },
    herrero:  { armor: 0x7a5a3a, pants: 0x3a3028, trim: 0x9a9aa8, scale: 1.22 },
    posadera: { armor: 0xb0503f, pants: 0x5a3a2a, trim: 0xf0e8d0, scale: 1.08 }
  };
  var cache = {};
  function mat(c, em) { return new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.92, metalness: 0, emissive: em || 0, emissiveIntensity: em ? 0.9 : 0 }); }
  function geo(k, f) { return cache[k] || (cache[k] = f()); }        // geometrías compartidas entre unidades
  var B = function (w, h, d) { return geo('b' + w + h + d, function () { return new THREE.BoxGeometry(w, h, d); }); };
  var Cy = function (a, b, h, s) { return geo('c' + a + b + h + s, function () { return new THREE.CylinderGeometry(a, b, h, s); }); };
  var Co = function (r, h, s) { return geo('o' + r + h + s, function () { return new THREE.ConeGeometry(r, h, s); }); };
  var Ic = function (r, d) { return geo('i' + r + d, function () { return new THREE.IcosahedronGeometry(r, d); }); };

  TT.LPChar = {
    types: K,
    has: function (t) { return !!(K[t] || (TT.LPModels && TT.LPModels[t])); },         // ¿hay modelo low poly de este tipo? (incluye los modelos del usuario)
    // Devuelve { g: Group, mats: [materiales propios], P: partes animables }.
    make: function (type, fight) {
      if (TT.LPFolk && TT.LPModels && TT.LPModels[type]) return TT.LPFolk.make(type, fight);   // modelos del usuario
      var c = K[type] || K.soldier, g = new THREE.Group(), mats = [], P = {};
      function M(col, em) { var m = mat(col, em); mats.push(m); return m; }
      function mesh(geom, m, x, y, z) { var o = new THREE.Mesh(geom, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = true; o.receiveShadow = true; return o; }
      var legL = new THREE.Group(), legR = new THREE.Group(); legL.position.set(-0.11, 0.34, 0); legR.position.set(0.11, 0.34, 0);
      [legL, legR].forEach(function (l) { l.add(mesh(B(0.15, 0.34, 0.16), M(c.pants), 0, -0.17, 0)); l.add(mesh(B(0.17, 0.08, 0.22), M(0x2a1e16), 0, -0.34, 0.03)); });
      var body = new THREE.Group(); body.position.y = 0.34; g.add(legL, legR, body);
      body.add(mesh(B(0.46, 0.4, 0.28), M(c.armor), 0, 0.22, 0)); body.add(mesh(B(0.48, 0.07, 0.3), M(c.trim), 0, 0.03, 0));
      var head = new THREE.Group(); head.position.y = 0.62; body.add(head);
      head.add(mesh(Ic(0.17, 1), M(SKIN)));
      var eye = mat(0x1a1210); head.add(mesh(B(0.04, 0.04, 0.02), eye, -0.065, 0.02, 0.16), mesh(B(0.04, 0.04, 0.02), eye, 0.065, 0.02, 0.16));
      var armL = new THREE.Group(), armR = new THREE.Group(); armL.position.set(-0.3, 0.38, 0); armR.position.set(0.3, 0.38, 0); body.add(armL, armR);
      [armL, armR].forEach(function (a) { a.add(mesh(B(0.12, 0.34, 0.12), M(c.armor), 0, -0.17, 0)); a.add(mesh(B(0.1, 0.1, 0.1), M(SKIN), 0, -0.36, 0)); });
      var hold = new THREE.Group(); hold.position.set(0, -0.36, 0.05); armR.add(hold); P.hold = hold;   // mano derecha
      var hl = new THREE.Group(); hl.position.set(0, -0.36, 0.05); armL.add(hl);                          // mano izquierda
      function disc(col, x, y, z, r) { var s = mesh(Cy(r, r, 0.05, 8), M(col), x, y, z); s.rotation.z = Math.PI / 2; return s; }
      if (type === 'warrior') {
        head.add(mesh(geo('hm', function () { return new THREE.SphereGeometry(0.2, 7, 5, 0, Math.PI * 2, 0, Math.PI * 0.55); }), M(0xc9c9d6), 0, 0.02, 0));
        head.add(mesh(B(0.05, 0.16, 0.3), M(0xd94a3a), 0, 0.2, -0.02)); armL.add(disc(c.trim, -0.09, -0.2, 0.06, 0.2));
        hold.add(mesh(B(0.05, 0.52, 0.02), M(0xdfe4ee), 0, 0.26, 0.1), mesh(B(0.2, 0.04, 0.05), M(c.trim), 0, 0.02, 0.1));
      } else if (type === 'archer') {
        head.add(mesh(Co(0.22, 0.3, 6), M(0x3a7a48), 0, 0.12, -0.03));
        var bow = mesh(geo('bw', function () { return new THREE.TorusGeometry(0.3, 0.022, 4, 10, Math.PI); }), M(0x8a5a2a), 0, 0, 0.1); bow.rotation.set(0, Math.PI / 2, Math.PI / 2); hl.add(bow);
        body.add(mesh(B(0.12, 0.4, 0.1), M(0x6b4a2a), 0.08, 0.26, -0.2));
      } else if (type === 'mage' || type === 'sorcerer') {
        var dark = type === 'sorcerer', hat = dark ? 0x2a1a40 : 0x6a3ab0;
        head.add(mesh(Co(0.2, dark ? 0.34 : 0.42, 6), M(hat), 0, dark ? 0.22 : 0.28, 0)); head.add(mesh(Cy(0.3, 0.3, 0.04, 8), M(hat), 0, 0.08, 0));
        body.add(mesh(Co(0.3, 0.36, 7), M(c.armor), 0, -0.02, 0));
        hold.add(mesh(Cy(0.025, 0.03, 0.9, 5), M(0x6b4a2a), 0, 0.2, 0.08), mesh(Ic(0.09, 0), M(dark ? 0xff5a4a : 0xffe27a, dark ? 0xff3322 : 0xffc040), 0, 0.68, 0.08));
        if (dark) head.add(mesh(B(0.04, 0.04, 0.02), M(0xff3322, 0xff3322), -0.065, 0.02, 0.17), mesh(B(0.04, 0.04, 0.02), M(0xff3322, 0xff3322), 0.065, 0.02, 0.17));
      } else if (type === 'cleric') {
        head.add(mesh(Co(0.19, 0.2, 6), M(c.trim), 0, 0.2, 0)); head.add(mesh(Cy(0.19, 0.2, 0.12, 7), M(c.armor), 0, 0.08, 0));
        body.add(mesh(Co(0.3, 0.36, 7), M(c.armor), 0, -0.02, 0));
        var halo = mesh(geo('ha', function () { return new THREE.TorusGeometry(0.2, 0.02, 4, 12); }), M(0xffe27a, 0xffd25e), 0, 0.42, -0.04); halo.rotation.x = Math.PI / 2; head.add(halo);
        hold.add(mesh(Cy(0.025, 0.03, 0.55, 5), M(0x6b4a2a), 0, 0.12, 0.08), mesh(Ic(0.1, 0), M(c.trim), 0, 0.44, 0.08)); armL.add(disc(c.trim, -0.09, -0.2, 0.06, 0.16));
      } else if (type === 'crossbow') {
        head.add(mesh(Cy(0.19, 0.2, 0.1, 7), M(0x4a3a28), 0, 0.12, 0));
        var xb = new THREE.Group(); xb.position.set(0, 0.2, 0.3); xb.add(mesh(B(0.07, 0.07, 0.5), M(0x6b4a2a), 0, 0, 0.1), mesh(B(0.5, 0.04, 0.05), M(0x2a1e16), 0, 0, 0.32)); body.add(xb); P.xbow = xb;
        P.armsFwd = true;
      } else if (type === 'traveler') {
        head.add(mesh(Cy(0.25, 0.25, 0.03, 8), M(0x8a6a48), 0, 0.1, 0)); head.add(mesh(Cy(0.15, 0.17, 0.12, 8), M(0x8a6a48), 0, 0.16, 0));
        body.add(mesh(B(0.22, 0.3, 0.12), M(0x6b4a2a), 0, 0.22, -0.2));
      } else if (type === 'herrero') {
        head.add(mesh(B(0.26, 0.14, 0.14), M(0x5a3a22), 0, -0.1, 0.1)); head.add(mesh(Cy(0.19, 0.2, 0.06, 7), M(0x6a4a30), 0, 0.12, 0));   // barba y cinta
        body.add(mesh(B(0.4, 0.36, 0.04), M(0x4a3626), 0, 0.14, 0.16));                                                                         // delantal
        hold.add(mesh(Cy(0.03, 0.03, 0.4, 5), M(0x6b4a2a), 0, 0.15, 0.1), mesh(B(0.2, 0.12, 0.12), M(0x8a8d99), 0, 0.38, 0.1));              // martillo
      } else if (type === 'posadera') {
        head.add(mesh(geo('kc', function () { return new THREE.SphereGeometry(0.19, 7, 5, 0, Math.PI * 2, 0, Math.PI * 0.5); }), M(0xf0e8d0), 0, 0.03, -0.01));   // pañuelo
        body.add(mesh(Co(0.3, 0.38, 7), M(c.armor), 0, -0.02, 0)); body.add(mesh(B(0.4, 0.3, 0.04), M(0xf0e8d0), 0, 0.12, 0.16));          // falda y delantal
        hold.add(mesh(Cy(0.07, 0.06, 0.12, 6), M(0xc9a46a), 0, 0.04, 0.12));                                                                 // jarra
      } else {
        head.add(mesh(Cy(0.19, 0.2, 0.2, 7), M(0x9a9aa8), 0, 0.06, 0)); head.add(mesh(Co(0.19, 0.12, 7), M(0x9a9aa8), 0, 0.2, 0));
        hold.add(mesh(Cy(0.02, 0.025, 1.1, 5), M(0x6b4a2a), 0, 0.3, 0.14), mesh(Co(0.06, 0.22, 5), M(0xdfe4ee), 0, 0.96, 0.14)); armL.add(disc(0xe8e0c8, -0.08, -0.2, 0.05, 0.18));
        if (type === 'captain') { head.add(mesh(Co(0.05, 0.26, 4), M(0xe8e0c8), -0.17, 0.2, 0), mesh(Co(0.05, 0.26, 4), M(0xe8e0c8), 0.17, 0.2, 0)); body.add(mesh(B(0.44, 0.62, 0.04), M(0xd9a02a), 0, 0.1, -0.18)); }
      }
      g.scale.setScalar(c.scale);
      P.legL = legL; P.legR = legR; P.body = body; P.head = head; P.armL = armL; P.armR = armR; P.h = c.h || 0;
      mats.forEach(function (m) { m.userData.em = m.emissive.getHex(); m.userData.ei = m.emissiveIntensity; });
      return { g: g, mats: mats, P: P, scale: c.scale };
    }
  };
})();
// FIN DE ARCHIVO
