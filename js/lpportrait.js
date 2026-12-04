// Retratos low poly: busto del modelo 3D renderizado una vez por tipo en un lienzo propio (con caché). Solo vista.
window.TT = window.TT || {};
(function () {
  var cache = {}, rig = null, failed = false;
  function init(size) {
    var cv = document.createElement('canvas'), r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(size, size, false); r.setPixelRatio(1);
    var sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
    sc.add(new THREE.HemisphereLight(0xe8eeff, 0x6a5a4a, 1.0)); var sun = new THREE.DirectionalLight(0xffe0b0, 1.1); sun.position.set(1.5, 2.5, 3); sc.add(sun);
    rig = { cv: cv, r: r, sc: sc, cam: cam, size: size };
  }
  TT.LPPortrait = {
    // Devuelve un lienzo nuevo (size x size) con el busto del tipo, o null si no hay modelo o falla WebGL (entonces se usa el retrato pixel).
    get: function (type, size) {
      size = size || 96;
      if (failed || !TT.LP || !TT.LPChar || !TT.LPChar.types[type]) return null;
      try {
        if (!cache[type]) {
          if (!rig) init(size);
          var ch = TT.LPChar.make(type), s = ch.scale, g = ch.g; rig.sc.add(g);
          rig.cam.position.set(0.55 * s, 1.0 * s, 1.95 * s); rig.cam.lookAt(0, 0.93 * s, 0);
          rig.r.render(rig.sc, rig.cam); rig.sc.remove(g);
          var c0 = document.createElement('canvas'); c0.width = c0.height = size; c0.getContext('2d').drawImage(rig.cv, 0, 0, size, size); cache[type] = c0;
        }
        var c = document.createElement('canvas'); c.width = c.height = size; c.className = 'lp'; c.getContext('2d').drawImage(cache[type], 0, 0); return c;
      } catch (e) { failed = true; return null; }
    }
  };
})();
// FIN DE ARCHIVO
