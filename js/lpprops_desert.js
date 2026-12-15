// Decorado del desierto (solo vista): cactus, roca de arenisca y columna rota de las ruinas. Se añaden a TT.LPProps.
window.TT = window.TT || {};
(function () {
  var cache = {}, G = {}, P = TT.LPProps;
  function mat(c) { return cache[c] || (cache[c] = new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.95, metalness: 0 })); }
  function geo(k, f) { return G[k] || (G[k] = f()); }
  function part(g, m, x, y, z) { var o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; }
  // Cactus: tronco y uno o dos brazos acodados.
  P.cactus = function (seed) {
    var g = new THREE.Group(), h = 0.9 + Math.abs(Math.sin(seed * 2.7)) * 0.5, m = mat(0x5a8a4a), m2 = mat(0x6f9e58), s = seed % 2 ? 1 : -1;
    g.add(part(geo('cc1', function () { return new THREE.CylinderGeometry(0.13, 0.16, 1, 6); }), m, 0, h / 2, 0)); g.children[0].scale.y = h;
    g.add(part(geo('cc2', function () { return new THREE.IcosahedronGeometry(0.14, 0); }), m2, 0, h, 0));
    [[s, 0.55], [-s, 0.38]].forEach(function (a, i) {
      var y = h * a[1]; g.add(part(geo('cc3', function () { return new THREE.CylinderGeometry(0.06, 0.07, 0.3, 5); }), m, a[0] * 0.2, y, 0)); g.children[g.children.length - 1].rotation.z = Math.PI / 2;
      var up = part(geo('cc4', function () { return new THREE.CylinderGeometry(0.06, 0.07, 1, 5); }), m2, a[0] * 0.33, y + 0.2 + i * 0.05, 0); up.scale.y = 0.4 + i * 0.1; g.add(up);
    });
    g.rotation.y = seed; return g;
  };
  // Roca de arenisca: bloque grande y uno pequeño, tonos ocres.
  P.sandrock = function (seed) {
    var g = new THREE.Group(), a = part(geo('sr1', function () { return new THREE.IcosahedronGeometry(0.42, 0); }), mat(0xb98c52), 0, 0.3, 0); a.scale.set(1.1, 0.95, 1); a.rotation.set(seed, seed * 2, 0);
    var b = part(geo('sr2', function () { return new THREE.IcosahedronGeometry(0.22, 0); }), mat(0xa57a46), 0.34, 0.14, 0.2); g.add(a, b); g.rotation.y = seed; return g;
  };
  // Columna rota de las ruinas: base, fuste partido y un tambor caído.
  P.ruin = function (seed) {
    var g = new THREE.Group(), h = 0.7 + Math.abs(Math.sin(seed * 3.1)) * 0.9, s = mat(0xc29a62), s2 = mat(0xa8804c);
    g.add(part(geo('ru1', function () { return new THREE.BoxGeometry(0.62, 0.18, 0.62); }), s2, 0, 0.09, 0));
    var f = part(geo('ru2', function () { return new THREE.CylinderGeometry(0.2, 0.24, 1, 7); }), s, 0, 0.18 + h / 2, 0); f.scale.y = h; g.add(f);
    var d = part(geo('ru3', function () { return new THREE.CylinderGeometry(0.2, 0.2, 0.28, 7); }), s2, 0.4, 0.2, 0.25); d.rotation.z = Math.PI / 2; g.add(d);
    g.rotation.y = seed; return g;
  };
})();
// FIN DE ARCHIVO
