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
      if ((TT.Run && TT.Run.cur && TT.Run.cur() && TT.Run.cur().level === 'road2') && Math.floor(seed) % 2) cols = Math.floor(seed) % 4 === 1 ? [0xa8642a, 0xc08a3a, 0xd89a3a] : [0x8a4a22, 0xb8782a, 0xc89a40];   // nivel de los orcos: árboles otoñales intercalados con verdes
      g.add(part(geo('t1', function () { return new THREE.ConeGeometry(0.46, 0.62, 6); }), mat(cols[0]), 0, 0.62, 0), part(geo('t2', function () { return new THREE.ConeGeometry(0.36, 0.55, 6); }), mat(cols[1]), 0, 1.04, 0), part(geo('t3', function () { return new THREE.ConeGeometry(0.24, 0.45, 6); }), mat(cols[2]), 0, 1.4, 0));
      g.scale.set(k, k, k); g.rotation.y = seed * 1.7; return g;
    },
    // Árbol muerto: tronco retorcido y ramas sin hojas (cementerio).
    dead: function (seed) {
      var g = new THREE.Group(), r = Math.abs((Math.sin(seed * 12.9898) * 43758.5453) % 1), k = 0.9 + r * 0.5, m = mat(0x2e2824), j;
      var t = part(geo('dt', function () { return new THREE.CylinderGeometry(0.05, 0.12, 1.1, 5); }), m, 0, 0.55, 0); t.rotation.z = (r - 0.5) * 0.25; g.add(t);
      for (j = 0; j < 4; j++) { var a = j * 1.7 + seed, b = part(geo('db', function () { return new THREE.CylinderGeometry(0.015, 0.04, 0.55, 4); }), m, Math.cos(a) * 0.14, 0.7 + j * 0.16, Math.sin(a) * 0.14); b.rotation.set(Math.sin(a) * 0.95, 0, -Math.cos(a) * 0.95); g.add(b); }
      g.scale.set(k, k, k); g.rotation.y = seed * 1.3; return g;
    },
    // Lápida, cruz o sarcófago según la semilla (cementerio).
    tomb: function (seed) {
      var g = new THREE.Group(), n = Math.floor(Math.abs(Math.sin(seed * 7.7)) * 3), s = mat(0x5d626e), s2 = mat(0x70757f), t = (Math.sin(seed * 3.1)) * 0.15;
      if (n === 0) { var a = part(geo('tb1', function () { return new THREE.BoxGeometry(0.5, 0.7, 0.12); }), s, 0, 0.35, 0); a.rotation.z = t; g.add(a, part(geo('tb2', function () { return new THREE.IcosahedronGeometry(0.22, 0); }), s2, 0, 0.72, 0)); }
      else if (n === 1) { var c1 = part(geo('tc1', function () { return new THREE.BoxGeometry(0.12, 0.95, 0.12); }), s, 0, 0.47, 0), c2 = part(geo('tc2', function () { return new THREE.BoxGeometry(0.5, 0.12, 0.12); }), s, 0, 0.68, 0); c1.rotation.z = c2.rotation.z = t; g.add(c1, c2); }
      else { g.add(part(geo('ts1', function () { return new THREE.BoxGeometry(0.85, 0.4, 0.5); }), s, 0, 0.2, 0), part(geo('ts2', function () { return new THREE.BoxGeometry(0.92, 0.1, 0.56); }), s2, 0, 0.45, 0)); }
      g.rotation.y = seed * 0.9; return g;
    },
    // Caverna: racimo de cristales emisivos y estalagmitas.
    crystal: function (seed) {
      var g = new THREE.Group(), i, c = seed % 2 ? 0x4fd0ff : 0x9a6bff;
      for (i = 0; i < 4; i++) { var h = 0.6 + Math.abs(Math.sin(seed * 3 + i * 2.3)) * 0.9, k = part(geo('cr' + i, function () { return new THREE.ConeGeometry(0.16, 1, 5); }), mat(c, c), Math.cos(i * 1.7) * 0.22, h / 2, Math.sin(i * 1.7) * 0.22); k.scale.set(1, h, 1); k.rotation.z = Math.sin(i * 2.1) * 0.25; g.add(k); }
      g.add(part(geo('crb', function () { return new THREE.IcosahedronGeometry(0.3, 0); }), mat(0x2a3038), 0, 0.1, 0));
      g.rotation.y = seed; return g;
    },
    stalag: function (seed) {
      var g = new THREE.Group(), h = 0.7 + Math.abs(Math.sin(seed * 5.3)) * 0.6;
      var a = part(geo('sg1', function () { return new THREE.ConeGeometry(0.3, 1, 6); }), mat(0x4a525e), 0, h / 2, 0); a.scale.set(1, h, 1);
      var b = part(geo('sg2', function () { return new THREE.ConeGeometry(0.18, 0.6, 6); }), mat(0x3d444f), 0.32, 0.3, 0.12); g.add(a, b); g.rotation.y = seed; return g;
    },
    // Sala de la torre: brasero (soporte + llama emisiva) y columna de piedra.
    brazier: function (seed) {
      var g = new THREE.Group();
      g.add(part(geo('bz1', function () { return new THREE.CylinderGeometry(0.1, 0.16, 0.7, 6); }), mat(0x2a2630), 0, 0.35, 0), part(geo('bz2', function () { return new THREE.CylinderGeometry(0.3, 0.18, 0.18, 7); }), mat(0x3a3640), 0, 0.78, 0));
      var f = part(geo('bz3', function () { return new THREE.ConeGeometry(0.2, 0.5, 6); }), mat(0xffa030, 0xff6a10), 0, 1.1, 0); f.castShadow = false; g.add(f); g.rotation.y = seed; return g;
    },
    pillar: function (seed) {
      var g = new THREE.Group(), s = mat(0x6a6670), s2 = mat(0x7d7985);
      g.add(part(geo('pl1', function () { return new THREE.BoxGeometry(0.62, 0.2, 0.62); }), s2, 0, 0.1, 0), part(geo('pl2', function () { return new THREE.CylinderGeometry(0.22, 0.26, 1.6, 7); }), s, 0, 1.0, 0), part(geo('pl3', function () { return new THREE.BoxGeometry(0.66, 0.2, 0.66); }), s2, 0, 1.9, 0));
      g.rotation.y = seed; return g;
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
