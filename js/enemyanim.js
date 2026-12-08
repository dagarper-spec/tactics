// Animaciones de los enemigos del ejército (laboratorio del usuario): soldado y capitán (tajo), ballestero (disparo de virote), mago (rayo de ceniza) y caída.
// Mismo motor de poses por canales que Tom (js/tomanim.js). Los proyectiles vuelan hasta el objetivo y sus impactos salen en el mundo. Solo vista.
// make(scene, view) -> { start(id, aimPos), die(), cancel(), update(dt, time), active }. El daño y los números los sigue poniendo TT.PlayFX.
window.TT = window.TT || {};
(function () {
  var CHN = ['hy', 'hz', 'hrx', 'hry', 'urx', 'ury', 'urz', 'hdx', 'hdy', 'hdz', 'alx', 'alz', 'arx', 'arz', 'elx', 'erx', 'lgl', 'lgr', 'kl', 'kr', 'anl', 'anr', 'wx', 'wz'];
  function clamp(x) { return Math.min(1, Math.max(0, x)); }
  // Postura base del arma (rotación x) y estela (punta..empuñadura sobre la hoja).
  var BASE = { soldier: -1.2, captain: -1.2, crossbow: 0.25, sorcerer: 0 };
  var TRAIL = { soldier: [-0.9, -0.25], captain: [-1.2, -0.4] };
  var SKILL = { soldier: ['stab'], captain: ['cleave'], crossbow: ['bolt'], sorcerer: ['dark', 'blaze'] };
  var FLY = { crossbow: 0.25, sorcerer: 0.5 };                      // segundos que tarda el proyectil en llegar
  var FIRE = { soldier: 0.43, captain: 0.6, crossbow: 0.43, sorcerer: 0.8 };   // momento del golpe o del disparo

  var STAB = [{ d: 0.32, p: { arx: -2.5, erx: -0.7, ury: -0.45, urx: -0.05, hy: -0.08, lgl: -0.3, kl: 0.35, lgr: 0.3, kr: 0.35, anl: 0.1, alx: -0.15 } },
    { d: 0.13, e: 'in', p: { arx: -0.2, erx: -0.25, ury: 0.45, urx: 0.18, hy: -0.15, hz: 0.3, lgl: -0.7, kl: 0.7, anl: -0.1, lgr: 0.5, kr: 0.25, anr: -0.2, alx: -0.5 } },
    { d: 0.35, e: 'out', p: { arx: 0.05, erx: -0.15, ury: 0.3, urx: 0.12, hy: -0.12, hz: 0.35, lgl: -0.65, kl: 0.65, lgr: 0.45, kr: 0.2, alx: -0.3 } }, { d: 0.45, p: {} }];
  var CLEAVE = [{ d: 0.45, p: { arx: -2.9, erx: -0.4, ury: -0.35, urx: -0.25, hy: -0.1, lgl: -0.3, kl: 0.4, lgr: 0.3, kr: 0.4, hdx: -0.15 } },
    { d: 0.15, e: 'in', p: { arx: -0.1, erx: -0.2, ury: 0.2, urx: 0.35, hy: -0.2, hz: 0.4, lgl: -0.8, kl: 0.8, lgr: 0.5, kr: 0.3 } },
    { d: 0.4, e: 'out', p: { arx: 0.05, erx: -0.15, urx: 0.3, hy: -0.18, hz: 0.4, lgl: -0.75, kl: 0.75, lgr: 0.45, kr: 0.25 } }, { d: 0.5, p: {} }];
  var AIM = [{ d: 0.4, p: { wx: 0, hdz: -0.1, urx: -0.04, hy: -0.05, lgl: -0.15, lgr: 0.2, kl: 0.15, kr: 0.25, ury: -0.1 } },
    { d: 0.08, e: 'in', p: { wx: -0.05, wz: -0.07, urx: -0.12, hdz: -0.1, hdx: -0.05, hy: -0.05, lgl: -0.15, lgr: 0.2, kl: 0.15, kr: 0.25, ury: -0.1 } },
    { d: 0.25, e: 'out', p: { wx: 0.1, wz: -0.02, urx: -0.06, hy: -0.04, lgl: -0.1, lgr: 0.15, kl: 0.1, kr: 0.2 } }, { d: 0.5, p: { wx: 0.55, hdx: 0.35, urx: 0.1, hy: -0.04 } }, { d: 0.4, p: {} }];
  var RAY = [{ d: 0.45, p: { arx: -1.2, erx: -0.4, wx: -0.9, alx: -1.1, hy: -0.04, urx: -0.12, hdx: -0.12, lgl: 0.15, lgr: -0.2, kl: 0.2, kr: 0.2 } },
    { d: 0.35, p: { arx: -1.35, erx: -0.5, wx: -1, alx: -1.3, urx: -0.22, hdx: -0.2, hy: -0.06, lgl: 0.15, lgr: -0.2, kl: 0.2, kr: 0.2 } },
    { d: 0.12, e: 'in', p: { arx: -1.1, erx: -0.2, wx: -0.6, alx: -1.45, urx: 0.2, hdx: 0.1, hz: 0.15, lgl: -0.4, kl: 0.3, lgr: 0.25 } },
    { d: 0.35, e: 'out', p: { arx: -1, wx: -0.5, alx: -1.3, urx: 0.12, hz: 0.15, lgl: -0.35, kl: 0.25, lgr: 0.2 } }, { d: 0.5, p: {} }];
  var ANIM = { soldier: { keys: STAB, ev: [[0.3, 'trailOn'], [0.43, 'hit'], [0.76, 'trailOff']] },
    captain: { keys: CLEAVE, ev: [[0.42, 'trailOn'], [0.6, 'smash'], [0.9, 'trailOff']] },
    crossbow: { keys: AIM, ev: [[0.43, 'bolt']] },
    sorcerer: { keys: RAY, ev: [[0.01, 'charge'], [0.2, 'ring'], [0.8, 'orb']] } };

  function total(keys) { var t = 0; keys.forEach(function (k) { t += k.d; }); return t; }

  TT.EnemyAnim = {
    live: false,                                                   // lo activa la vista 3D de batalla
    has: function (type, id) { return !!ANIM[type] && (!id || SKILL[type].indexOf(id) >= 0); },
    // Cuándo se ven los números de daño: golpe, o disparo + vuelo del proyectil.
    delay: function (type) { return FIRE[type] + (FLY[type] || 0); },
    dur: function (type) { return total(ANIM[type].keys) + 0.4; },

    make: function (scene, view) {
      var T = THREE, V = T.Vector3, r = view.ch.raw, ks = view.ch.ks, ch = view.ch.g, type = view.u.type, base = BASE[type], z0 = r.arma.position.z;
      TT.EnemyAnim.live = true;
      var A = { busy: false }, act = null, hold = null, P = {}, tgt = new V(), hasT = false, fl = null, charging = false, pw = new V();
      var sh = scene.userData.enemyFx || (scene.userData.enemyFx = TT.TomFX.make(scene, view, true)), fx = sh;   // un solo juego de partículas compartido (los turnos son seguidos)
      var shot = null;                                                   // proyectil propio, reutilizado en cada disparo
      if (type === 'crossbow') { shot = new T.Mesh(new T.BoxGeometry(0.03, 0.03, 0.5), new T.MeshBasicMaterial({ color: 0xd8dce4 })); }
      if (type === 'sorcerer') { shot = new T.Mesh(new T.IcosahedronGeometry(0.17, 0), new T.MeshBasicMaterial({ color: 0xff6a3a })); }
      if (shot) { shot.visible = false; scene.add(shot); }
      function zero() { var o = {}; CHN.forEach(function (c) { o[c] = 0; }); o.wx = base; return o; }
      function fwd() { return [Math.sin(view.yaw), Math.cos(view.yaw)]; }
      function ahead(d) { var f = fwd(); return [view.pos.x + f[0] * d, view.pos.z + f[1] * d]; }
      function tip(l) { return r.arma.localToWorld(pw.set(0, l, 0)).clone(); }

      // Aplica los canales a los pivotes originales (lados del usuario); hy/hz del modelo -> unidades del juego.
      function apply(p) {
        ch.position.set(0, p.hy * ks, p.hz * ks); ch.rotation.set(p.hrx, p.hry, 0); r.upper.rotation.set(p.urx, p.ury, p.urz); r.head.rotation.set(p.hdx, p.hdy, p.hdz);
        r.armL.rotation.set(p.alx, 0, p.alz); r.armR.rotation.set(p.arx, 0, p.arz); r.elbowL.rotation.x = p.elx; r.elbowR.rotation.x = p.erx;
        r.legL.rotation.x = p.lgl; r.legR.rotation.x = p.lgr; r.kneeL.rotation.x = p.kl; r.kneeR.rotation.x = p.kr; r.ankleL.rotation.x = p.anl; r.ankleR.rotation.x = p.anr;
        r.arma.rotation.x = p.wx; r.arma.position.z = z0 + p.wz;
      }
      function rest() { hold = null; ch.position.set(0, 0, 0); ch.rotation.set(0, 0, 0); r.upper.rotation.set(0, 0, 0); r.arma.rotation.x = base; r.arma.position.z = z0; if (r.orbe) r.orbe.scale.setScalar(1); charging = false; }

      // Lanza el proyectil desde el arma hasta el objetivo (o 4 casillas al frente si no hay).
      function launch(from, dur) {
        if (!hasT) { var a = ahead(4); tgt.set(a[0], view.pos.y + 0.9, a[1]); }
        fl = { a: from, b: tgt.clone(), t: 0, dur: dur }; shot.position.copy(from); shot.lookAt(fl.b); shot.visible = true;
      }
      var EV = {
        trailOn: function () { fx.bind(r, 'arma', TRAIL[type][0], TRAIL[type][1]); fx.estela(true); }, trailOff: function () { fx.estela(false); },
        hit: function () { var a = ahead(0.8); fx.sparks(a[0], view.pos.y + 1, a[1], 14, 3.4, 0xffb08a); fx.dust(a[0], a[1], 10, 2, 0xb8a98a, 0.4); fx.ring({ x: a[0], y: view.pos.y + 1.1, z: a[1], vert: true, s0: 0.2, s1: 1.3, dur: 0.3, color: 0xffa890 }); },
        smash: function () { var a = ahead(0.9); fx.ring({ x: a[0], y: view.pos.y + 0.05, z: a[1], s0: 0.3, s1: 2.6, dur: 0.5, color: 0xff8a6a }); fx.ring({ x: a[0], y: view.pos.y + 0.05, z: a[1], s0: 0.2, s1: 1.8, dur: 0.4, delay: 0.07, color: 0xe8d8b0 });
          fx.dust(a[0], a[1], 30, 3.6, 0xb8a98a, 0.5); fx.sparks(a[0], view.pos.y + 0.3, a[1], 16, 3.5, 0xffb08a); },
        bolt: function () { var p = r.arma.localToWorld(pw.set(0, 0.045, 0.5)).clone(); fx.sparks(p.x, p.y, p.z, 12, 3, 0xffe9b0); launch(p, FLY.crossbow); fl.kind = 'bolt'; },
        charge: function () { charging = true; },
        ring: function () { fx.ring({ x: view.pos.x, y: view.pos.y + 0.05, z: view.pos.z, s0: 0.4, s1: 1.2, dur: 0.9, color: 0xff5a3a }); },
        orb: function () { charging = false; var p = tip(1.5); fx.ring({ x: p.x, y: p.y, z: p.z, vert: true, s0: 0.2, s1: 1, dur: 0.3, color: 0xffb08a }); launch(p, FLY.sorcerer); fl.kind = 'orb'; },
        dust: function () { var a = ahead(-0.9); fx.dust(a[0], a[1], 26, 2.6, 0xa89a7a, 0.6); fx.ring({ x: a[0], y: view.pos.y + 0.05, z: a[1], s0: 0.3, s1: 2, dur: 0.6, color: 0xa89a7a }); }
      };
      function impact(f) {
        var b = f.b; shot.visible = false;
        if (f.kind === 'bolt') { fx.sparks(b.x, b.y, b.z, 10, 2.6, 0xffe0b0); fx.dust(b.x, b.z, 8, 1.4, 0xb8a98a, 0.3); return; }
        fx.ring({ x: b.x, y: b.y, z: b.z, vert: true, s0: 0.3, s1: 2, dur: 0.45, color: 0xff8a5a }); fx.ring({ x: b.x, y: view.pos.y + 0.05, z: b.z, s0: 0.3, s1: 2.4, dur: 0.5, color: 0xff6a3a });
        fx.sparks(b.x, b.y, b.z, 30, 4.2, 0xff9a6a); fx.dust(b.x, b.z, 20, 3, 0x8a6a5a, 0.5);
      }
      function begin(keys, ev, hold_) { P = zero(); act = { keys: keys, hold: hold_, t: 0, poses: keys.map(function (k) { return Object.assign(zero(), k.p); }), from: zero(), ev: ev.map(function (e) { return { t: e[0], fn: EV[e[1]], done: false }; }) }; A.busy = true; }

      // Empieza el ataque; aimPos = posición del objetivo en el mundo (opcional).
      A.start = function (id, aimPos) { hasT = !!aimPos; if (aimPos) tgt.copy(aimPos); fx.clear(); var d = ANIM[type]; begin(d.keys, d.ev, false); };
      A.cancel = function () { act = null; A.busy = false; fx.clear(); rest(); };
      // Morir: cae de espaldas y se queda en el suelo (misma caída que Tom).
      A.die = function () { var d = TT.TomAnim.death; fx.estela(false); charging = false; if (r.orbe) r.orbe.scale.setScalar(1); begin(d.keys, d.ev, true); };
      A.update = function (dt, time) {
        if (sh.last !== time) { sh.last = time; sh.update(dt, time); }
        if (fl) {                                                        // vuelo del proyectil
          fl.t += dt; var u = clamp(fl.t / fl.dur); shot.position.lerpVectors(fl.a, fl.b, u); if (fl.kind === 'orb') shot.position.y += Math.sin(Math.PI * u) * 0.3;
          fx.puff(shot.position.x, shot.position.y, shot.position.z, 0, 0.1, 0, 0.35, fl.kind === 'orb' ? 0.22 : 0.12, fl.kind === 'orb' ? 0xff7a4a : 0xffe9c0);
          if (u >= 1) { impact(fl); fl = null; }
        }
        if (charging) {                                                  // el orbe se carga: destellos y pulso
          var p = tip(1.5), q = Math.random; fx.puff(p.x + (q() - 0.5) * 0.7, p.y + (q() - 0.5) * 0.7, p.z + (q() - 0.5) * 0.7, 0, 0, 0, 0.35, 0.14, 0xff7a4a); if (r.orbe) r.orbe.scale.setScalar(1 + 0.35 * Math.sin(time * 20));
        }
        if (!act) { if (hold) apply(hold); return; }
        var k = act.keys, a = act; a.t += dt;
        var acc = 0, i = 0; for (; i < k.length; i++) { if (a.t < acc + k[i].d) break; acc += k[i].d; }
        a.ev.forEach(function (e) { if (!e.done && a.t >= e.t) { e.done = true; e.fn(); } });
        if (i >= k.length) { if (a.hold) { hold = a.poses[k.length - 1]; act = null; apply(hold); return; } act = null; A.busy = false; rest(); fx.estela(false); return; }
        var prev = i ? a.poses[i - 1] : a.from, nxt = a.poses[i], u2 = (TT.TomAnim.EASE[k[i].e] || TT.TomAnim.EASE.io)((a.t - acc) / k[i].d);
        CHN.forEach(function (c) { P[c] = prev[c] + (nxt[c] - prev[c]) * u2; }); apply(P);
      };
      Object.defineProperty(A, 'active', { get: function () { return !!act; } });
      rest();
      return A;
    }
  };
})();
// FIN DE ARCHIVO
