// Escenas de diálogo del bosque (nivel 1): 'forest1' (despedida de Ann y llegada de John), 'tracks' (huellas de orco antes del jefe) y 'clock' (el reloj de arena roto tras el jefe).
// Entorno en js/vn_forest_env.js. Personajes con los modelos de combate del juego (Tom, John y el compañero elegido) y Ann. Solo vista. Se registran en TT.VNScenes.
window.TT = window.TT || {};
TT.VNScenes = TT.VNScenes || {};
(function () {
  var CAST = { Tom: { type: 'warrior', side: 'L' }, Ann: { type: 'posadera', side: 'R' }, John: { type: 'archer', side: 'R' }, Voz: { side: 'R' } };
  // Compañero elegido en la taberna (maga o clériga); si no hay partida activa, la clériga.
  function mate() { var r = TT.Run && TT.Run.active && TT.Run.active() && TT.Run.cur ? TT.Run.cur() : null, id = r && r.party && r.party.filter(function (x) { return x === 'mage' || x === 'cleric'; })[0]; return id || 'cleric'; }

  // cfg: mood, env (opciones del entorno), cam [dist, altura, mirada y], cast {nombre: {m: modelo, p: [x,z,giro], crouch, late, walk}}
  // Segundo compañero (mago/clériga) cuando el grupo ya es de 4: también sale en la escena, junto al primero.
  function mate2() { var r = TT.Run && TT.Run.active && TT.Run.active() && TT.Run.cur ? TT.Run.cur() : null, ms = r && r.party ? r.party.filter(function (id) { return id === 'mage' || id === 'cleric'; }) : []; return ms.length > 1 ? ms[1] : null; }
  function build(canvas, cfg) {
    if (cfg.cast.Mate && !cfg.noM2 && mate2()) { var q = cfg.cast.Mate.p; cfg = Object.assign({}, cfg, { cast: Object.assign({}, cfg.cast, { Mate2: { m: function () { return TT.LPModels[mate2()](true); }, p: [q[0] - 1.3, q[1] + 0.5, q[2]] } }) }); }
    const T = THREE;
    const R = new T.WebGLRenderer({ canvas: canvas, antialias: true }), scene = new T.Scene(), cam = new T.PerspectiveCamera(48, 1, 0.1, 80);
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    const env = TT.VNForest.make(cfg.mood, cfg.env); scene.add(env.group);
    scene.background = new T.Color(env.bg); scene.fog = new T.Fog(env.bg, env.fog[0], env.fog[1]);
    scene.add(new T.HemisphereLight(env.hemi[0], env.hemi[1], env.hemi[2]));
    const sun = new T.DirectionalLight(env.sun[0], env.sun[1]); sun.position.set(-4, 7, 8); scene.add(sun);

    let fallenObj = null;
    const P = {}, names = Object.keys(cfg.cast);
    names.forEach(n => {
      const d = cfg.cast[n]; let c; try { c = d.m(); } catch (e) { return; }
      P[n] = c; c.group.position.set(d.p[0], 0, d.p[1]); c.group.rotation.y = d.p[2]; scene.add(c.group);
      const b = new T.Mesh(new T.PlaneGeometry(.9, .9), new T.MeshBasicMaterial({ map: env.blobTex, transparent: true, depthWrite: false })); b.rotation.x = -Math.PI / 2; b.position.set(d.p[0], .07, d.p[1]); scene.add(b); d.blob = b; if (d.walk) c.group.visible = b.visible = false;
      if (d.crouch) { [c.rig.legL, c.rig.legR].forEach(l => l.rotation.x = -1.15); [c.rig.kneeL, c.rig.kneeR].forEach(k => k.rotation.x = 2.0); c.rig.upper.rotation.x = .45; }
    });
    if (cfg.fallen && TT.LPModels.captain) {                              // el capitán caído (decorado)
      const c = TT.LPModels.captain(); c.group.position.set(cfg.fallen[0], .22, cfg.fallen[1]); c.group.rotation.set(-Math.PI / 2, 0, cfg.fallen[2]); scene.add(c.group); fallenObj = c.group;
    }
    let camX = 0, last = 0, tJ = -1, S = 1, maxX = Math.max(.5, cfg.fallen ? Math.abs(cfg.fallen[0]) : 0); names.forEach(n => { maxX = Math.max(maxX, Math.abs(cfg.cast[n].p[0])); });
    // En vertical los personajes se juntan (S < 1) y la cámara se aleja lo justo para que quepan todos; en horizontal S = 1.
    function resize(w, h) { R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); S = Math.min(1, Math.max(.45, cam.aspect / 1.5)); cam.userData.d = Math.max(cfg.cam[0], (maxX * S + .9) / (Math.tan(24 * Math.PI / 180) * cam.aspect)); if (fallenObj) fallenObj.position.x = cfg.fallen[0] * S; }
    cam.userData = { d: cfg.cam[0] };
    // update(t, who): respiración; quien habla asiente; los que llegan caminan (John entra la primera vez que habla); la cámara se ladea hacia quien habla.
    function update(t, who) {
      let dt = Math.min(t - last, 0.05); last = t; if (dt < 0) dt = 0; env.update(t, dt, who);
      names.forEach((n, i) => {
        const c = P[n], d = cfg.cast[n]; if (!c) return; let x = d.p[0] * S, walking = false;
        if (d.walk) {                                                       // llega desde la derecha: invisible hasta que habla por primera vez
          if (tJ < 0 && who === n) tJ = t; c.group.visible = d.blob.visible = tJ >= 0;
          if (tJ >= 0) { const u = Math.min(1, (t - tJ) / 2.4); x = (d.p[0] + (d.walk[0] - d.p[0]) * (1 - u * (2 - u))) * S; walking = u < 1; }
        }
        c.group.position.x = x; d.blob.position.x = x;
        c.group.position.y = d.crouch ? -.42 : 0; c.rig.upper.position.y = (d.crouch ? 0 : 0) + Math.sin(t * 1.6 + i) * .004;
        const ph = t * 7;
        [c.rig.legL, c.rig.legR].forEach((l, k) => { if (!d.crouch) l.rotation.x = walking ? Math.sin(ph + k * Math.PI) * .6 : 0; });
        if (!d.crouch) [c.rig.kneeL, c.rig.kneeR].forEach((k, j) => k.rotation.x = walking ? Math.max(0, Math.sin(ph + j * Math.PI + 1.2)) * .7 : 0);
        c.rig.head.rotation.x = d.crouch ? .35 + Math.sin(t * .8) * .03 : (who === n ? Math.sin(t * 9) * .05 : 0);
        c.rig.head.rotation.y = d.late && who === n ? Math.sin(t * 2.2) * .25 : Math.sin(t * .6 + i) * .05;      // dudar: niega con la cabeza
      });
      camX += ((who === 'Tom' ? -.15 : who && who !== 'Voz' ? .15 : 0) - camX) * .05;
      const dd = cam.userData.d; cam.position.set(camX, cfg.cam[1] + (dd - cfg.cam[0]) * .04, dd); cam.lookAt(camX * .5, cfg.cam[2], -.5);
    }
    return {
      resize: resize, update: update, render: function () { R.render(scene, cam); },
      dispose: function () {
        scene.traverse(function (o) { if (o.geometry) o.geometry.dispose(); var ms = o.material ? (o.material.length ? o.material : [o.material]) : []; ms.forEach(function (m) { m.dispose(); }); });
        env.dispose(); R.dispose(); if (R.forceContextLoss) R.forceContextLoss();
      }
    };
  }
  const tom = () => TT.LPModels.warrior(true), john = () => TT.LPModels.archer(true), ann = () => TT.LPModels.posadera(), friend = () => TT.LPModels[mate()](true);

  // 1) Despedida en el límite del pueblo: Tom y el compañero, Ann despidiéndoles; John llega por la derecha y duda.
  TT.VNScenes.forest1 = { cast: CAST, build: function (cv) { return build(cv, { mood: 'dawn', cam: [6.2, 1.5, 1.2], cast: {
    Tom: { m: tom, p: [-1.5, 0.2, 1.2] }, Mate: { m: friend, p: [-3.0, 0.5, 1.0] }, Ann: { m: ann, p: [0.9, 0, -1.25] }, John: { m: john, p: [2.9, 0.3, -1.35], walk: [9.5, 0], late: true } } }); } };
  // 2) Huellas de orco en el camino (atardecer): John agachado junto a las huellas.
  TT.VNScenes.tracks = { cast: CAST, build: function (cv) { return build(cv, { mood: 'dusk', env: { tracks: true }, cam: [5.8, 1.5, 1.0], cast: {
    Tom: { m: tom, p: [-1.8, 0.4, 0.9] }, John: { m: john, p: [0.6, 0.0, -0.4], crouch: true } } }); } };
  // 3) Tras el jefe (noche): el reloj de arena roto brilla entre las cosas del capitán caído.
  TT.VNScenes.clock = { cast: CAST, build: function (cv) { return build(cv, { mood: 'night', env: { clock: [0.2, -0.9] }, fallen: [2.8, -1.6, 0.4], cam: [6.0, 1.6, 1.0], cast: {
    Tom: { m: tom, p: [-1.9, 0.4, 0.9] }, Mate: { m: friend, p: [-3.3, 0.9, 0.8] }, John: { m: john, p: [2.0, 0.6, -0.9] } } }); } };
  TT.VNForest.scene = build; TT.VNForest.cast = { tom: tom, john: john, friend: friend, CAST: CAST };   // para js/vn_levels.js
})();
// FIN DE ARCHIVO
