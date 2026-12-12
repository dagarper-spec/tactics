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
  // Cuerpo entero (para las escenas de recuerdo): lienzo w x h con el modelo girado yaw; renderer propio y caché.
  var rigF = null, cacheF = {};
  function initFull(w, h) {
    var cv = document.createElement('canvas'), r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(w, h, false); r.setPixelRatio(1);
    var sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, w / h, 0.1, 30);
    sc.add(new THREE.HemisphereLight(0xe8eeff, 0x6a5a4a, 1.0)); var sun = new THREE.DirectionalLight(0xffe0b0, 1.1); sun.position.set(1.5, 2.5, 3); sc.add(sun);
    rigF = { cv: cv, r: r, sc: sc, cam: cam, w: w, h: h };
  }
  // Encuadre automático: mide la cabeza real del modelo (con casco, cuernos o capucha) y coloca la cámara para que ocupe siempre lo mismo. Sin Box3 (pruebas) usa la fórmula fija.
  function frame(ch, cam, s) {
    var h = ch.P && ch.P.head, B = THREE.Box3;
    if (B && h) {
      ch.g.updateMatrixWorld(true);
      var b = new B().setFromObject(h), c = b.getCenter(new THREE.Vector3()), z = b.getSize(new THREE.Vector3()), ext = Math.max(z.x, z.y, 0.05) * 2.3;
      if (isFinite(ext) && ext > 0.1) { var d = ext / 2 / Math.tan(14 * Math.PI / 180); cam.position.set(c.x + d * 0.27, c.y + z.y * 0.1 + d * 0.04, c.z + d); cam.lookAt(c.x, c.y - z.y * 0.04, c.z); return; }
    }
    var zm = ch.zoom || 1, fy = ch.faceY || 0.93 * s;
    cam.position.set(0.55 * s * zm, fy + 0.07 * s * zm, 1.95 * s * zm); cam.lookAt(0, fy, 0);
  }
  TT.LPPortrait = {
    full: function (type, yaw, w, h) {
      w = w || 200; h = h || 300; yaw = yaw || 0;
      if (failed || !TT.LP || !TT.LPChar || !TT.LPChar.has(type)) return null;
      try {
        var key = type + '|' + yaw.toFixed(2);
        if (!cacheF[key]) {
          if (!rigF) initFull(w, h);
          var ch = TT.LPChar.make(type), s = ch.scale, g = ch.g; g.rotation.y = yaw; rigF.sc.add(g);
          rigF.cam.position.set(0.5 * s, 1.15 * s, 4.1 * s); rigF.cam.lookAt(0, 0.82 * s, 0);
          rigF.r.render(rigF.sc, rigF.cam); rigF.sc.remove(g);
          var c0 = document.createElement('canvas'); c0.width = w; c0.height = h; c0.getContext('2d').drawImage(rigF.cv, 0, 0, w, h); cacheF[key] = c0;
        }
        var c = document.createElement('canvas'); c.width = w; c.height = h; c.className = 'lp'; c.getContext('2d').drawImage(cacheF[key], 0, 0); return c;
      } catch (e) { failed = true; return null; }
    },
    // Devuelve un lienzo nuevo (size x size) con el busto del tipo, o null si no hay modelo o falla WebGL (entonces se usa el retrato pixel).
    get: function (type, size, fight, tier) {                            // fight = true: ropa de batalla (cola de turnos)
      size = size || 96; tier = fight && tier > 1 ? tier : 1; var ck = type + (fight ? '*' + tier : '');
      if (failed || !TT.LP || !TT.LPChar || !TT.LPChar.has(type)) return null;
      try {
        if (!cache[ck]) {
          if (!rig) init(128);                                           // se renderiza a 128 y se reduce al tamaño pedido
          if (TT.LPGear) TT.LPGear.cur = tier; var ch = TT.LPChar.make(type, !!fight); if (TT.LPGear) TT.LPGear.cur = 1; var s = ch.scale, g = ch.g; rig.sc.add(g); frame(ch, rig.cam, s);
          rig.r.render(rig.sc, rig.cam); rig.sc.remove(g);
          var c0 = document.createElement('canvas'); c0.width = c0.height = 128; c0.getContext('2d').drawImage(rig.cv, 0, 0, 128, 128); cache[ck] = c0;
        }
        var c = document.createElement('canvas'); c.width = c.height = size; c.className = 'lp'; c.getContext('2d').drawImage(cache[ck], 0, 0, size, size); return c;
      } catch (e) { failed = true; return null; }
    }
  };
})();
// FIN DE ARCHIVO
