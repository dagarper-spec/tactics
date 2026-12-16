// Motor de animación de los enemigos de los ejércitos (laboratorio del usuario): ataques con poses por canales, proyectiles que vuelan hasta el objetivo y caída.
// Cada ejército registra sus unidades con TT.EnemyAnim.reg(tipo, cfg) (js/enemyanim_ejercito.js, js/enemyanim_orcos.js). Mismo motor de poses que Tom (js/tomanim.js). Solo vista.
// make(scene, view) -> { start(id, aimPos), die(), cancel(), update(dt, time), active }. El daño y los números los sigue poniendo TT.PlayFX.
// cfg: base (pose de reposo por canal), skills, keys/ev (fotogramas y eventos), fire/fly (s), trail [punta, empuñadura], tip (punta del bastón), shot (proyectil),
//      bow (extremos de la cuerda), cc (color de la carga), extra (efectos propios de js/enemyanim_fx.js: 'spears', 'bones', 'howl'), mist (niebla de los espectros), k (colores del golpe), dc (polvo), bi/ic (impacto de flecha / orbe), sm (golpe fuerte), rc (anillo de carga), heavy, death (caída propia).
window.TT = window.TT || {};
(function () {
  var CHN = ['hy', 'hz', 'hrx', 'hry', 'urx', 'ury', 'urz', 'hdx', 'hdy', 'hdz', 'alx', 'alz', 'arx', 'arz', 'elx', 'erx', 'lgl', 'lgr', 'kl', 'kr', 'anl', 'anr', 'wx', 'wz', 'op', 'esc'];
  var CFG = {};
  function clamp(x) { return Math.min(1, Math.max(0, x)); }
  function total(keys) { var t = 0; keys.forEach(function (k) { t += k.d; }); return t; }

  TT.EnemyAnim = {
    live: false,                                                   // lo activa la vista 3D de batalla
    reg: function (type, c) { CFG[type] = c; },
    has: function (type, id) { var c = CFG[type]; return !!c && (!id || c.skills.indexOf(id) >= 0); },
    delay: function (type, id) { var c = CFG[type], a = id && c.alt && c.alt[id] || c; return a.fire + (a.fly || 0); },       // cuándo se ven los números: golpe, o disparo + vuelo
    can: function (type, id) { var c = CFG[type]; return !!(c && c.alt && c.alt[id]); },
    dur: function (type, id) { var c = CFG[type], a = id && c.alt && c.alt[id] || c; return total(a.keys) + 0.4; },

    make: function (scene, view) {
      var T = THREE, V = T.Vector3, r = view.ch.raw, ks = view.ch.ks, ch = view.ch.g, type = view.u.type, cfg = CFG[type], base = cfg.base, zd = r.arma.userData.z0, k = cfg.k, sh = cfg.shot;
      TT.EnemyAnim.live = true;
      var s0 = ch.scale.x, A = { busy: false }, act = null, hold = null, P = {}, tgt = new V(), hasT = false, fl = null, ph = (view.i || 0) * 1.7, charging = false, hide = false, pw = new V();
      var fx = scene.userData.enemyFx || (scene.userData.enemyFx = TT.TomFX.make(scene, view, true));   // un solo juego de partículas compartido (los turnos son seguidos)
      var shot = null, cur = cfg;                                                   // proyectil propio, reutilizado en cada disparo
      if (sh) { shot = new T.Mesh(sh.k === 'orb' ? new T.IcosahedronGeometry(sh.r, 0) : new T.BoxGeometry(sh.sz[0], sh.sz[1], sh.sz[2]), new T.MeshBasicMaterial({ color: sh.col })); shot.visible = false; scene.add(shot); }
      function zero() { var o = {}; CHN.forEach(function (c) { o[c] = 0; }); o.op = 1; o.esc = 1; return Object.assign(o, base); }
      function fade(o) { if (!r.fm) return; r.fm.forEach(function (m) { m.opacity = m.userData.o0 * o; }); ch.visible = o > 0.02; }   // espectros: opacidad por material
      function fwd() { return [Math.sin(view.yaw), Math.cos(view.yaw)]; }
      function ahead(d) { var f = fwd(); return [view.pos.x + f[0] * d, view.pos.z + f[1] * d]; }
      function tip(l) { return r.arma.localToWorld(pw.set(0, l, 0)).clone(); }
      // Cuerda del arco tensada y flecha montada (solo el arquero).
      var up = new V(0, 1, 0), bw = cfg.bow || [0.465, -0.105], pt = new V(0, bw[0], bw[1]), pb = new V(0, -bw[0], bw[1]), pn = new V(), dv = new V();
      function seg(m, a, b) { m.position.copy(a).add(b).multiplyScalar(0.5); dv.copy(b).sub(a); m.scale.y = dv.length(); m.quaternion.setFromUnitVectors(up, dv.normalize()); }
      function bow(draw) { if (!r.cuerda) return; pn.set(0, 0, -0.1 - draw); seg(r.cuerda[0], pt, pn); seg(r.cuerda[1], pn, pb); r.flecha.position.z = -0.1 - draw; r.flecha.visible = !hide; }

      // Aplica los canales a los pivotes originales (lados del usuario); hy/hz del modelo -> unidades del juego.
      function apply(p) {
        ch.position.set(0, p.hy * ks, p.hz * ks); ch.rotation.set(p.hrx, p.hry, 0); r.upper.rotation.set(p.urx, p.ury, p.urz); r.head.rotation.set(p.hdx, p.hdy, p.hdz);
        r.armL.rotation.set(p.alx, 0, p.alz); r.armR.rotation.set(p.arx, 0, p.arz); r.elbowL.rotation.x = p.elx; r.elbowR.rotation.x = p.erx;
        r.legL.rotation.x = p.lgl; r.legR.rotation.x = p.lgr; r.kneeL.rotation.x = p.kl; r.kneeR.rotation.x = p.kr; r.ankleL.rotation.x = p.anl; r.ankleR.rotation.x = p.anr;
        r.arma.rotation.x = p.wx; if (zd !== undefined) r.arma.position.z = zd + p.wz; bow(-p.wz); fade(p.op); if (cfg.sink) { ch.scale.setScalar(s0 * p.esc); ch.visible = p.esc > 0.04; }   // gólems: el cuerpo se deshace en arena (canal esc)
      }
      function rest() {                                                  // reposo: pose base del ejército; el resto lo mueve la vista genérica (andar, respirar)
        hold = null; hide = false; fade(1); if (cfg.sink) { ch.scale.setScalar(s0); ch.visible = true; } ch.position.set(0, (base.hy || 0) * ks, 0); ch.rotation.set(0, 0, 0); r.upper.rotation.set(base.urx || 0, base.ury || 0, base.urz || 0); r.head.rotation.x = base.hdx || 0; r.head.rotation.z = base.hdz || 0;
        r.arma.rotation.x = base.wx || 0; if (zd !== undefined) r.arma.position.z = zd; if (r.orbe) r.orbe.scale.setScalar(1); charging = false; bow(0);
      }

      // Lanza el proyectil desde su soporte hasta el objetivo (o 4 casillas al frente si no hay).
      function launch(from) {
        if (!hasT) { var a = ahead(4); tgt.set(a[0], view.pos.y + 0.9, a[1]); }
        fl = { a: from, b: tgt.clone(), t: 0, dur: cur.fly || cfg.fly, k: sh.k }; shot.position.copy(from); shot.lookAt(fl.b); shot.visible = true;
      }
      var EV = {
        trailOn: function () { fx.bind(r, 'arma', cfg.trail[0], cfg.trail[1]); fx.estela(true); }, trailOff: function () { fx.estela(false); },
        hit: function () { var a = ahead(0.8), y = view.pos.y; fx.sparks(a[0], y + 1, a[1], 14, 3.4, k.sp); fx.dust(a[0], a[1], cfg.dn || 10, 2, cfg.dc, 0.4); fx.ring({ x: a[0], y: y + 1.1, z: a[1], vert: true, s0: 0.2, s1: 1.4, dur: 0.3, color: k.hr }); },
        smash: function () { var a = ahead(0.9), y = view.pos.y + 0.05, s = cfg.sm; fx.ring({ x: a[0], y: y, z: a[1], s0: 0.3, s1: s[0], dur: 0.55, color: k.s1 }); fx.ring({ x: a[0], y: y, z: a[1], s0: 0.2, s1: s[0] * 0.7, dur: 0.4, delay: 0.07, color: k.s2 });
          fx.dust(a[0], a[1], s[1], 3.8, cfg.dc, 0.5); fx.sparks(a[0], y + 0.25, a[1], s[2], 3.6, k.sp); },
        shoot: function () {                                             // flecha, virote u orbe
          var p = sh.from === 'tip' ? tip(cfg.tip) : r[sh.from].localToWorld(pw.set(sh.at[0], sh.at[1], sh.at[2])).clone();
          if (sh.k === 'orb') { charging = false; fx.ring({ x: p.x, y: p.y, z: p.z, vert: true, s0: 0.2, s1: 1, dur: 0.3, color: k.hr }); } else fx.sparks(p.x, p.y, p.z, 12, 3, cfg.bi[0]);
          launch(p);
        },
        hide: function () { hide = true; }, show: function () { hide = false; },
        charge: function () { charging = true; },
        ring: function () { fx.ring({ x: view.pos.x, y: view.pos.y + 0.05, z: view.pos.z, s0: 0.4, s1: 1.2, dur: 0.9, color: cfg.rc }); },
        uncharge: function () { charging = false; if (r.orbe) r.orbe.scale.setScalar(1); },
        fade: function () { var x = view.pos.x, z = view.pos.z, q = Math.random, i; for (i = 0; i < 30; i++) fx.puff(x + (q() - 0.5) * 0.6, view.pos.y + 0.1 + q() * 1.5, z + (q() - 0.5) * 0.6, (q() - 0.5) * 0.8, 0.8 + q() * 1.4, (q() - 0.5) * 0.8, 0.7 + q() * 0.6, 0.12 + q() * 0.1, i % 3 ? 0x9fd8e8 : 0xdfffff); },   // volutas que suben
        dust: function () { var h = cfg.heavy || 1, a = ahead(-0.9 * h); fx.dust(a[0], a[1], Math.round(26 * h), 2.8, 0xa89a7a, 0.6); fx.ring({ x: a[0], y: view.pos.y + 0.05, z: a[1], s0: 0.3, s1: 2 * h, dur: 0.6, color: 0xa89a7a }); }
      };
      var ex = [], X = TT.EnemyAnim.X || {};                             // efectos propios del ejército (lanzas de hueso, huesos sueltos)
      (cfg.extra || []).forEach(function (n) { var e = X[n]({ scene: scene, view: view, fx: fx, aim: function () { return hasT ? tgt : null; }, ahead: ahead }); EV[n] = e.fire; ex.push(e); });
      function impact(f) {
        var b = f.b, i = cfg.ic; shot.visible = false;
        if (f.k === 'box') { fx.sparks(b.x, b.y, b.z, 10, 2.6, cfg.bi[0]); fx.dust(b.x, b.z, 8, 1.4, cfg.bi[1], 0.3); return; }
        fx.ring({ x: b.x, y: b.y, z: b.z, vert: true, s0: 0.3, s1: 2, dur: 0.45, color: i[0] }); fx.ring({ x: b.x, y: view.pos.y + 0.05, z: b.z, s0: 0.3, s1: 2.4, dur: 0.5, color: i[1] });
        fx.sparks(b.x, b.y, b.z, 30, 4.2, i[2]); fx.dust(b.x, b.z, 20, 3, i[3], 0.5);
      }
      function begin(keys, ev, hold_) { P = zero(); act = { keys: keys, hold: hold_, t: 0, poses: keys.map(function (q) { return Object.assign(zero(), q.p); }), from: zero(), ev: ev.map(function (e) { return { t: e[0], fn: EV[e[1]], done: false }; }) }; A.busy = true; }

      // Empieza el ataque; aimPos = posición del objetivo en el mundo (opcional).
      A.start = function (id, aimPos) { hasT = !!aimPos; if (aimPos) tgt.copy(aimPos); fx.clear(); cur = cfg.alt && cfg.alt[id] || cfg; begin(cur.keys, cur.ev, false); };
      A.rest = rest; A.s0 = s0; A.hurt = function () { if (EV.sandhit) EV.sandhit(); };   // golpe recibido: estallido de arena (extra 'sand')
      A.cancel = function () { act = null; A.busy = false; fx.clear(); rest(); };
      // Morir: cae de espaldas y se queda en el suelo (la caída de Tom, o la propia del ejército).
      A.die = function () { var d = cfg.death || TT.TomAnim.death; fx.estela(false); if (r.ojoMat && !r.fm) r.ojoMat.color.setHex(0x151515);   // las cuencas se apagan
        charging = false; if (r.orbe) r.orbe.scale.setScalar(1); begin(d.keys, d.ev, true); };
      // Espectros: desvanecerse / reaparecer (opacidad por material) con aviso al terminar.
      var bf = null;
      A.fadeTo = function (to, dur, cb) { var o0 = r.fm && r.fm[0] ? r.fm[0].opacity / (r.fm[0].userData.o0 || 1) : 1; bf = { a: ch.visible ? o0 : 0, b: to, t: 0, dur: dur, cb: cb }; if (to > 0) ch.visible = true; };
      // Gólems: se levantan de la arena (rearmarse) desde la pose en que quedaron al morir.
      A.rise = function () { if (!cfg.rise) return; var h0 = hold; begin(cfg.rise.keys, cfg.rise.ev || [], false); if (h0) act.from = h0; hold = null; };
      A.update = function (dt, time) {
        if (bf) { bf.t += dt; var o = bf.a + (bf.b - bf.a) * Math.min(1, bf.t / bf.dur); fade(o); if (bf.t >= bf.dur) { var cb = bf.cb; bf = null; if (cb) cb(); } }
        if (fx.last !== time) { fx.last = time; fx.update(dt, time); }
        ex.forEach(function (e) { e.update(dt); });
        if (r.cola) {                                                    // espectros: flotan, la cola y la capa ondean, sueltan niebla
          var tt = time + ph; r.cola.rotation.z = Math.sin(tt * 2) * 0.1; r.cola.rotation.x = 0.04 + Math.sin(tt * 1.7) * 0.05; if (r.capa) r.capa.rotation.x = 0.06 + (act ? 0.15 : 0.03 * Math.sin(tt * 1.5));
          if (!act && !hold) ch.position.y = ((base.hy || 0) + Math.sin(tt * 1.8) * 0.045) * ks;
          if (cfg.mist && !hold && ch.visible && Math.random() < 0.3) fx.puff(view.pos.x + (Math.random() - 0.5) * 0.4, view.pos.y + 0.4, view.pos.z + (Math.random() - 0.5) * 0.4, 0, 0.35, 0, 0.9, 0.1, cfg.mist);
        }
        if (fl) {                                                        // vuelo del proyectil
          fl.t += dt; var u = clamp(fl.t / fl.dur); shot.position.lerpVectors(fl.a, fl.b, u); if (fl.k === 'orb') shot.position.y += Math.sin(Math.PI * u) * 0.3;
          fx.puff(shot.position.x, shot.position.y, shot.position.z, 0, 0.1, 0, 0.35, sh.ts, sh.tc);
          if (u >= 1) { impact(fl); fl = null; }
        }
        if (charging) {                                                  // el orbe se carga: destellos y pulso
          var p = tip(cfg.tip), q = Math.random; fx.puff(p.x + (q() - 0.5) * 0.7, p.y + (q() - 0.5) * 0.7, p.z + (q() - 0.5) * 0.7, 0, 0, 0, 0.35, 0.14, cfg.cc); if (r.orbe) r.orbe.scale.setScalar(1 + 0.35 * Math.sin(time * 20));
        }
        if (!act) { if (hold) apply(hold); else bow(0); return; }
        var ks2 = act.keys, a = act; a.t += dt;
        var acc = 0, i = 0; for (; i < ks2.length; i++) { if (a.t < acc + ks2[i].d) break; acc += ks2[i].d; }
        a.ev.forEach(function (e) { if (!e.done && a.t >= e.t) { e.done = true; e.fn(); } });
        if (i >= ks2.length) { if (a.hold) { hold = a.poses[ks2.length - 1]; act = null; apply(hold); return; } act = null; A.busy = false; rest(); fx.estela(false); return; }
        var prev = i ? a.poses[i - 1] : a.from, nxt = a.poses[i], u2 = (TT.TomAnim.EASE[ks2[i].e] || TT.TomAnim.EASE.io)((a.t - acc) / ks2[i].d);
        CHN.forEach(function (c) { P[c] = prev[c] + (nxt[c] - prev[c]) * u2; }); apply(P);
      };
      Object.defineProperty(A, 'active', { get: function () { return !!act; } });
      rest();
      return A;
    }
  };
})();
// FIN DE ARCHIVO
