// Fondo fijo de la escena de la herrería (Tom habla con Joseph): interior low poly con fragua, yunque y banco, y los dos personajes de frente.
// Solo vista: build(canvas) crea render y escena propios; el que llama los libera con dispose(). Se registra en TT.VNScenes (ver vn.js).
window.TT = window.TT || {};
TT.VNScenes = TT.VNScenes || {};
(function () {
  var T = THREE;
  // Quién aparece, con qué modelo y de qué lado de la pantalla (el cuadro de diálogo salta al lado de quien habla).
  var CAST = { Tom: { type: 'traveler', side: 'L', x: -1.15, yaw: Math.PI / 2 - 0.45 }, Joseph: { type: 'herrero', side: 'R', x: 1.15, yaw: -Math.PI / 2 + 0.45 } };

  function build(canvas) {
    var R = new T.WebGLRenderer({ canvas: canvas, antialias: true }), sc = new T.Scene(), cam = new T.PerspectiveCamera(42, 1, 0.1, 60), mats = {}, flames = [], embers, ep = [], actors = {};
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); R.setClearColor(0x120c08);
    sc.fog = new T.Fog(0x120c08, 9, 20);
    function mat(c, em) { var k = c + '|' + (em || 0); return mats[k] || (mats[k] = new T.MeshLambertMaterial({ color: c, flatShading: true, emissive: em || 0x000000 })); }
    // Caja con color: w,h,d tamaño; x,y,z centro de la base.
    function box(w, h, d, c, x, y, z, em) { var m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(c, em)); m.position.set(x, y + h / 2, z); sc.add(m); return m; }
    function cyl(rt, rb, h, seg, c, x, y, z, em) { var m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg), mat(c, em)); m.position.set(x, y + h / 2, z); sc.add(m); return m; }

    // Suelo de losas, muros de piedra, vigas y techo.
    box(16, 0.2, 10, 0x4a4038, 0, -0.2, 0);
    for (var i = 0; i < 9; i++) for (var j = 0; j < 4; j++) box(1.7, 0.02, 1.7, (i + j) % 2 ? 0x544a40 : 0x3f372f, -6.8 + i * 1.7, 0, -1.6 + j * 1.7);
    box(16, 6, 0.5, 0x5b5148, 0, 0, -3.1);
    for (i = 0; i < 14; i++) for (j = 0; j < 4; j++) box(1.0, 0.45, 0.08, (i * 3 + j * 5) % 4 ? 0x655a50 : 0x4d443b, -6.5 + i * 1 + (j % 2) * 0.5, 0.2 + j * 1.05, -2.82);
    box(0.5, 6, 8, 0x544b42, -6.2, 0, 0.5); box(0.5, 6, 8, 0x544b42, 6.2, 0, 0.5);
    box(16, 0.3, 10, 0x2a2018, 0, 4.3, 0);
    for (i = 0; i < 4; i++) box(0.4, 0.4, 9, 0x4a3320, -4.5 + i * 3, 3.9, 0);

    // Fragua al fondo: cuerpo de piedra, hueco con brasas, llamas animadas y campana con chimenea.
    box(2.8, 1.5, 1.2, 0x6b6056, 0.2, 0, -2.4); box(1.6, 0.9, 0.2, 0x1c0f08, 0.2, 0.15, -1.8);
    box(1.5, 0.5, 0.1, 0xff6a1a, 0.2, 0.15, -1.86, 0xff5a10);
    for (i = 0; i < 3; i++) { var fl = new T.Mesh(new T.ConeGeometry(0.2 - i * 0.03, 0.7 + i * 0.1, 4), mat(i === 1 ? 0xffd25a : 0xff8a2a, i === 1 ? 0xffc040 : 0xff6a1a)); fl.position.set(-0.2 + i * 0.4, 0.75, -1.86); sc.add(fl); flames.push(fl); }
    var hood = new T.Mesh(new T.CylinderGeometry(0.45, 1.5, 1.4, 4), mat(0x5a5048)); hood.position.set(0.2, 2.2, -2.5); hood.rotation.y = Math.PI / 4; sc.add(hood);
    box(0.7, 2, 0.7, 0x5a5048, 0.2, 2.9, -2.6);
    var fire = new T.PointLight(0xff8a3a, 1.6, 10); fire.position.set(0.2, 1.1, -1.4); sc.add(fire);

    // Yunque sobre un tocón (detrás de Joseph), banco de trabajo con herramientas, barril y armero.
    cyl(0.4, 0.45, 0.55, 6, 0x6a4a2c, 2.5, 0, -0.5); box(0.9, 0.22, 0.38, 0x55585f, 2.5, 0.55, -0.5); box(0.4, 0.28, 0.3, 0x4a4d54, 2.5, 0.77, -0.5); box(0.3, 0.14, 0.34, 0x4a4d54, 2.95, 0.77, -0.5);
    box(2.2, 0.12, 0.8, 0x7a5834, -2.7, 0.85, -2.3); box(0.12, 0.85, 0.7, 0x5e4426, -3.7, 0, -2.3); box(0.12, 0.85, 0.7, 0x5e4426, -1.7, 0, -2.3);
    box(0.5, 0.08, 0.14, 0x9a9aa8, -3.1, 0.97, -2.3); box(0.14, 0.2, 0.14, 0x6a4a2c, -2.8, 0.97, -2.25); box(0.34, 0.16, 0.34, 0x3a3a42, -2.3, 0.97, -2.35);
    cyl(0.45, 0.5, 1.0, 8, 0x6a4a2c, -4.6, 0, -1.7); cyl(0.46, 0.46, 0.08, 8, 0x3a3a42, -4.6, 0.5, -1.7); cyl(0.46, 0.46, 0.08, 8, 0x3a3a42, -4.6, 0.9, -1.7);
    box(1.6, 0.12, 0.4, 0x6a4a2c, 3.9, 1.4, -2.8);
    for (i = 0; i < 4; i++) { box(0.1, 1.0, 0.04, 0xb8bcc8, 3.3 + i * 0.4, 1.5, -2.7); box(0.3, 0.07, 0.07, 0x7a5a3a, 3.3 + i * 0.4, 1.7, -2.7); }
    cyl(0.5, 0.5, 0.08, 6, 0x8a3a2a, -1.5, 2.4, -2.76).rotation.x = Math.PI / 2;     // escudo colgado

    // Ascuas que suben de la fragua (reserva fija de partículas, sin crear ni borrar nada durante la escena).
    var N = 36, pos = new Float32Array(N * 3);
    for (i = 0; i < N; i++) ep.push({ x: Math.random(), y: Math.random(), s: 0.25 + Math.random() * 0.4, o: Math.random() * 6 });
    embers = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ color: 0xffa050, size: 0.07, transparent: true, opacity: 0.9, blending: T.AdditiveBlending, depthWrite: false }));
    embers.geometry.setAttribute('position', new T.BufferAttribute(pos, 3)); embers.frustumCulled = false; sc.add(embers);

    // Luz: ambiente cálido y oscuro, luz de frente para ver las caras y la de la fragua que parpadea.
    sc.add(new T.HemisphereLight(0xb8a890, 0x3a2a20, 0.85));
    var key = new T.DirectionalLight(0xffe2bc, 0.55); key.position.set(-2, 4, 7); sc.add(key);

    // Los dos personajes, uno frente al otro.
    var shTex = TT.Sprites && TT.Sprites.shadow ? TT.Sprites.shadow() : null;
    Object.keys(CAST).forEach(function (name) {
      var c = CAST[name], ch = TT.LPChar.make(c.type), g = new T.Group(); g.add(ch.g); g.rotation.y = c.yaw; g.position.set(c.x, 0, 0.3); sc.add(g);
      if (shTex) { var sh = new T.Mesh(new T.PlaneGeometry(1.2, 1.2), new T.MeshBasicMaterial({ map: shTex, color: 0x000000, transparent: true, opacity: 0.45, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.set(c.x, 0.02, 0.3); sc.add(sh); }
      actors[name] = { ch: ch, g: g, k: name === 'Tom' ? 0 : 2.1 };
    });

    var camX = 0, T0 = 0.1;
    // Encuadre: personajes en el tercio alto (el cuadro de diálogo ocupa abajo); se aleja si la pantalla es estrecha.
    function resize(w, h) {
      R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
      var tf = Math.tan(cam.fov * Math.PI / 360), tall = cam.aspect < 1;
      T0 = Math.max(2.05, (tall ? 1.9 : 3.0) / cam.aspect); cam.userData = { d: T0 / tf, look: (tall ? 0.3 : 0.22) * T0 };     // pies a ~22-30 % sobre el borde: los ve por encima del cuadro
    }
    // update(t, who): animación de reposo; quien habla gesticula y la cámara se ladea un poco hacia él.
    function update(t, who) {
      Object.keys(actors).forEach(function (n) {
        var a = actors[n], B = a.ch.P, k = t + a.k, talk = n === who, ar = talk ? 0.5 + 0.25 * Math.sin(t * 5 + a.k) : 0;
        B.body.position.y = 0.34 + Math.sin(k * 2.4) * 0.012; B.head.rotation.y = (CAST[n].x < 0 ? 1 : -1) * 0.35 + Math.sin(k * 0.9) * 0.08; B.head.rotation.x = talk ? Math.sin(t * 6) * 0.05 : 0;
        B.armR.rotation.x = -ar + Math.sin(k * 2) * 0.05; B.armL.rotation.x = -Math.sin(k * 2) * 0.05; B.armR.rotation.z = talk ? -0.15 : 0;
      });
      flames.forEach(function (f, i) { f.scale.y = 0.85 + 0.25 * Math.sin(t * (9 + i * 3) + i); f.scale.x = f.scale.z = 0.9 + 0.12 * Math.sin(t * (11 + i)); });
      fire.intensity = 1.5 + 0.35 * Math.sin(t * 13) + 0.2 * Math.sin(t * 7.3);
      var p = embers.geometry.attributes.position.array;
      ep.forEach(function (e, i) { var u = (t * e.s + e.o) % 3; p[i * 3] = -0.6 + e.x * 1.6 + Math.sin(t + e.o) * 0.15; p[i * 3 + 1] = 0.9 + u * 0.9; p[i * 3 + 2] = -1.7 + e.y * 0.4; });
      embers.geometry.attributes.position.needsUpdate = true;
      var tx = who && CAST[who] ? CAST[who].x * 0.12 : 0; camX += (tx - camX) * 0.05;
      var u = cam.userData; cam.position.set(camX, u.look + 0.5, u.d + 0.04 * Math.sin(t * 0.4)); cam.lookAt(camX * 0.5, u.look, 0);
    }
    return {
      resize: resize, update: update, render: function () { R.render(sc, cam); },
      dispose: function () { sc.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); Object.keys(mats).forEach(function (k) { mats[k].dispose(); }); Object.keys(actors).forEach(function (n) { (actors[n].ch.mats || []).forEach(function (m) { m.dispose(); }); }); R.dispose(); if (R.forceContextLoss) R.forceContextLoss(); }
    };
  }
  TT.VNScenes.forge = { cast: CAST, build: build };
})();
// FIN DE ARCHIVO
