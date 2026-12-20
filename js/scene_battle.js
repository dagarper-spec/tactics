// Escena de batalla: construye el mapa, las unidades y la interfaz de combate (antes en main.js).
window.TT = window.TT || {};
(function () {
  TT.Scenes.add('battle', {
    three: true,
    enter: function (arg) {
      var R = TT.R, A = TT.Audio, time = 0;
      R.use(R.makeScene()); TT.Cam.noPan = false; TT.Cam.yaw = TT.Cam.yawGoal = Math.PI / 4; TT.Cam.step = 0; TT.Cam.dist = TT.Cam.distGoal = TT.LP ? 21 : 23; TT.Cam.minDist = 8; TT.Cam.maxDist = TT.LP ? 30 : 26; TT.Cam.pitch = TT.LP ? 0.92 : 0.82;   // low poly: empieza más lejos y algo más cenital para ver todo el tablero
      $('title').textContent = TT.Encounters.get(arg && arg.enc).name;
      TT.Map.use(TT.Encounters.get(arg && arg.enc).map);                          // escenario de la batalla (por defecto El paso del río)
      if (TT.Map.theme === 'grave' || TT.Map.theme === 'cave' || TT.Map.theme === 'hall') { var cv = TT.Map.theme === 'cave', hl = TT.Map.theme === 'hall';                                              // cementerio: noche fría, niebla cercana, luces tenues azuladas
        var sn = R.scene; var bg = hl ? 0x0b0910 : cv ? 0x060d12 : 0x090c14; sn.background = new THREE.Color(bg); sn.fog.color = new THREE.Color(bg); sn.fog.near = 24; sn.fog.far = 62;
        sn.traverse(function (o) { if (o.isAmbientLight) { o.color = new THREE.Color(hl ? 0xb09a8a : cv ? 0x5f9aa8 : 0x7684b4); o.intensity = 0.8; } });
        if (sn.userData.sun) { sn.userData.sun.color = new THREE.Color(0x8ea2d8); sn.userData.sun.intensity = 0.6; }
      }
      TT.ADD = TT.ADD || THREE.AdditiveBlending; TT.FXTier.dim = TT.Map.theme === 'desert' ? 0.4 : 1; THREE.AdditiveBlending = TT.Map.theme === 'desert' ? THREE.NormalBlending : TT.ADD;   // desierto: efectos sin mezcla aditiva ni luz fuerte
      if (TT.Map.theme === 'desert') {                                              // desierto: cielo de polvo cálido, luz dorada y niebla lejana
        var sd = R.scene, bgd = 0x9a7648; sd.background = new THREE.Color(bgd); sd.fog.color = new THREE.Color(bgd); sd.fog.near = 30; sd.fog.far = 75;
        sd.traverse(function (o) { if (o.isAmbientLight) { o.color = new THREE.Color(0xffe2c0); o.intensity = 0.4; } });
        if (sd.userData.sun) { sd.userData.sun.color = new THREE.Color(0xffe2c0); sd.userData.sun.intensity = 0.62; }
      }
      var terrain = TT.Terrain.build(R.scene, R.q);
      var scenery = TT.Scenery.build(R.scene, R.q);
      var parts = TT.Particles.build(R.scene, R.q);

      TT.Units.init(TT.Encounters.get(arg && arg.enc)); TT.Encounters.cur.fromStory = !!(arg && arg.story); TT.Encounters.cur.fromRun = !!(arg && arg.run);
      var test = TT.Encounters.cur.test = !(arg && (arg.story || arg.run));      // batalla de prueba (título): todas las habilidades y botón para salir
      var ex = $('exitBtn'); ex.hidden = !test; ex.onclick = function () { TT.Audio.play('ui_confirm'); TT.Scenes.go('title'); };
      $('end').hidden = true;
      var view = (TT.LP ? TT.UnitView3D : TT.UnitView).build(R.scene);
      var fx = TT.FX.build(R.scene);
      TT.Impact.build(R.scene);
      TT.QueueUI.init($('queue'));
      var badges = TT.Badges.build(R.scene, view);
      var hl = TT.Highlight.build(R.scene);
      var sel = TT.Selection.init(terrain, view, fx, TT.Cam, badges, hl);
      TT.Cam.bind($('game'), sel.onTap);

      A.playList(A.battleList()); if (A.levelAmbient) A.levelAmbient();
      return function (raw) {                                  // delta time (con parada de golpe)
        var dt = raw * TT.Impact.scale(raw); time += dt;
        TT.Impact.update(raw);
        TT.Cam.update(dt);
        terrain.update(dt);
        scenery.update(dt, TT.Cam.yaw);
        parts.update(dt, time);
        view.update(dt, TT.Cam.yaw, time);
        fx.update(dt);
        badges.update();
        sel.update(time, dt);
      };
    },
    leave: function () {
      $('exitBtn').hidden = true;
      var sc = TT.R.scene; if (!sc) return;
      sc.traverse(function (o) {
        if (o.geometry) o.geometry.dispose();
        var ms = o.material ? (o.material.length ? o.material : [o.material]) : [];
        ms.forEach(function (m) { if (m.map && !m.map.__keep) m.map.dispose(); m.dispose(); });
      });
    }
  });
  function $(id) { return document.getElementById(id); }
})();
// FIN DE ARCHIVO
