// Adapta los modelos del usuario (TT.LPModels) al contrato de TT.LPChar: pivotes, armas para el combate y mallas fusionadas. Solo vista.
window.TT = window.TT || {};
(function () {
  var K = 0.72, S = 1.12, cache = {};                    // K*S: de las medidas originales (1.7 de alto) a la escala del juego
  function grp(p, x, y, z) { var g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; }
  function move(from, to, list) { list.forEach(function (o) { from.remove(o); to.add(o); }); }

  // Une las mallas hermanas de igual material (mucho menos trabajo para el móvil). Los pivotes no cambian.
  function merge(node, key) {
    node.children.slice().forEach(function (c, i) { if (!c.geometry) merge(c, key + '.' + i); });
    if (!THREE.BufferGeometry || THREE.noMerge) return;   // pruebas sin three.js
    var by = [];
    node.children.forEach(function (o) {
      if (!o.geometry || o.userData.keep) return;                          // keep: piezas que se animan por separado (cuerda del arco)
      var e = by.filter(function (b) { return b.m === o.material; })[0]; if (!e) by.push(e = { m: o.material, list: [] }); e.list.push(o);
    });
    by.forEach(function (b, n) {
      if (b.list.length < 2) return;
      var id = key + ':' + n, geo = cache[id];
      if (!geo) {
        var pos = [], nor = [];
        b.list.forEach(function (o) {
          o.updateMatrix();
          var g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.applyMatrix4(o.matrix);
          var p = g.getAttribute('position').array, q = g.getAttribute('normal').array;
          for (var i = 0; i < p.length; i++) { pos.push(p[i]); nor.push(q[i]); }
        });
        geo = cache[id] = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nor), 3));
      }
      var mesh = new THREE.Mesh(geo, b.m); mesh.castShadow = mesh.receiveShadow = !b.m.transparent;
      b.list.forEach(function (o) { node.remove(o); }); node.add(mesh);
    });
  }

  // Armas y equipo que solo se ven al combatir.
  function gear(type, src, P, left, mats) {
    function M(col, em) { var m = new THREE.MeshStandardMaterial({ color: col, flatShading: true, roughness: 0.92, metalness: 0, emissive: em || 0 }); mats.push(m); return m; }
    function add(p, g, m, x, y, z) { var o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; p.add(o); return o; }
    var r = src.rig, hold = P.hold;
    if (type === 'warrior' && r.sword) { /* el modelo trae su espada y escudo; los mueve TT.TomAnim */ }
    else if (type === 'warrior') {                       // modelo antiguo: escudo de la espalda al antebrazo; daga de la cadera a la mano
      var h = r.handR.position, sh = grp(P.elbowL, h.x * 0.6 - 0.09, h.y * 0.6, h.z * 0.6); sh.rotation.y = 2.6;
      move(r.upper, grp(sh, 0, -1.08, 0.175), r.upper.children.filter(function (o) { return o.geometry && o.position.z < -0.17; }));
      var dg = grp(hold, 0, 0, 0); dg.rotation.x = -2.43; dg.scale.setScalar(1.7);
      r.satchel.children[0].material = src.mats.rivet;      // desenvainada: hoja de acero
      move(r.satchel, grp(dg, 0, 0.005, 0), r.satchel.children.slice());
    } else if (type === 'archer' && r.arma) { /* John de batalla: el modelo trae su arco y carcaj; los mueve TT.JohnAnim */
    } else if (type === 'archer') {
      var wood = M(0x7a5230), bow = grp(left, 0, 0, 0.05);
      add(bow, new THREE.TorusGeometry(0.34, 0.022, 4, 10, Math.PI), wood, 0, 0, 0).rotation.set(0, Math.PI / 2, Math.PI / 2);
      add(bow, new THREE.BoxGeometry(0.008, 0.68, 0.008), M(0xe8dcc0), 0, 0, 0);
      add(r.upper, new THREE.CylinderGeometry(0.065, 0.05, 0.42, 6), M(0x5c4029), -0.08, 1.2, -0.2).rotation.z = 0.5;
      [-0.03, 0.01, 0.045].forEach(function (x, i) { add(r.upper, new THREE.BoxGeometry(0.02, 0.1, 0.035), M(0xb04a32), -0.19 + x, 1.43 + i * 0.012, -0.2).rotation.z = 0.5; });
    } else if (type === 'mage' && r.orbe) { /* Helen de batalla: el modelo trae su bastón con orbe; lo mueve TT.HelenAnim */
    } else if (type === 'cleric' && r.martha) { /* Martha de batalla: el modelo trae su bastón con orbe; lo mueve TT.MarthaAnim */
    } else if (type === 'mage' || type === 'cleric') {
      if (type === 'cleric') move(r.elbowL, new THREE.Group(), r.elbowL.children.filter(function (o) { return o.material && (o.material === src.mats.basket || o.material === src.mats.basketH); }));
      var gold = type === 'cleric';
      add(hold, new THREE.CylinderGeometry(0.018, 0.022, 1.1, 5), M(0x6b4a2a), 0, 0.15, 0.03);
      add(hold, new THREE.IcosahedronGeometry(0.075, 0), M(gold ? 0xffe9a0 : 0xff9a4a, gold ? 0xc9a030 : 0xc04a10), 0, 0.75, 0.03);
      if (gold) add(hold, new THREE.TorusGeometry(0.11, 0.016, 4, 12), M(0xe8bd5a), 0, 0.75, 0.03);
    }
  }

  TT.LPFolk = {
    make: function (type, fight) {
      var src = TT.LPModels[type](fight), r = src.rig, c = src.group.scale.x || 1, k = K * c, P = {};
      var mats = Object.keys(src.mats).map(function (n) { return src.mats[n]; });
      var root = new THREE.Group(), body = grp(root, 0, 0.34, 0), inner = grp(body, 0, -0.34, 0); inner.scale.setScalar(k); inner.add(r.upper);
      // El juego llama L al lado -X; en los modelos originales ese lado es R.
      [['L', 'R'], ['R', 'L']].forEach(function (q) {
        var g = q[0], s = q[1], H = r['leg' + s];
        H.position.set(H.position.x * k, 0.86 * k, 0); H.scale.setScalar(k); root.add(H);
        P['leg' + g] = H; P['knee' + g] = r['knee' + s]; P['ankle' + g] = r['ankle' + s]; P['arm' + g] = r['arm' + s]; P['elbow' + g] = r['elbow' + s];
      });
      function grip(side, elbow) { var h = r['hand' + side].position, d = 0.05 / (Math.hypot(h.x, h.y, h.z) || 1); return grp(elbow, h.x * (1 + d), h.y * (1 + d), h.z * (1 + d)); }
      P.hold = grip('L', P.elbowR); var left = grip('R', P.elbowL);
      P.body = body; P.head = r.head; P.head.scale.setScalar(1.15); P.h = 0;
      if (fight) gear(type, src, P, left, mats);
      root.scale.setScalar(S);
      mats.forEach(function (m) { m.userData.em = m.emissive.getHex(); m.userData.ei = m.userData.keepEi ? m.emissiveIntensity : 1; });
      merge(root, type + (fight ? '+' + (TT.LPGear ? TT.LPGear.cur : 1) : ''));
      return { g: root, mats: mats, P: P, raw: r, ks: k * S, scale: S, faceY: 1.29 * c, zoom: 0.65 };   // raw: pivotes originales (lados del usuario); ks: de unidades del modelo a las del juego   // faceY/zoom: encuadre del retrato
    }
  };
})();
// FIN DE ARCHIVO
