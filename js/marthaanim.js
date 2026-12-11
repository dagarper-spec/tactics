// Habilidades de Martha (clériga) con la ropa de batalla de js/lpm_martha.js: ataque (ray), curar (heal), bendición (bless: bola dorada lenta) y luz sagrada (holy). Solo vista.
// Mismo contrato que TT.JohnAnim: make(scene, view) -> { start(id, aimPos), die(), cancel(), rest(), update(dt, time), active }; has/delay/dur para anim.js y unitview3d.js.
// Poses por canales (los no nombrados vuelven al reposo). Los efectos (js/marthaanim_fx.js) escalan con el nivel de Martha: TT.FXTier.of(view.u) = 1, 2 o 3.
// El daño y los números los sigue poniendo TT.PlayFX; aquí solo se anima el cuerpo, el orbe del bastón y los proyectiles.
window.TT = window.TT || {};
(function () {
  var CHN = ['hy', 'hz', 'hrx', 'hry', 'urx', 'ury', 'urz', 'hdx', 'hdy', 'hdz', 'alx', 'alz', 'arx', 'arz', 'elx', 'erx', 'lgl', 'lgr', 'kl', 'kr', 'anl', 'anr', 'wx', 'aw'];
  function K(keys) { return keys.map(function (k) { var p = Object.assign({ aw: 1 }, k.p); if (!Object.keys(k.p).length) p = {}; return { d: k.d, e: k.e, p: p }; }); }   // mira al objetivo mientras lanza (aw); en reposo no
  var D = {
    ray: { keys: K([{ d: 0.25, p: { arx: -1.1, erx: -0.4, wx: -0.7, alx: -0.6, urx: -0.06 } }, { d: 0.1, e: 'in', p: { arx: -1.3, erx: -0.2, wx: -0.4, alx: -1.2, urx: 0.12, hz: 0.1 } }, { d: 0.25, e: 'out', p: { arx: -1.2, wx: -0.4, alx: -1, urx: 0.08, hz: 0.1 } }, { d: 0.35, p: {} }]),
      ev: [[0.33, 'cast']], orb: [0x6aff6a, 0x2aff2a] },
    heal: { keys: K([{ d: 0.45, p: { arx: -1.5, erx: -0.5, wx: -0.7, alx: -0.9, urx: -0.1 } }, { d: 0.4, p: { arx: -1.6, erx: -0.55, wx: -0.7, alx: -1.1, urx: -0.14 } }, { d: 0.12, e: 'in', p: { arx: -1.3, erx: -0.2, wx: -0.5, alx: -1.3, urx: 0.16, hz: 0.1 } },
      { d: 0.4, e: 'out', p: { arx: -1.2, wx: -0.4, alx: -1.1, urx: 0.1, hz: 0.1 } }, { d: 0.4, p: {} }]), ev: [[0.15, 'charge'], [0.88, 'cast']], orb: [0xff7ac8, 0xff4aa8], carga: 0xffa0d8 },
    bless: { keys: K([{ d: 0.35, p: { arx: -1.5, erx: -0.4, wx: -0.8, alx: -1, urx: -0.1 } }, { d: 0.45, p: { arx: -1.6, erx: -0.45, wx: -0.8, alx: -1.1, urx: -0.14 } }, { d: 0.1, e: 'in', p: { arx: -1.3, erx: -0.2, wx: -0.5, alx: -1.3, urx: 0.2, hz: 0.12 } },
      { d: 0.35, e: 'out', p: { arx: -1.2, wx: -0.4, alx: -1.1, urx: 0.12, hz: 0.12 } }, { d: 0.4, p: {} }]), ev: [[0.15, 'charge'], [0.8, 'cast']], orb: [0xffd84a, 0xffc830], carga: 0xfff0a0 },   // bola dorada LENTA (vuela más despacio que el ataque normal)
    holy: { keys: K([{ d: 0.4, p: { arx: -1.5, erx: -0.6, wx: -0.2, alx: -0.6, urx: -0.1, hdx: -0.4 } }, { d: 0.3, p: { arx: -2.6, erx: -0.3, wx: -0.1, alx: -1, urx: -0.25, hdx: -0.6 } }, { d: 0.1, e: 'in', p: { arx: -2.9, erx: -0.1, wx: -0.1, alx: -1.1, urx: -0.3, hdx: -0.65 } },
      { d: 0.55, p: { arx: -2.8, erx: -0.1, wx: -0.1, alx: -1.2, urx: -0.28, hdx: -0.65 } }, { d: 0.45, p: {} }]), ev: [[0.15, 'charge'], [0.72, 'cast']], orb: [0xffd84a, 0xffc830], carga: 0xffe070 }
  };
  var HIT = {}; Object.keys(D).forEach(function (id) { var d = D[id]; d.total = d.keys.reduce(function (s, k) { return s + k.d; }, 0); HIT[id] = d.ev.filter(function (e) { return e[1] === 'cast'; })[0][0] + TT.MarthaFX.FLY[id]; });
  function wrap(a) { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; }

  TT.MarthaAnim = {
    live: false,
    has: function (id) { return !!D[id]; },
    delay: function (id) { return HIT[id]; },
    dur: function (id) { return D[id].total + 0.4; },
    make: function (scene, view) {
      var T = THREE, V = T.Vector3, r = view.ch.raw, ks = view.ch.ks, ch = view.ch.g, EASE = TT.TomAnim.EASE;
      TT.MarthaAnim.live = true;
      var fx = scene.userData.enemyFx || (scene.userData.enemyFx = TT.TomFX.make(scene, view, true)), light = TT.FXTier.light(scene);
      var E = { busy: false }, act = null, hold = null, P = {}, tgt = new V(), hasT = false, yawOff = 0, charging = false, tier = 1, carga = 0xffffff, orbMat = r.orbe.material;
      CHN.forEach(function (c) { P[c] = 0; });
      function ground() { return view.pos.y; }
      function tip() { r.arma.updateWorldMatrix(true, false); return r.arma.localToWorld(new V(0, 1.55, 0)); }
      function target() { if (hasT) return tgt.clone(); var f = new V(Math.sin(view.yaw), 0, Math.cos(view.yaw)); return new V(view.pos.x + f.x * 4, view.pos.y + 0.9, view.pos.z + f.z * 4); }
      var S = TT.MarthaFX.make({ scene: scene, view: view, fx: fx, light: light, ks: ks, tip: tip, target: target, ground: ground });
      function orb(col, em) { orbMat.color.setHex(col); orbMat.emissive.setHex(em); orbMat.userData.em = em; orbMat.emissiveIntensity = orbMat.userData.ei = 0.45; }
      var EV = {
        charge: function () { charging = true; S.charge(true, carga); },
        cast: function () { charging = false; S.charge(false); S.cast(act ? act.id : 'ray'); orb(0xffe08a, 0xffc830); }
      };
      function zero() { var o = {}; CHN.forEach(function (c) { o[c] = 0; }); return o; }
      function begin(def, hold_, id) {
        CHN.forEach(function (c) { P[c] = 0; });
        act = { id: id, keys: def.keys, hold: hold_, t: 0, poses: def.keys.map(function (k) { return Object.assign(zero(), k.p); }), from: zero(), ev: def.ev.map(function (e) { return { t: e[0], fn: EV[e[1]] || e[1], done: false }; }) }; E.busy = true;
      }
      function apply(p) {
        ch.position.set(0, p.hy * ks, p.hz * ks); ch.rotation.set(p.hrx, p.hry + p.aw * yawOff, 0); r.upper.rotation.set(p.urx, p.ury, p.urz); r.head.rotation.set(p.hdx, p.hdy, p.hdz);
        r.armL.rotation.set(p.alx, 0, p.alz); r.armR.rotation.set(p.arx, 0, p.arz); r.elbowL.rotation.x = p.elx; r.elbowR.rotation.x = p.erx;
        r.legL.rotation.x = p.lgl; r.legR.rotation.x = p.lgr; r.kneeL.rotation.x = p.kl; r.kneeR.rotation.x = p.kr; r.ankleL.rotation.x = p.anl; r.ankleR.rotation.x = p.anr; r.arma.rotation.x = p.wx;
      }
      function rest() { hold = null; charging = false; S.charge(false); orb(0xffe08a, 0xffc830); ch.position.set(0, 0, 0); ch.rotation.set(0, 0, 0); r.upper.rotation.set(0, 0, 0); r.head.rotation.set(0, 0, 0); r.arma.rotation.x = 0; }
      E.start = function (id, aimPos) {
        hasT = !!aimPos; yawOff = 0; if (aimPos) { tgt.copy(aimPos); yawOff = Math.max(-0.9, Math.min(0.9, wrap(Math.atan2(aimPos.x - view.pos.x, aimPos.z - view.pos.z) - view.yaw))); }
        tier = TT.FXTier.of(view.u); S.clear(); S.begin(tier); fx.clear(); carga = D[id].carga || 0xffffff; orb(D[id].orb[0], D[id].orb[1]); begin(D[id], false, id);
      };
      E.rest = rest;
      E.cancel = function () { act = null; E.busy = false; S.clear(); fx.clear(); rest(); };
      E.die = function () { var d = TT.TomAnim.death; S.clear(); fx.clear(); charging = false; yawOff = 0; orb(0x8ad8ff, 0x4ab8ff); begin({ keys: d.keys, ev: [[1.34, function () { var p = view.pos, f = new V(Math.sin(view.yaw), 0, Math.cos(view.yaw)); fx.dust(p.x - f.x * 0.9, p.z - f.z * 0.9, 26, 2.8, 0xa89a7a, 0.6); fx.ring({ x: p.x - f.x * 0.9, y: p.y + 0.05, z: p.z - f.z * 0.9, s0: 0.3, s1: 2, dur: 0.6, color: 0xa89a7a }); }]] }, true, 'die'); };
      E.update = function (dt, time) {
        if (fx.last !== time) { fx.last = time; fx.update(dt, time); }
        light.update(dt, time); S.update(dt, time);
        r.orbe.scale.setScalar((charging ? 1.3 + 0.2 * Math.sin(time * 20) : 1 + 0.06 * Math.sin(time * 3)) * (1 + 0.08 * (tier - 1)));
        var a = act, p = hold;
        if (a) {
          a.t += dt; var k = a.keys, acc = 0, j = 0; for (; j < k.length; j++) { if (a.t < acc + k[j].d) break; acc += k[j].d; }
          if (j >= k.length) { if (a.hold) { hold = a.poses[k.length - 1]; act = null; p = hold; } else { act = null; E.busy = false; rest(); return; } }
          else { var pv = j ? a.poses[j - 1] : a.from, nx = a.poses[j], f = (EASE[k[j].e] || EASE.io)((a.t - acc) / k[j].d); CHN.forEach(function (c) { P[c] = pv[c] + (nx[c] - pv[c]) * f; }); p = P; }
        }
        if (p) apply(p);
        if (a) a.ev.forEach(function (e) { if (!e.done && a.t >= e.t) { e.done = true; e.fn(); } });
      };
      Object.defineProperty(E, 'active', { get: function () { return !!act; } });
      rest();
      return E;
    }
  };
})();
// FIN DE ARCHIVO
