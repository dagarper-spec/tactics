// Habilidades de John (arquero) con la ropa de batalla de js/lpm_jhon.js: disparo, tiro certero, lluvia de flechas y retirada. Solo vista.
// Posturas calculadas con cinemática inversa para que la mano de la cuerda llegue a la flecha. Arquero de lado, arco en la mano izquierda con el brazo extendido.
// Canales (los que no se nombran vuelven al reposo): pivotes de Tom + giro del brazo (aly/ary), orientación del arco en el torso (wy guiñada, wx cabeceo),
// dr = tensado de la cuerda y aw = peso del giro hacia el objetivo. make(scene, view) -> { start(id, aimPos), die(), cancel(), rest(), update(dt, time), active }.
// El daño y los números los sigue poniendo TT.PlayFX; la retirada solo hace el salto: vuelve a su casilla (el movimiento real lo decide el juego).
window.TT = window.TT || {};
(function () {
  var LUZ = 0xfff0b0, AMBAR = 0xffd36a;
  function clamp(x) { return Math.min(1, Math.max(0, x)); }
  function wrap(a) { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; }

  var CHN = TT.JohnData.CHN, D = TT.JohnData.D, HIT = TT.JohnData.HIT, FLY = TT.JohnData.FLY;
  TT.JohnAnim = {
    live: false,
    has: function (id) { return !!D[id]; },
    delay: function (id) { return HIT[id]; },
    dur: function (id) { return D[id].total + 0.4; },
    make: function (scene, view) {
      var T = THREE, V = T.Vector3, r = view.ch.raw, ks = view.ch.ks, ch = view.ch.g, EASE = TT.TomAnim.EASE;
      TT.JohnAnim.live = true;
      var fx = scene.userData.enemyFx || (scene.userData.enemyFx = TT.TomFX.make(scene, view, true));
      var lt = TT.FXTier.light(scene), tier = 1, K = 1, E = { busy: false }, act = null, hold = null, P = {}, tgt = new V(), hasT = false, yawOff = 0, hide = false, charging = false, pw = new V(), pd = new V(), kind = 'shot', rainQ = [];
      CHN.forEach(function (c) { P[c] = 0; });
      r.armL.rotation.order = r.armR.rotation.order = 'XZY';           // giro del brazo sobre su propio eje (aly/ary)
      r.head.rotation.order = 'ZYX';                                   // cabeza: primero girar hacia el blanco, luego mirar arriba (hdz)
      // Flechas del juego: un grupo reutilizable (astil, punta, plumas); se usa un fondo de piezas (object pooling) para el disparo, la subida y la lluvia.
      var gS = new T.CylinderGeometry(0.009, 0.009, 0.7, 5), gP = new T.ConeGeometry(0.022, 0.06, 4), gF = new T.BoxGeometry(0.004, 0.04, 0.07);
      var mA = new T.MeshBasicMaterial({ color: 0x8a7a5a }), mH = new T.MeshBasicMaterial({ color: 0x9a9ea8 }), mL = new T.MeshBasicMaterial({ color: 0xfff6d8 }), mP = new T.MeshBasicMaterial({ color: 0x8a3a2a });
      function arrow() {
        var g = new T.Group(), s = new T.Mesh(gS, mA), p = new T.Mesh(gP, mH), f1 = new T.Mesh(gF, mP), f2 = new T.Mesh(gF, mP);
        s.rotation.x = p.rotation.x = Math.PI / 2; p.position.z = 0.38; f1.position.set(0, 0.016, -0.3); f2.position.set(0, -0.016, -0.3);
        g.add(s, p, f1, f2); g.scale.setScalar(ks); g.visible = false; scene.add(g); return { m: g, s: s, on: false, t: 0, dur: 1, a: new V(), b: new V(), delay: 0, stay: 0, kind: 0 };
      }
      var pool = []; for (var i = 0; i < 40; i++) pool.push(arrow());
      function take() { for (var i = 0; i < pool.length; i++) if (!pool[i].on) return pool[i]; return pool[0]; }
      function fly(a, b, dur, delay, kind, light) { var q = take(); q.on = true; q.t = 0; q.dur = dur; q.delay = delay || 0; q.stay = 0; q.kind = kind; q.hit = false; q.a.copy(a); q.b.copy(b); q.s.material = light ? mL : mA; q.m.position.copy(a); q.m.lookAt(b); q.m.visible = !delay; return q; }
      function ground() { return view.pos.y; } function c0() { return ground() + 0.05; }
      function fwd() { return new V(Math.sin(view.yaw), 0, Math.cos(view.yaw)); }
      // Cuerda tensada y flecha montada; el arco se orienta en el torso compensando el giro del brazo y del codo (así no se tuerce al andar ni al apuntar).
      var up = new V(0, 1, 0), pt = new V(0, 0.465, -0.105), pb = new V(0, -0.465, -0.105), pn = new V(), dv = new V();
      var qa = new T.Quaternion(), qd = new T.Quaternion(), eu = new T.Euler();
      function seg(m, a, b) { m.position.copy(a).add(b).multiplyScalar(0.5); dv.copy(b).sub(a); m.scale.y = dv.length(); m.quaternion.setFromUnitVectors(up, dv.normalize()); }
      function bow(wx, wy, dr) {
        qa.copy(r.armL.quaternion).multiply(r.elbowL.quaternion).invert(); qd.setFromEuler(eu.set(wx, wy, 0, 'YXZ')); r.arma.quaternion.copy(qa).multiply(qd);
        pn.set(0, 0, -0.1 - dr); seg(r.cuerda[0], pt, pn); seg(r.cuerda[1], pn, pb); r.flecha.position.z = -0.1 - dr; r.flecha.visible = !!act && !hide && !hold;
      }
      function apply(p) {
        ch.position.set(0, p.hy * ks, p.hz * ks); ch.rotation.set(p.hrx, p.hry + p.aw * yawOff, 0); r.upper.rotation.set(p.urx, p.ury, p.urz); r.head.rotation.set(p.hdx, p.hdy, p.hdz);
        r.armL.rotation.set(p.alx, p.aly, p.alz); r.armR.rotation.set(p.arx, p.ary, p.arz); r.elbowL.rotation.x = p.elx; r.elbowR.rotation.x = p.erx;
        r.legL.rotation.x = p.lgl; r.legR.rotation.x = p.lgr; r.kneeL.rotation.x = p.kl; r.kneeR.rotation.x = p.kr; r.ankleL.rotation.x = p.anl; r.ankleR.rotation.x = p.anr;
      }
      function rest() { r.armL.rotation.y = r.armR.rotation.y = 0; hold = null; hide = false; charging = false; ch.position.set(0, 0, 0); ch.rotation.set(0, 0, 0); r.upper.rotation.set(0, 0, 0); r.head.rotation.set(0, 0, 0); }
      function tip() { r.flecha.updateWorldMatrix(true, false); return r.flecha.localToWorld(pw.set(0, 0, 0.62)).clone(); }
      function dir() { return pd.set(0, 0, 1).transformDirection(r.flecha.matrixWorld).clone(); }
      function target() { if (hasT) return tgt.clone(); var f = fwd(); return new V(view.pos.x + f.x * 4, view.pos.y + 0.9, view.pos.z + f.z * 4); }
      function hit(b, light) {                                                       // llegada de una flecha
        if (light) { fx.ring({ x: b.x, y: b.y, z: b.z, vert: true, s0: 0.2, s1: 1.8, dur: 0.4, color: LUZ }); fx.ring({ x: b.x, y: b.y, z: b.z, vert: true, s0: 0.1, s1: 1, dur: 0.25 }); fx.sparks(b.x, b.y, b.z, Math.round(26 * K), 5, LUZ);
          lt.pulse(b.x, b.y + 0.3, b.z, LUZ, [0, 2, 4, 7][tier], 0.3 + 0.1 * tier);                                          // el fogonazo de luz crece con el nivel
          if (tier > 1) fx.ring({ x: b.x, y: b.y, z: b.z, vert: true, s0: 0.2, s1: 2.6, dur: 0.5, color: 0xffffff, delay: 0.1 }); if (tier > 2) { fx.ring({ x: b.x, y: c0(), z: b.z, s0: 0.3, s1: 3.4, dur: 0.6, color: LUZ, delay: 0.05 }); fx.sparks(b.x, b.y, b.z, 30, 7, 0xffffff); } }
        else { fx.sparks(b.x, b.y, b.z, 7, 2, 0xe8dcc0); fx.dust(b.x, b.z, 4, 0.9, 0xb8a98a, 0.2); if (tier > 2) lt.pulse(b.x, b.y, b.z, AMBAR, 1.2, 0.2); }
      }
      var EV = {
        shoot: function () { var p = tip(), b = target(), light = kind === 'aimed'; hide = true; charging = false;
          fx.sparks(p.x, p.y, p.z, Math.round((light ? 14 : 6) * (light ? K : 1)), light ? 4 : 2, light ? LUZ : 0xe8dcc0); if (light && tier > 1) lt.pulse(p.x, p.y, p.z, LUZ, 1 + tier, 0.25); if (light) fx.ring({ x: p.x, y: p.y, z: p.z, vert: true, s0: 0.2, s1: 1.3, dur: 0.3, color: LUZ });
          var q = fly(p, b, FLY[kind] || 0.25, 0, 1, light); q.hit = light; },
        charge: function () { charging = true; },
        sky: function () { var p = tip(), d = dir(); hide = true; fx.sparks(p.x, p.y, p.z, 8, 2.5, AMBAR); fly(p, p.clone().addScaledVector(d, 7), 0.35, 0, 2, false); },
        rain: function () { var b = target(), g0 = ground(), k, n; if (tier > 1) lt.pulse(b.x, g0 + 2, b.z, AMBAR, 1 + tier, 0.5); if (tier > 2) fx.ring({ x: b.x, y: g0 + 0.05, z: b.z, s0: 0.3, s1: 3, dur: 0.9, color: LUZ, delay: 0.25 });
          fx.ring({ x: b.x, y: g0 + 0.05, z: b.z, s0: 0.3, s1: 1.9, dur: 0.7, color: 0xff9a4a });
          for (k = 0, n = [18, 18, 26, 36][tier]; k < n; k++) { var x = b.x + (Math.random() - 0.5) * 2.2, z = b.z + (Math.random() - 0.5) * 2.2, q = fly(new V(x - 0.7, g0 + 7, z), new V(x, g0, z), 0.3, 0.3 + k * 0.03 + Math.random() * 0.18, 3, false); q.hit = k % 5 === 0; } },
        land: function () { var p = view.pos, f = fwd(); fx.dust(p.x - f.x * 1.1, p.z - f.z * 1.1, 14, 2.2, 0xb8a98a, 0.5); fx.ring({ x: p.x - f.x * 1.1, y: p.y + 0.05, z: p.z - f.z * 1.1, s0: 0.3, s1: 1.6, dur: 0.45, color: 0xe8dcc0 }); },
        dust: function () { var p = view.pos, f = fwd(); fx.dust(p.x - f.x * 0.9, p.z - f.z * 0.9, 26, 2.8, 0xa89a7a, 0.6); fx.ring({ x: p.x - f.x * 0.9, y: p.y + 0.05, z: p.z - f.z * 0.9, s0: 0.3, s1: 2, dur: 0.6, color: 0xa89a7a }); }
      };
      function begin(def, hold_) {
        CHN.forEach(function (c) { P[c] = 0; });
        act = { keys: def.keys, hold: hold_, t: 0, poses: def.keys.map(function (k) { return Object.assign(zero(), k.p); }), from: zero(), ev: def.ev.map(function (e) { return { t: e[0], fn: EV[e[1]], done: false }; }) }; E.busy = true;
      }
      function zero() { var o = {}; CHN.forEach(function (c) { o[c] = 0; }); return o; }
      E.start = function (id, aimPos) {
        kind = id; hasT = !!aimPos; if (aimPos) { tgt.copy(aimPos); yawOff = Math.max(-0.9, Math.min(0.9, wrap(Math.atan2(aimPos.x - view.pos.x, aimPos.z - view.pos.z) - view.yaw))); } else yawOff = 0;
        tier = TT.FXTier.of(view.u); K = TT.FXTier.k(tier); fx.clear(); hide = false; begin(D[id], false);
      };
      E.rest = rest;
      E.cancel = function () { act = null; E.busy = false; fx.clear(); rest(); };
      E.die = function () { var d = TT.TomAnim.death, ev = [[1.34, 'dust']]; fx.clear(); charging = false; hide = true; yawOff = 0; begin({ keys: d.keys, ev: ev }, true); };
      E.update = function (dt, time) {
        if (fx.last !== time) { fx.last = time; fx.update(dt, time); }
        lt.update(dt, time);
        var i, q;
        for (i = 0; i < pool.length; i++) {                                           // vuelo de las flechas
          q = pool[i]; if (!q.on) continue;
          if (q.delay > 0) { q.delay -= dt; if (q.delay > 0) continue; q.m.visible = true; }
          if (q.stay > 0) { q.stay -= dt; if (q.stay <= 0) { q.on = false; q.m.visible = false; } continue; }
          q.t += dt; var u = clamp(q.t / q.dur); q.m.position.lerpVectors(q.a, q.b, u);
          if (q.kind !== 3) fx.puff(q.m.position.x, q.m.position.y, q.m.position.z, 0, 0.1, 0, 0.3, q.hit ? 0.22 : 0.1, q.hit ? LUZ : AMBAR);
          if (u >= 1) { if (q.kind === 1) { hit(q.b, q.hit); q.stay = 4; } else if (q.kind === 3) { hit(q.b, q.hit); q.stay = 0.6; if (q.hit) fx.ring({ x: q.b.x, y: q.b.y + 0.05, z: q.b.z, s0: 0.2, s1: 0.9, dur: 0.35, color: AMBAR }); } else { fx.sparks(q.b.x, q.b.y, q.b.z, 10, 2.2, AMBAR); q.on = false; q.m.visible = false; } }
        }
        if (charging) { var t0 = tip(), rr = Math.random, c; for (c = 0; c < Math.round(K); c++) fx.puff(t0.x + (rr() - 0.5) * 0.7, t0.y + (rr() - 0.5) * 0.7, t0.z + (rr() - 0.5) * 0.7, 0, 0, 0, 0.35, 0.13, LUZ); if (tier > 1) lt.hold(t0.x, t0.y, t0.z, LUZ, 1 + tier * 0.8); }
        var a = act, p = hold;
        if (a) {
          a.t += dt; var k = a.keys, acc = 0, j = 0; for (; j < k.length; j++) { if (a.t < acc + k[j].d) break; acc += k[j].d; }
          if (j >= k.length) { if (a.hold) { hold = a.poses[k.length - 1]; act = null; p = hold; } else { act = null; E.busy = false; rest(); bow(0, 0, 0); return; } }
          else { var pv = j ? a.poses[j - 1] : a.from, nx = a.poses[j], f = (EASE[k[j].e] || EASE.io)((a.t - acc) / k[j].d); CHN.forEach(function (c) { P[c] = pv[c] + (nx[c] - pv[c]) * f; }); p = P; }
        }
        if (p) apply(p);
        bow(p ? p.wx : 0, p ? p.wy : 0, p ? p.dr : 0);
        if (a) a.ev.forEach(function (e) { if (!e.done && a.t >= e.t) { e.done = true; e.fn(); } });   // los eventos van tras colocar el arco: la flecha sale de donde está
      };
      Object.defineProperty(E, 'active', { get: function () { return !!act; } });
      rest(); bow(0, 0, 0);
      return E;
    }
  };
})();
// FIN DE ARCHIVO
