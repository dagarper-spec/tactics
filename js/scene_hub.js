// Escena del hub low poly: una aldea pequeña en diorama. Se toca un edificio o a una persona; la lógica de historia es la de siempre (Story, Run, Memories, ShopUI).
window.TT = window.TT || {};
(function () {
  var S = null, Ar = TT.Areas, LH = TT.LPHub;
  function $(id) { return document.getElementById(id); }
  function say(html) { TT.HUD.text(html); }
  var NAMES = { house: 'Casa', smith: 'Herrería', bar: 'Taberna', gate: 'Salida' };

  // Las zonas del pueblo (calle e interiores) se resuelven todas en el hub cuando el estilo low poly está activo.
  TT.Hub = { handles: function (id) { return TT.LP && /^(village|house|shop|bar)$/.test(id || 'village'); } };

  TT.Scenes.add('hub', {
    three: true,
    enter: function (arg) {
      var R = TT.R, A = TT.Audio, C = TT.Cam, L = LH.L, time = 0, busy = false;
      var scene = R.makeScene(); R.use(scene); scene.fog.near = 60; scene.fog.far = 140;
      var sun = scene.userData.sun; sun.position.set(L.center.x + 6, 11, L.center.z + 9); sun.target.position.set(L.center.x, 0, L.center.z);
      if (sun.castShadow) { var sc = sun.shadow.camera; sc.left = sc.bottom = -11; sc.right = sc.top = 11; sc.far = 50; sc.updateProjectionMatrix(); }
      var hub = LH.build(scene), people = [], picks = [], goal = null, trail = [], follower = null, SPEED = 2.6;
      var shadowTex = TT.Sprites.shadow(), shGeo = new THREE.PlaneGeometry(0.95, 0.95), lpShGeo = TT.LPFX.shadowGeo(0.42);
      var shopNpc = Ar.get('shop').npcs[0], barNpcs = Ar.get('bar').npcs, byName = {}; barNpcs.forEach(function (n) { byName[n.name] = n; });

      // Persona: modelo low poly con respiración y giro de cabeza; pick = caja invisible para tocarla.
      function person(type, spot, npc) {
        var ch = TT.LPChar.make(type), g = new THREE.Group(), m = new THREE.Group(), p = { ch: ch, g: g, m: m, npc: npc || null, hop: 0, k: people.length * 1.7 };
        m.add(ch.g); m.rotation.y = spot.yaw; g.add(m);
        var sh = new THREE.Mesh(lpShGeo, TT.LPFX.shadowMat(0.3)); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.03; g.add(sh);
        var hh = 1.4 * ch.scale, pk = new THREE.Mesh(new THREE.BoxGeometry(0.9, hh, 0.9), new THREE.MeshBasicMaterial({ visible: false })); pk.position.y = hh / 2; pk.userData.person = p; g.add(pk);
        g.position.set(spot.x, 0, spot.z); scene.add(g); people.push(p); picks.push(pk); p.pick = pk; p.top = hh + 0.35; return p;
      }
      function drop(p) { scene.remove(p.g); people.splice(people.indexOf(p), 1); picks.splice(picks.indexOf(p.pick), 1); }
      var david = person(TT.Save.flag('armor') ? 'warrior' : 'traveler', L.david, null);
      var smith = person('herrero', L.herrero, shopNpc), inn = person('posadera', L.tabernera, byName.Ann);
      var mates = { archer: person('archer', L.helen, byName.John), mage: person('mage', L.marta, byName.Helen), cleric: person('cleric', L.clara, byName.Martha) };
      var homes = { archer: L.helen, mage: L.marta, cleric: L.clara };
      // Brillo de la casa mientras haya mejoras pendientes: octógono dorado en el suelo y haz de luz que laten (se apagan solos al gastarlas).
      var upMat = new THREE.MeshBasicMaterial({ color: 0xffd25e, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), upG = new THREE.Group();
      var upRing = new THREE.Mesh(new THREE.RingGeometry(1.7, 2.3, 8), upMat), upBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.9, 3.2, 8, 1, true), upMat);
      upRing.rotation.x = -Math.PI / 2; upRing.position.y = 0.07; upBeam.position.y = hub.list.house.top + 1.4; upG.add(upRing, upBeam); upG.position.set(L.house.x, 0, L.house.z); upG.visible = false; scene.add(upG);
      var STOP = TT.HubWalk.STOP;
      Object.keys(hub.list).forEach(function (k) { picks.push(hub.list[k].pick); });
      function dress() { var spot = { x: david.g.position.x, z: david.g.position.z, yaw: david.m.rotation.y }; drop(david); david = person('warrior', spot, null); }   // David se pone la armadura

      var HM = TT.HubMove, at = HM.at, face = HM.face, step = HM.step;
      // David camina hasta el destino y al llegar ejecuta la acción. Tocar otro destino cambia el rumbo.
      function walkTo(key, look, then) { goal = { queue: TT.HubWalk.path(at(david), STOP[key]), look: look, then: then }; }
      // El compañero elegido en la taberna sigue a David; el anterior vuelve a su sitio.
      function companion() {
        var id = TT.Run.active() && TT.Run.cur ? TT.Run.cur().party[1] : null, p = mates[id] || null;
        if (p === follower) return;
        if (follower) { follower.back = TT.HubWalk.path(at(follower), follower.home); }
        follower = p; if (p) { p.back = null; trail = TT.HubWalk.path(at(p), at(david)); }
      }
      Object.keys(mates).forEach(function (id) { mates[id].home = homes[id]; });
      if (TT.Run.active() && TT.Run.cur) { var f0 = mates[TT.Run.cur().party[1]]; if (f0) { f0.g.position.set(L.david.x - 0.75, 0, L.david.z); f0.m.rotation.y = 0; follower = f0; } }

      // Cámara fija de diorama: el encuadre se ajusta al ancho de la pantalla (en vertical hay que alejarse más).
      var oldFov = C.camera.fov, fit = 20;
      function frame() {
        var asp = Math.max(0.3, C.camera.aspect || 0.6), tf = Math.tan(21 * Math.PI / 180);
        fit = Math.max(9.6 / (2 * tf * asp), (13 * Math.sin(0.82) + 3) / (2 * tf));
        C.minDist = fit * 0.55; C.maxDist = fit * 1.15; C.distGoal = Math.min(C.maxDist, Math.max(C.minDist, fit));
      }
      C.camera.fov = 42; C.camera.updateProjectionMatrix(); C.noPan = true; C.pitch = 0.82; C.yaw = C.yawGoal = 0; C.step = 0;
      C.goal.set(L.center.x, 0.5, L.center.z); C.target.copy(C.goal); frame(); C.dist = C.distGoal;
      var lastAsp = C.camera.aspect;

      // Rótulos DOM sobre los edificios; el del objetivo actual brilla.
      var lbl = document.createElement('div'); lbl.id = 'hubLbl'; document.body.appendChild(lbl);
      var labels = {}, v = new THREE.Vector3();
      Object.keys(NAMES).forEach(function (k) { var e = document.createElement('div'); e.textContent = NAMES[k]; lbl.appendChild(e); labels[k] = e; });
      function goalId() { if (!TT.Save.flag('armor')) return 'smith'; if (!TT.Run.active()) return 'bar'; return 'gate'; }
      function hint() {
        return '<b>Aldea del Paso</b><br><span class="dim">Toca un edificio o a una persona.</span>' + (TT.Save.exists() ? '<br><span class="dim">' + TT.Story.goal() + '</span>' : '');
      }
      $('title').textContent = 'Aldea del Paso'; TT.HUD.buttons([]); say(hint());
      if (TT.Save.exists()) TT.Save.flag('area', 'village');
      A.list = false;
      var wakeRes = null, finale = false;
      if (TT.Run.wake) { wakeRes = TT.Run.lastEnd; TT.Run.wake = false; A.playThen('music_defeat', 'music_town'); }
      else if (TT.Run.finale) { finale = true; TT.Run.finale = false; A.playThen('music_victory', 'music_town'); }
      else A.playMusic('music_town', true);
      S = { scene: scene, lbl: lbl, fov: oldFov };

      function after() { busy = false; companion(); say(hint()); }
      // Hablar con una persona: guion de historia, elegir compañero, tienda o su frase.
      function talk(p) {
        var n = p.npc; busy = true; p.hop = 0.4;
        if (!n) return chest();
        if (TT.Save.exists() && n.id && TT.Story.talk(n, after, dress)) return;
        A.play('ui_select');
        if (n.recruit && TT.Run.canPick()) return TT.Story.recruitMenu(n, after);
        if (n.shop) return TT.ShopUI.open(after);
        if (n.tavern) return TT.TavernUI.open(after);
        busy = false; say('<b>' + n.name + '</b><br>' + n.line);
      }
      function chest() { if (TT.Save.exists()) TT.HouseUI.open(after); else after(); }       // la casa: preparar héroes
      function building(id) {
        hub.bump(id); A.play('ui_select');
        var b = hub.list[id], look = id === 'smith' ? at(smith) : id === 'bar' ? at(inn) : { x: b.g.position.x, z: id === 'gate' ? 12 : b.g.position.z };
        walkTo(id, look, function () {
          if (id === 'house') { busy = true; return chest(); }
          if (id === 'smith') return talk(smith);
          if (id === 'bar') return talk(inn);
          var m = TT.Story.exit(); if (m) say('<b>Aldea del Paso</b><br>' + m); else busy = true;     // Story.exit cambia de escena si se puede salir
        });
      }
      // Tocar a alguien: David se acerca primero (salvo que sea él mismo o quien le sigue).
      function approach(p) {
        if (p === david || p === follower) return talk(p);
        if (p === smith || p === inn) return building(p === smith ? 'smith' : 'bar');
        var id = Object.keys(mates).filter(function (k) { return mates[k] === p; })[0];
        if (!id) return talk(p);
        A.play('ui_select'); walkTo(id, at(p), function () { face(p, at(david)); talk(p); });
      }
      var ray = new THREE.Raycaster();
      C.bind($('game'), function (cx, cy) {
        if (busy || TT.Scenes.busy || TT.VN.open || TT.Menu.open || TT.Cine.open) return;
        var r = $('game').getBoundingClientRect();
        ray.setFromCamera({ x: ((cx - r.left) / r.width) * 2 - 1, y: -((cy - r.top) / r.height) * 2 + 1 }, C.camera);
        var h = ray.intersectObjects(picks, false)[0], o = h && h.object;
        if (!o) return;
        if (o.userData.person) return approach(o.userData.person);
        if (o.userData.hub) building(o.userData.hub);
      });

      if (TT.Save.exists()) { busy = true; TT.Story.enter('house', after); }                           // introducción la primera vez
      if (TT.CINE_OFF) { if (wakeRes || finale) after(); } else if (wakeRes) { busy = true; TT.Memories.wake(wakeRes, after); } else if (finale) { busy = true; TT.Memories.finale(after); }

      return function (raw) {
        time += raw;
        if (C.camera.aspect !== lastAsp) { lastAsp = C.camera.aspect; frame(); }
        var dt = Math.min(raw, 0.1), davidMoves = false, mateMoves = null;
        if (goal && !busy && !TT.VN.open && !TT.Menu.open) {
          davidMoves = step(david, goal.queue, SPEED * dt);
          if (!goal.queue.length) { var g = goal; goal = null; face(david, g.look); g.then(); }
        }
        if (follower && HM.follow(follower, david, trail, SPEED * 1.1 * dt)) mateMoves = follower;
        people.forEach(function (p) {                                                                  // reposo: respira, mira alrededor y rebota al ser tocado
          var B = p.ch.P, t = time + p.k, on = (p === david && davidMoves) || p === mateMoves;
          if (p.back) { on = step(p, p.back, SPEED * dt); if (!p.back.length) { p.back = null; p.m.rotation.y = p.home.yaw; } }
          B.body.position.y = 0.34 + Math.sin(t * 2.4) * 0.012; B.head.rotation.y = Math.sin(t * 0.9) * 0.25;
          B.armL.rotation.x = Math.sin(t * 2) * 0.05; B.armR.rotation.x = -Math.sin(t * 2) * 0.05;
          HM.pose(p, on, t);
          if (p.hop > 0) { p.hop -= raw; p.g.position.y = Math.sin(Math.PI * (1 - p.hop / 0.4)) * 0.15; if (p.hop <= 0) p.g.position.y = 0; }
        });
        hub.update(raw, time);
        C.update(raw);
        var up = TT.Save.exists() && TT.Party.pending() > 0; upG.visible = up; if (up) { upMat.opacity = 0.28 + 0.2 * Math.sin(time * 3.2); upRing.scale.setScalar(1 + 0.06 * Math.sin(time * 3.2)); upBeam.rotation.y = time * 0.6; }
        var gid = goalId(), W = window.innerWidth, H = window.innerHeight, pulse = 1 + 0.08 * Math.sin(time * 5);
        Object.keys(labels).forEach(function (k) {
          var b = hub.list[k]; v.set(b.g.position.x + (k === 'smith' ? 0.5 : 0), b.top - 0.05, b.g.position.z).project(C.camera);
          var e = labels[k]; e.style.transform = 'translate(' + ((v.x * 0.5 + 0.5) * W).toFixed(1) + 'px,' + ((-v.y * 0.5 + 0.5) * H).toFixed(1) + 'px) translate(-50%,-100%)' + (k === gid ? ' scale(' + pulse.toFixed(3) + ')' : '');
          e.className = k === gid && TT.Save.exists() ? 'goal' : (k === 'house' && up ? 'up' : '');
        });
      };
    },
    leave: function () {
      if (!S) return;
      var C = TT.Cam; C.camera.fov = S.fov; C.camera.updateProjectionMatrix(); C.minDist = 8; C.maxDist = 26; C.yaw = C.yawGoal = Math.PI / 4; C.step = 0;
      if (S.lbl.parentNode) S.lbl.parentNode.removeChild(S.lbl);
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
