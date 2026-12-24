// Escena del mapa de la run en 3D low poly: el grupo camina por un camino de diorama; se tocan los nodos disponibles. Misma lógica que scene_map (Run, RunMap).
window.TT = window.TT || {};
(function () {
  var S = null, LM = TT.LPMap, K = TT.LPHub.kit;
  function $(id) { return document.getElementById(id); }
  var NAME = { shop: 'Carro del herrero', inn: 'Cabaña', camp: 'Hoguera', boss: 'Jefe' };

  TT.Scenes.add('map3d', {
    three: true,
    enter: function () {
      var run = TT.Run.cur(); if (!run) return TT.Scenes.go('area', { id: 'village' }, true);
      if (!run.map) { run.map = TT.RunMap.gen((Math.random() * 4294967296) >>> 0, run.level); TT.Run.save(); }
      var note = TT.Run.toast; TT.Run.toast = '';
      if (run.pending) { run.pending = null; TT.Run.save(); }                            // batalla sin terminar (recarga): se sigue en el mapa tras la última batalla
      var hadJohn = run.party.indexOf('archer') >= 0, joiner = null;
      if (TT.Story && TT.Story.runStart) setTimeout(function () { TT.Story.runStart(function () { if (!hadJohn && TT.Run.party().indexOf('archer') >= 0) joiner = { t: 0 }; }); }, 500);   // nivel 1: John se une al grupo (con su escena la primera vez) y llega andando
      var R = TT.R, A = TT.Audio, C = TT.Cam, F = run.map.floors, m = run.map, time = 0, busy = false, move = null, oldPan = C.pan, oldFov = C.camera.fov;
      var scene = R.makeScene(); R.use(scene); scene.fog.near = 60; scene.fog.far = 140;
      if (run.level === 'grave' || run.level === 'cavern' || run.level === 'tower') { var cvn = run.level === 'cavern', twr = run.level === 'tower';                                              // cementerio: noche fría, niebla cercana y luces tenues azuladas
        var bgc = twr ? 0x0b0910 : cvn ? 0x060d12 : 0x0a0d16; scene.background = new THREE.Color(bgc); scene.fog.color = new THREE.Color(bgc); scene.fog.near = 22; scene.fog.far = 58;
        scene.traverse(function (o) { if (o.isAmbientLight) { o.color = new THREE.Color(twr ? 0xb09a8a : cvn ? 0x5f9aa8 : 0x7684b4); o.intensity = twr ? 0.75 : 0.85; } });
        if (scene.userData.sun) { scene.userData.sun.color = new THREE.Color(0x8ea2d8); scene.userData.sun.intensity = 0.6; }
      }
      var sun = scene.userData.sun; if (sun.castShadow) { var sc = sun.shadow.camera; sc.left = sc.bottom = -17; sc.right = sc.top = 17; sc.far = 50; sc.updateProjectionMatrix(); }
      LM.level = (TT.Run.cur() || {}).level || 'forest'; var wg = LM.world(scene, F), decoFl = (wg.userData.deco && wg.userData.deco.userData.flames) || [], decoLt = (wg.userData.deco && wg.userData.deco.userData.lights) || [], flow = (wg.userData.deco && wg.userData.deco.userData.flow) || [], water = wg.userData.water;
      var dyn = new THREE.Group(); scene.add(dyn);
      var token = new THREE.Group(), people = [], groups = []; scene.add(token);
      // El grupo viaja junto: hasta 4 héroes en fila.
      var TW = LM.level === 'tower', party = TT.Run.party(); if (TW && party.length > 3) party = party.slice(0, 1);   // en la torre, si son muchos solo se ve a Tom
      party.forEach(function (id, i) {
        var ch = TT.LPChar.make(TW && id === 'warrior' ? 'traveler' : id), g = new THREE.Group(); g.add(ch.g); g.position.set((i - (party.length - 1) / 2) * 0.55, 0, (i % 2) * 0.25); g.scale.setScalar(TW ? 1.3 : 0.85); g.rotation.y = Math.PI; token.add(g); people.push(ch); groups.push(g);
      });
      var here = run.node ? LM.pos(m.nodes[run.node]) : { x: 0, y: 0, z: 3 }; token.position.set(here.x, (here.y || 0) + 0.14, here.z + (run.node ? 0.9 : 0));
      var oldZ = function (z) { return Math.max(LM.zEnd(F) + 7, Math.min(3, z)); };

      // Cámara: fija en diorama, arrastre vertical para recorrer el mapa.
      C.camera.fov = TW ? 66 : 40; C.camera.updateProjectionMatrix(); C.noPan = true; C.pitch = TW ? 0.25 : 1.0; C.yaw = C.yawGoal = 0; C.step = 0;
      var lastAsp = 0;
      function frame() {
        var asp = Math.max(0.3, C.camera.aspect || 0.6), tf = Math.tan((TW ? 33 : 20) * Math.PI / 180), fit = Math.max((TW ? 7.9 : 8.6) / (2 * tf * asp), (TW ? 9 : 16) / (2 * tf));   // en pantallas anchas (PC) se encuadra también por altura
        C.minDist = fit * 0.6; C.maxDist = fit * 1.3; C.distGoal = Math.min(C.maxDist, Math.max(C.minDist, fit)); lastAsp = C.camera.aspect;
      }
      frame(); C.dist = C.distGoal;
      C.pan = TW ? function () {} : function (dx, dy) { var k = (2 * C.dist * Math.tan(C.camera.fov * Math.PI / 360)) / C.viewH / Math.sin(C.pitch); C.goal.z = oldZ(C.goal.z - dy * k); };
      var av0 = TT.RunMap.avail(run), zf = av0.length ? LM.pos(av0[0]).z : here.z, yf = av0.length ? LM.pos(av0[0]).y || 0 : here.y || 0;
      if (!TW) C.goal.set(0, 0.4, oldZ(zf - 1.5)); C.target.copy(C.goal);
      var curStage = 0;
      function stageOf() { var av = TT.RunMap.avail(run); return av.length ? av[0].floor : run.node ? m.nodes[run.node].floor : 1; }
      function showStage(f) {                                                                      // torre: solo se ve el rellano actual; el grupo llega subiendo la escalera
        var fg = wg.userData.fg, k, ta = LM.towerAim(f), pts = LM.towerArrive(f), len = 0; curStage = f;
        if (wg.userData.build) wg.userData.build(f); for (k in fg) fg[k].visible = +k === f;
        C.goal.set(ta.x, ta.y, ta.z); if (!move) C.target.copy(C.goal); token.position.copy(pts[0]);
        for (k = 1; k < pts.length; k++) len += pts[k].distanceTo(pts[k - 1]);
        busy = true; move = { pts: pts, len: len, speed: 3.2, d: 0, n: null };
      }

      // Interfaz DOM: mensaje, oro y grupo arriba; rótulos sobre los nodos disponibles.
      var hud = document.createElement('div'); hud.id = 'm3'; hud.innerHTML = '<div id="m3Msg"></div><div id="m3Sub"></div>'; document.body.appendChild(hud);
      var lbl = document.createElement('div'); lbl.id = 'hubLbl'; document.body.appendChild(lbl);
      $('title').textContent = { road2: 'El bosque', grave: 'El cementerio', cavern: 'La caverna', tower: 'La torre' }[LM.level] || 'El camino'; TT.HUD.buttons([]); A.list = false; A.playMusic('music_town', true); if (A.preloadLevel) A.preloadLevel(); if (A.levelAmbient) A.levelAmbient();
      var labels = [], motes = [], flames = [], smokes = [], v = new THREE.Vector3(), picks = [];

      // Reconstruye caminos y maquetas según el estado actual de la run.
      function refresh() {
        run = TT.Run.cur(); dyn.children.slice().forEach(function (c) { dyn.remove(c); }); lbl.innerHTML = ''; labels = []; motes = []; flames = []; smokes = []; picks = [];
        var av = TT.RunMap.avail(run).map(function (n) { return n.id; }), id, n, dirt = 0xc9a46a, sfNow = TW ? stageOf() : 0;
        function at(n) { return LM.pos(n); }
        var segs = [];
        for (id in m.nodes) {
          n = m.nodes[id]; var p = at(n);
          if (TW && n.floor !== sfNow) continue;
          if (n.floor === 1) segs.push([{ x: 0, z: 3 }, p, id.length * 5 + 1]);   // sin caminos de tierra: solo un caminito sutil de piedras entre estaciones
          n.next.forEach(function (nx) { var q = at(m.nodes[nx]), hot = run.node === id && av.indexOf(nx) >= 0, past = n.floor < run.floor, vv = LM.via(p, q); for (var vi = 0; vi < vv.length - 1; vi++) { segs.push([vv[vi], vv[vi + 1], id.length * 7 + nx.length + vi]); } });
        }
        if (LM.stonePath && !TW) LM.stonePath(dyn, segs);
        for (id in m.nodes) {
          if (TW && m.nodes[id].floor !== sfNow) continue;
          n = m.nodes[id]; var q = at(n), isAv = av.indexOf(id) >= 0, past = n.floor < run.floor || (run.node && n.floor === run.floor && run.node !== id);
          var big = n.type === 'boss', pr = LM.prop(n.type, isAv ? 'av' : past ? 'past' : '', n); pr.g.position.set(q.x, q.y || 0, q.z); pr.g.rotation.y = q.ry || 0; if (past && !TW) pr.p.scale.setScalar(0.85); dyn.add(pr.g);
          if (pr.flame) flames.push(pr.flame); if (pr.flames) pr.flames.forEach(function (f) { flames.push(f); }); if (pr.smoke) smokes.push(pr.smoke);
          var pk = new THREE.Mesh(new THREE.BoxGeometry(TW ? 2.2 : 1.8, TW ? 3 : 1.6, 1.8), new THREE.MeshBasicMaterial({ visible: false })); pk.position.set(q.x, (q.y || 0) + (TW ? 1.4 : 0.8), q.z); pk.rotation.y = q.ry || 0; pk.userData.node = id; dyn.add(pk);
          if (!isAv && run.node === id && /^(camp|inn|shop)$/.test(n.type)) picks.push(pk);   // la estación donde estás se puede volver a abrir (hoguera, cabaña, carro)
          if (isAv) {
            picks.push(pk);
            for (var mi = 0; mi < 4; mi++) { var mo = K.put(pr.g, K.geo('mote', function () { return new THREE.IcosahedronGeometry(0.045, 0); }), 0xffe08a, 0, 1, 0, 0xffc040); mo.castShadow = false; motes.push({ m: mo, ph: mi * 1.57 + n.floor, r: (big ? 1.5 : 0.85) + (mi % 2) * 0.25 }); }   // luciérnagas: marca discreta de «disponible»
            if (NAME[n.type] && !TW) { var e = document.createElement('div'); e.textContent = NAME[n.type]; lbl.appendChild(e); labels.push({ e: e, x: q.x, z: q.z, h: (q.y || 0) + (n.type === 'boss' ? 3.3 : 1.7) }); }   // los demás nodos no revelan lo que son
          }
        }
        $('m3Msg').textContent = note || (run.node ? 'Piso ' + run.floor + ' de ' + F : 'Elige tu primer camino');
        if (TW && stageOf() !== curStage) showStage(stageOf());
        $('m3Sub').textContent = TT.Run.gold() + ' monedas · ' + TT.Run.party().map(function (i) { return TT.Party.get(i).name; }).join(' · ');
      }
      function pick(id) {
        if (id === run.node && /^(camp|inn|shop)$/.test(m.nodes[id].type)) { A.play('ui_confirm'); TT.Run.onNode(m.nodes[id]); return; }
        var n = TT.RunMap.choose(run, id); if (!n) return;
        A.play('ui_confirm'); busy = true; var q = LM.pos(n);
        var pts = [token.position.clone(), TW ? LM.towerFront(n) : new THREE.Vector3(q.x, (q.y || 0) + 0.14, q.z + 0.9)], len = 0, k;
        for (k = 1; k < pts.length; k++) len += pts[k].distanceTo(pts[k - 1]);
        move = { pts: pts, len: len, speed: TW ? 2.5 : len / 0.9, d: 0, n: n };
        if (!TW) C.goal.set(0, 0.4, oldZ(q.z - 1.5));
      }
      var ray = new THREE.Raycaster();
      C.bind($('game'), function (cx, cy) {
        if (busy || TT.Scenes.busy || TT.Menu.open || TT.VN.open || TT.Cine.open) return;
        var r = $('game').getBoundingClientRect();
        ray.setFromCamera({ x: ((cx - r.left) / r.width) * 2 - 1, y: -((cy - r.top) / r.height) * 2 + 1 }, C.camera);
        var h = ray.intersectObjects(picks, false)[0]; if (h) pick(h.object.userData.node);
      });
      S = { scene: scene, hud: hud, lbl: lbl, pan: oldPan, fov: oldFov };
      refresh();

      return function (raw) {
        time += raw;
        if (joiner && !joiner.g) { var jc = TT.LPChar.make('archer'), jg = new THREE.Group(); jg.add(jc.g); jg.scale.setScalar(0.85); token.add(jg); joiner.g = jg; joiner.c = jc; joiner.from = [3.2, 2.6]; joiner.n = groups.length + 1; joiner.x0 = groups.map(function (g) { return g.position.x; }); people.push(jc); }
        if (joiner && joiner.g && joiner.t < 1) {                                                   // John llega andando desde un lado y el grupo se recoloca
          joiner.t = Math.min(1, joiner.t + raw / 2.6); var u = joiner.t, e = u * (2 - u), n3 = joiner.n, sx = (n3 - 1 - (n3 - 1) / 2) * 0.55, jx = joiner.from[0] + (sx - joiner.from[0]) * e, jz = joiner.from[1] + (0.25 - joiner.from[1]) * e;
          joiner.g.position.set(jx, 0, jz); joiner.g.rotation.y = u < 1 ? Math.atan2(sx - joiner.from[0], 0.25 - joiner.from[1]) : 0;
          groups.forEach(function (g, i) { g.position.x = joiner.x0[i] + ((i - (n3 - 1) / 2) * 0.55 - joiner.x0[i]) * e; });
        }
        if (C.camera.aspect !== lastAsp) frame();
        if (move) {                                                                                  // el grupo camina hasta el nodo y entonces se resuelve
          move.d = Math.min(move.len, move.d + raw * move.speed); var rem = move.d, sg = 1; while (sg < move.pts.length - 1 && rem > move.pts[sg].distanceTo(move.pts[sg - 1])) { rem -= move.pts[sg].distanceTo(move.pts[sg - 1]); sg++; }
          { var hd = Math.atan2(move.pts[sg].x - move.pts[sg - 1].x, move.pts[sg].z - move.pts[sg - 1].z); token.children.forEach(function (c) { var dd = hd - c.rotation.y; dd = Math.atan2(Math.sin(dd), Math.cos(dd)); c.rotation.y += dd * Math.min(1, raw * 10); }); }
          token.position.lerpVectors(move.pts[sg - 1], move.pts[sg], Math.min(1, rem / Math.max(0.001, move.pts[sg].distanceTo(move.pts[sg - 1])))); token.position.y += Math.abs(Math.sin(move.d * 4)) * 0.06; move.t = move.len ? move.d / move.len : 1;
          people.forEach(function (c, i) { var sw = Math.sin(time * 12 + i); c.P.legL.rotation.x = sw * 0.7; c.P.legR.rotation.x = -sw * 0.7; });
          if (move.t >= 1) { var n = move.n; token.position.copy(move.pts[move.pts.length - 1]); move = null; token.children.forEach(function (c) { c.rotation.y = Math.PI; }); if (!n) { busy = false; return; } note = TT.Run.onNode(n); if (note === null) { note = ''; return; } busy = false; refresh(); }
        } else people.forEach(function (c, i) { if (joiner && joiner.g && joiner.t < 1 && c === joiner.c) { var sw2 = Math.sin(time * 12); c.P.legL.rotation.x = sw2 * 0.7; c.P.legR.rotation.x = -sw2 * 0.7; return; } c.P.legL.rotation.x = c.P.legR.rotation.x = 0; c.P.body.position.y = 0.34 + Math.sin(time * 2.4 + i) * 0.012; });
        sun.target.position.set(C.target.x, 0, C.target.z); sun.position.set(C.target.x + 6, 11, C.target.z + 9);
        motes.forEach(function (o) { var a = time * 0.8 + o.ph; o.m.position.set(Math.cos(a) * o.r, 0.7 + 0.35 * Math.sin(time * 1.6 + o.ph * 2), Math.sin(a) * o.r); });
        flow.forEach(function (o, i) { o.m.position.x = ((o.x0 + time * o.sp) % 26) - 13; o.m.scale.z = 0.8 + 0.4 * Math.sin(time * 2 + i); });   // el río corre
        if (water && water.material) water.material.emissiveIntensity = 0.8 + 0.25 * Math.sin(time * 1.3);
        decoLt.forEach(function (l, i) { l.intensity = l.userData.i0 * (0.88 + 0.12 * Math.sin(time * 9 + i * 2) + 0.05 * Math.sin(time * 23 + i)); });
        decoFl.forEach(function (f, i) { var kk = 1 + 0.2 * Math.sin(time * 12 + i * 2) + 0.08 * Math.sin(time * 27 + i); f.scale.set(kk, 1.1 - (kk - 1) * 1.2, kk); });
        flames.forEach(function (f, i) { f.children.forEach(function (t, j) { var w = time * (8 + j * 2.1) + i * 3 + j * 1.9; t.scale.set(1 + 0.12 * Math.sin(w * 1.3), 1 + 0.32 * Math.sin(w) + 0.12 * Math.sin(w * 2.7), 1 + 0.12 * Math.sin(w * 1.3)); t.rotation.z = -(t.userData.tz || 0) + 0.14 * Math.sin(w * 0.7); }); });   // lenguas que bailan
        smokes.forEach(function (sm, i) { sm.p.forEach(function (q) { var u = (time * 0.3 + q.ph) % 1, k = Math.max(0.02, Math.sin(Math.PI * u) * (0.45 + u * 1.1)); q.m.position.set(sm.x + u * 0.5 + 0.08 * Math.sin(time * 1.5 + q.ph * 9 + i), sm.y + u * 1.5, sm.z + 0.05 * Math.sin(time + q.ph * 7)); q.m.scale.setScalar(k); }); });
        C.update(raw);
        var W = window.innerWidth, H = window.innerHeight;
        labels.forEach(function (l) { v.set(l.x, l.h, l.z).project(C.camera); l.e.style.transform = 'translate(' + ((v.x * 0.5 + 0.5) * W).toFixed(1) + 'px,' + ((-v.y * 0.5 + 0.5) * H).toFixed(1) + 'px) translate(-50%,-100%)'; l.e.className = 'goal'; });
      };
    },
    leave: function () {
      if (!S) return;
      var C = TT.Cam; C.pan = S.pan; C.camera.fov = S.fov; C.camera.updateProjectionMatrix(); C.minDist = 8; C.maxDist = 26; C.yaw = C.yawGoal = Math.PI / 4; C.step = 0;
      [S.hud, S.lbl].forEach(function (e) { if (e.parentNode) e.parentNode.removeChild(e); });
      S.scene.traverse(function (o) {
        if (o.geometry) o.geometry.dispose();
        var ms = o.material ? (o.material.length ? o.material : [o.material]) : [];
        ms.forEach(function (m) { if (m.map && !m.map.__keep) m.map.dispose(); m.dispose(); });
      });
      S = null;
    }
  });
})();
// FIN DE ARCHIVO
