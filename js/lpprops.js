// Decorado low poly: árboles, rocas y antorchas hechos con formas simples y colores lisos. Solo vista.
window.TT = window.TT || {};
(function () {
  var cache = {};
  function mat(c, em) { var k = c + '|' + (em || 0); return cache[k] || (cache[k] = new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.95, metalness: 0, emissive: em || 0, emissiveIntensity: em ? 1 : 0 })); }
  function part(g, m, x, y, z) { var o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; }
  var G = {};
  function geo(k, f) { return G[k] || (G[k] = f()); }

  TT.LPProps = {
    // Árbol: tronco y tres conos apilados; la semilla varía tamaño, giro y tono.
    tree: function (seed) {
      var g = new THREE.Group(), r = (Math.sin(seed * 12.9898) * 43758.5453) % 1, k = 0.85 + Math.abs(r) * 0.4, tone = Math.abs(r) > 0.5 ? 0 : 1;
      g.add(part(geo('tt', function () { return new THREE.CylinderGeometry(0.07, 0.1, 0.4, 5); }), mat(0x6b4a2a), 0, 0.2, 0));
      var cols = tone ? [0x2f7a4a, 0x3b8f55, 0x4aa664] : [0x3a7a3a, 0x4c8a3a, 0x6aa84a];
      g.add(part(geo('t1', function () { return new THREE.ConeGeometry(0.46, 0.62, 6); }), mat(cols[0]), 0, 0.62, 0), part(geo('t2', function () { return new THREE.ConeGeometry(0.36, 0.55, 6); }), mat(cols[1]), 0, 1.04, 0), part(geo('t3', function () { return new THREE.ConeGeometry(0.24, 0.45, 6); }), mat(cols[2]), 0, 1.4, 0));
      g.scale.set(k, k, k); g.rotation.y = seed * 1.7; return g;
    },
    rock: function (seed) {
      var g = new THREE.Group(), a = part(geo('r1', function () { return new THREE.IcosahedronGeometry(0.4, 0); }), mat(0x8a8d99), 0, 0.26, 0); a.scale.set(1, 0.8, 1.1); a.rotation.set(seed, seed * 2, 0);
      var b = part(geo('r2', function () { return new THREE.IcosahedronGeometry(0.2, 0); }), mat(0x767986), 0.3, 0.12, 0.2); g.add(a, b); g.rotation.y = seed; return g;
    },
    // Antorcha: poste, brasero y llama cónica emisiva (se devuelve la llama para animarla).
    torch: function () {
      var g = new THREE.Group(), fl = part(geo('tf', function () { return new THREE.ConeGeometry(0.1, 0.3, 5); }), mat(0xffb23d, 0xff8a1f), 0, 0.85, 0);
      fl.castShadow = false; g.add(part(geo('tp', function () { return new THREE.CylinderGeometry(0.04, 0.05, 0.7, 5); }), mat(0x5a3a22), 0, 0.35, 0), part(geo('tb', function () { return new THREE.CylinderGeometry(0.1, 0.06, 0.1, 6); }), mat(0x3a3a44), 0, 0.72, 0), fl);
      return { g: g, flame: fl };
    }
  };
})();
// FIN DE ARCHIVO
