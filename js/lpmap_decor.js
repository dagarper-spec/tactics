// Decorado extra del mapa de la run: bosque denso de pinos, rocas con musgo, campamentos, torres en los puentes, torre del fondo, losas en los caminos y niebla. Solo vista.
window.TT = window.TT || {};
(function () {
  var K = TT.LPHub.kit, box = K.box, cyl = K.cyl, cone = K.cone, put = K.put, geo = K.geo, LM = TT.LPMap, Z = LM.Z, XS = LM.XS;
  function rnd(i) { var t = Math.sin(i * 78.233 + 1.7) * 43758.5453; return t - Math.floor(t); }
  function ico(g, r, col, x, y, z, sx, sy, sz, rot) { var o = put(g, geo('ic' + r, function () { return new THREE.IcosahedronGeometry(r, 0); }), col, x, y, z); o.scale.set(sx, sy, sz); o.rotation.set(rot, rot * 2.3, 0); return o; }
  function soft(o) { o.castShadow = false; return o; }

  // Pino grande en capas con troncos y tonos variados.
  function pine(g, x, z, s, seed) {
    var cs = [[0x2c6e46, 0x378553, 0x45a063, 0x57b873], [0x2f6b3a, 0x3f8247, 0x54a055, 0x6cb765]][seed & 1], p = new THREE.Group();
    cyl(p, 0.09, 0.14, 0.7, 5, 0x6b4a2a, 0, 0.35, 0);
    [[0.78, 0.9, 0.8], [0.62, 0.85, 1.28], [0.46, 0.8, 1.72], [0.3, 0.7, 2.12]].forEach(function (c, i) { var o = cone(p, c[0], c[1], 6, cs[i], 0, c[2], 0); o.rotation.y = i * 0.6 + seed; });
    p.position.set(x, 0, z); p.scale.setScalar(s); g.add(p);
  }
  function rock(g, x, z, s, seed) { var p = new THREE.Group(); ico(p, 0.5, 0x8a8d99, 0, 0.3, 0, 1.2, 0.85, 1, seed); ico(p, 0.3, 0x767986, 0.45, 0.16, 0.2, 1, 0.8, 1, seed + 1); ico(p, 0.38, 0x5f9a3c, -0.05, 0.5, 0.0, 1.05, 0.38, 0.9, seed); p.position.set(x, 0, z); p.scale.setScalar(s); p.rotation.y = seed; g.add(p); }
  function tent(g, x, z, ry, col) { var p = new THREE.Group(), t = cone(p, 0.95, 1.1, 4, col, 0, 0.55, 0); t.rotation.y = Math.PI / 4; t.scale.set(1.1, 1, 0.8); box(p, 0.3, 0.55, 0.05, 0x3a2a1c, 0, 0.28, 0.55); p.position.set(x, 0, z); p.rotation.y = ry; g.add(p); }
  function fire(g, x, z, fl) { [0, 1, 2, 3, 4].forEach(function (i) { ico(g, 0.07, 0x6a6d78, x + Math.cos(i * 1.26) * 0.25, 0.05, z + Math.sin(i * 1.26) * 0.25, 1, 0.8, 1, i); }); box(g, 0.34, 0.06, 0.06, 0x5a3a22, x, 0.1, z).rotation.y = 0.6; var f = cone(g, 0.13, 0.4, 5, 0xffb23d, x, 0.3, z); f.material = K.mat(0xffb23d, 0xff8a1f); f.castShadow = false; fl.push(f); }
  function wagon(g, x, z, ry) { var p = new THREE.Group(); box(p, 1.3, 0.1, 0.7, 0x8a5a2a, 0, 0.45, 0); box(p, 1.3, 0.28, 0.06, 0x6b4a2a, 0, 0.62, 0.32); box(p, 1.3, 0.28, 0.06, 0x6b4a2a, 0, 0.62, -0.32); [-0.45, 0.45].forEach(function (a) { [-1, 1].forEach(function (s) { var w = cyl(p, 0.28, 0.28, 0.06, 8, 0x5a3a22, a, 0.3, s * 0.4); w.rotation.x = Math.PI / 2; }); }); box(p, 0.8, 0.02, 0.06, 0x4a3220, 1.0, 0.3, 0); p.position.set(x, 0, z); p.rotation.y = ry; g.add(p); }
  function ruin(g, x, z, ry, seed) { var p = new THREE.Group(); for (var i = 0; i < 6; i++) { var h = 0.25 + rnd(seed + i) * 0.7, a = -0.7 + i * 0.28; box(p, 0.3, h, 0.28, i % 2 ? 0x8a8d99 : 0x9a9da8, Math.sin(a) * 1.1, h / 2, (1 - Math.cos(a)) * 1.1).rotation.y = a; } p.position.set(x, 0, z); p.rotation.y = ry; g.add(p); }
  function palisade(g, x, z, seed) { var p = new THREE.Group(); for (var i = 0; i < 9; i++) { var a = i / 9 * 5.2 - 0.3, h = 0.8 + rnd(seed + i) * 0.4, o = cone(p, 0.08, h, 4, 0x9a6a3a, Math.cos(a) * 1.1, h / 2, Math.sin(a) * 1.1); } tent(p, 0, 0, 0.4, 0xe0d2aa); p.position.set(x, 0, z); g.add(p); }
  function tower(g, x, z, r, h, roof) { cyl(g, r, r * 1.1, h, 8, 0x9a9da8, x, h / 2, z); cyl(g, r * 1.12, r * 1.12, 0.16, 8, 0x7d7d88, x, h, z); for (var i = 0; i < 8; i++) box(g, r * 0.4, 0.22, r * 0.3, 0x9a9da8, x + Math.cos(i * 0.785) * r * 1.0, h + 0.2, z + Math.sin(i * 0.785) * r * 1.0); if (roof) cone(g, r * 1.2, h * 0.35, 8, roof, x, h + h * 0.18, z); }

  LM.decor = function (scene, F) {
    var g = new THREE.Group(), fl = [], z0 = 5.6, z1 = LM.zEnd(F), L = z0 - z1, zr = -4.5 * Z, i, n;
    var camps = Math.floor((L - 8) / 5);                                         // campamentos alternados cada ~5 unidades
    for (i = 0; i < (LM.night() ? 0 : camps); i++) {
      var cz = z0 - 5.2 - i * 5, cs = i % 2 ? 1 : -1, cx = cs * 4.5; if (Math.abs(cz - zr) < 2.6) continue; n = i % 4;
      if (n === 0) { ruin(g, cx, cz, -cs, i * 5); }
      else if (n === 1) { wagon(g, cx, cz, cs * 0.5); box(g, 0.4, 0.4, 0.4, 0xa8783c, cx - cs * 1.1, 0.2, cz + 0.8); }
      else if (n === 2) { ruin(g, cx, cz, cs, i * 7); }
      else { palisade(g, cx, cz, i * 3); }
    }
    if (!LM.dry()) {
    [0].forEach(function (x) {                                                   // torres de guardia junto al puente
      [-1, 1].forEach(function (s) { box(g, 0.2, 1.9, 0.2, 0x6b4a2a, x + s * 0.95, 0.95, zr - 1.2); box(g, 0.3, 0.12, 0.3, 0x5a3a22, x + s * 0.95, 0.06, zr - 1.2); var d = box(g, 0.12, 0.7, 0.12, 0x6b4a2a, x + s * 0.7, 1.75, zr - 1.2); d.rotation.z = -s * 0.75; });   // arco de madera a la entrada del puente: postes y jabalcones
      box(g, 1.2, 0.16, 0.2, 0x7a5232, x, 2.02, zr - 1.2); box(g, 2.3, 0.1, 0.14, 0x5a3a22, x, 1.55, zr - 1.2); box(g, 0.05, 0.3, 0.05, 0x3a2a1a, x, 1.37, zr - 1.2);
    });
    box(g, 11.6, 0.04, 1.8, 0x5a9ac0, 0, 0.06, zr).castShadow = false;           // brillo de agua
    var flow = []; for (i = 0; i < 34; i++) { var len = 0.5 + rnd(i) * 1.2, fm = box(g, len, 0.03, 0.06 + rnd(i + 2) * 0.05, i % 3 ? 0x9fbfd4 : 0x7fa8c4, 0, 0.09, zr + (rnd(i + 4) - 0.5) * 1.7); fm.castShadow = false; flow.push({ m: fm, x0: rnd(i + 9) * 26, sp: 0.4 + rnd(i + 7) * 0.9 }); }   // corriente: franjas de espuma que avanzan (se animan en scene_map3d)
    }   // río: arco del puente, brillo y corriente (el camino 2 no tiene río)
    if (LM.level === 'road2') { var zt = z1 + 0.6; tower(g, 0, zt - 1.2, 1.3, 5.5, 0x7a4a3a); tower(g, -2.6, zt - 0.4, 0.8, 3.2, 0x7a4a3a); tower(g, 2.6, zt - 0.4, 0.8, 3.2, 0x7a4a3a); box(g, 5.6, 2.2, 0.5, 0x8a8d99, 0, 1.1, zt - 0.2); }   // castillo de fondo (solo camino 2; quitado en el bosque)
    if (LM.night()) {                                                  // cementerio: faroles de hierro con llama fría; caverna: cristales que brillan
      for (i = 0; i < 14; i++) { var lx = (i % 2 ? 1 : -1) * (3.9 + rnd(i) * 1.2), lz = z0 - 2 - i * (L - 5) / 13, pv = box(g, 0.05, 1.1, 0.05, 0x23262e, lx, 0.55, lz); box(g, 0.16, 0.05, 0.16, 0x23262e, lx, 1.12, lz); var cc = LM.level === 'cavern' ? (i % 2 ? 0x9a6bff : 0x4fd0ff) : 0x6affc8, lf = cone(g, 0.07, 0.2, 5, cc, lx, 1.25, lz); lf.material = new THREE.MeshBasicMaterial({ color: cc }); fl.push(lf); }
    }
    for (i = 0; i < (LM.night() ? 0 : 6); i++) { var m = new THREE.Mesh(new THREE.CircleGeometry(1.6 + rnd(i) * 0.8, 6), new THREE.MeshBasicMaterial({ color: LM.level === 'grave' ? 0x9fb8c8 : 0xdfe8f5, transparent: true, opacity: LM.level === 'grave' ? 0.16 : 0.1, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set((rnd(i + 2) - 0.5) * 8, 0.35 + i * 0.03, (LM.level === 'grave' ? z0 - rnd(i + 8) * L : zr + (rnd(i + 6) - 0.5) * 3)); g.add(m); }   // niebla
    scene.add(g); g.userData.flames = fl; g.userData.flow = flow || []; return g;
  };
  // Losas sueltas sobre un tramo de camino.
  // Caminito de piedras (muy sutil) entre estaciones: una sola malla instanciada; piedras planas pequeñas en doble fila, sin pisar los ensanches de los nodos.
  LM.stonePath = function (g, segs) {
    if (!THREE.InstancedMesh || !segs.length) return null;
    var list = [];
    segs.forEach(function (sg) {
      var a = sg[0], b = sg[1], sd = sg[2], dx = b.x - a.x, dz = b.z - a.z, ln = Math.sqrt(dx * dx + dz * dz) || 1, ux = dx / ln, uz = dz / ln, d, k = 0;
      for (d = 0.85; d < ln - 0.85; d += 0.36 + rnd(sd + k) * 0.18, k++) {
        var off = (k % 2 ? 1 : -1) * (0.07 + rnd(sd + k + 5) * 0.09);
        list.push({ x: a.x + ux * d - uz * off, z: a.z + uz * d + ux * off, r: 0.07 + rnd(sd + k + 11) * 0.07, ry: rnd(sd + k + 3) * 3.14, c: k % 3 ? 0xb4b0a2 : 0x9f9b8e });
      }
    });
    if (!list.length) return null;
    var mat = new THREE.MeshLambertMaterial({ flatShading: true }), m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), mat, list.length), dm = new THREE.Object3D(), col = new THREE.Color();
    list.forEach(function (o, i) { dm.position.set(o.x, 0.03, o.z); dm.rotation.set(0, o.ry, 0); dm.scale.set(o.r * 1.3, o.r * 0.32, o.r); dm.updateMatrix(); m.setMatrixAt(i, dm.matrix); m.setColorAt(i, col.set(o.c)); });
    m.frustumCulled = false; m.castShadow = false; m.receiveShadow = true; g.add(m); return m;
  };
  LM.slabs = function (g, a, b, seed) {
    for (var i = 0; i < 4; i++) { var t = (i + 0.5 + (rnd(seed + i) - 0.5) * 0.5) / 4, off = (rnd(seed + i + 9) - 0.5) * 0.32, dx = b.x - a.x, dz = b.z - a.z, ln = Math.sqrt(dx * dx + dz * dz) || 1;
      soft(ico(g, 0.16, 0xa7a49a, a.x + dx * t - dz / ln * off, 0.05, a.z + dz * t + dx / ln * off, 1, 0.22, 0.8, seed + i)); }
  };
})();
// FIN DE ARCHIVO
