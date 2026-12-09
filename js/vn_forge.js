// Escena de diálogo de la herrería (Tom habla con Joseph): interior detallado del usuario (js/vn_forge_env.js), luces con sombras y los dos personajes
// del juego (TT.LPModels) frente a frente. Solo vista: build(canvas) crea render y escena propios; el que llama los libera con dispose(). Se registra en TT.VNScenes (ver vn.js).
window.TT = window.TT || {};
TT.VNScenes = TT.VNScenes || {};
(function () {
  // Quién aparece y de qué lado de la pantalla (el cuadro de diálogo salta al lado de quien habla). type = modelo para el retrato.
  var CAST = { Tom: { type: 'traveler', side: 'L' }, Joseph: { type: 'herrero', side: 'R' } };

  function build(canvas) {
    var T = THREE, R = new T.WebGLRenderer({ canvas: canvas, antialias: true }), scene = new T.Scene(), cam = new T.PerspectiveCamera(48, 1, 0.1, 60);
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75)); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
    scene.background = new T.Color(0x120b07); scene.fog = new T.Fog(0x120b07, 14, 30);

    var env = TT.VNForge.make(); scene.add(env.group);
    // Luces: ambiente cálido, sol bajo con sombras, y dos puntos de la fragua que parpadean (el de dentro del hogar y su rebote en yunque y personajes).
    scene.add(new T.HemisphereLight(0xffd9b0, 0x3a2418, 0.55));
    var sun = new T.DirectionalLight(0xffc890, 0.55); sun.position.set(-2, 5, 6); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -2, near: 1, far: 16 }); scene.add(sun);
    var fire = new T.PointLight(0xff7a28, 2.6, 7); fire.position.set(0, 1.0, -1.9); scene.add(fire);
    var bounce = new T.PointLight(0xff9a50, 1.3, 6); bounce.position.set(0.4, 0.9, -0.7); scene.add(bounce);

    // Personajes: Tom a la izquierda mirando al herrero y Joseph a la derecha mirando a Tom, con sombra de mancha.
    var tom = TT.LPModels.traveler(), joe = TT.LPModels.herrero(), actors = { Tom: tom, Joseph: joe };
    tom.group.position.set(-1.55, 0, 0.2); tom.group.rotation.y = Math.PI / 2;
    joe.group.position.set(1.65, 0, 0.15); joe.group.rotation.y = -Math.PI / 2;
    [[tom, 0.45], [joe, 0.6]].forEach(function (p) {
      scene.add(p[0].group);
      var b = new T.Mesh(new T.PlaneGeometry(p[1] * 2, p[1] * 2), new T.MeshBasicMaterial({ map: env.blobTex, transparent: true, depthWrite: false }));
      b.rotation.x = -Math.PI / 2; b.position.set(p[0].group.position.x, 0.015, p[0].group.position.z); scene.add(b);
    });

    // Encuadre fijo, de lado y limpio: en pantallas estrechas la cámara se aleja para que quepan los dos.
    var camX = 0, last = 0;
    function resize(w, h) {
      R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
      cam.userData.d = Math.max(4.3, 2.45 / (Math.tan(24 * Math.PI / 180) * cam.aspect));
    }
    cam.userData = { d: 4.3 };
    // update(t, who): llamas, chispas y luces; respiración de los dos; quien habla asiente; la cámara se ladea apenas hacia él.
    function update(t, who) {
      var dt = Math.min(t - last, 0.05); last = t; if (dt < 0) dt = 0;
      env.update(t, dt);
      fire.intensity = 2.6 + 0.5 * Math.sin(t * 9) + 0.3 * Math.sin(t * 23); bounce.intensity = 1.3 + 0.3 * Math.sin(t * 9 + 1) + 0.15 * Math.sin(t * 19);
      Object.keys(actors).forEach(function (n, i) {
        var r = actors[n].rig, talk = n === who;
        r.upper.position.y = Math.sin(t * 1.6 + i) * 0.004; r.head.rotation.x = talk ? Math.sin(t * 5) * 0.04 : 0; r.head.rotation.y = Math.sin(t * 0.6 + i) * 0.04;
      });
      joe.rig.armR.rotation.z = Math.sin(t * 1.2) * 0.02;
      var tx = who === 'Tom' ? -0.12 : who === 'Joseph' ? 0.12 : 0; camX += (tx - camX) * 0.05;
      var d = cam.userData.d; cam.position.set(camX, 1.35 + (d - 4.3) * 0.04, d); cam.lookAt(camX * 0.5, 1.2, 0);
    }
    return {
      resize: resize, update: update, render: function () { R.render(scene, cam); },
      dispose: function () {
        scene.traverse(function (o) {
          if (o.geometry) o.geometry.dispose();
          var ms = o.material ? (o.material.length ? o.material : [o.material]) : [];
          ms.forEach(function (m) { m.dispose(); });
          if (o.dispose && o.isInstancedMesh) o.dispose();
        });
        env.dispose(); R.dispose(); if (R.forceContextLoss) R.forceContextLoss();
      }
    };
  }
  TT.VNScenes.forge = { cast: CAST, build: build };
})();
// FIN DE ARCHIVO
