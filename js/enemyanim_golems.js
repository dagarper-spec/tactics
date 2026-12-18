// Animaciones del ejército de gólems de arena (soldado, arquero, mago, capitán) para TT.EnemyAnim (js/enemyanim.js). Datos del laboratorio del usuario.
// Al morir el cuerpo se deshace en arena (cfg.sink + canal esc + montón); al recibir daño suelta un estallido de arena (extra 'sandhit' = A.hurt) además de la
// reacción genérica de js/hurtanim.js. El mago invoca columnas de arena (extra 'storm'). Solo vista.
window.TT = window.TT || {};
(function () {
  var A = 0xe8c880, AC = 0xffe0a0, AD = 0xb8985a, Q = function (a, b) { return a + Math.random() * (b - a); }, R = TT.EnemyAnim.reg, X = TT.EnemyAnim.X;
  function ease(u) { return u * u * (3 - 2 * u); }
  // 'sandhit': estallido de arena al ser golpeado, goteo de las junturas y montón de arena que crece mientras el cuerpo se deshace.
  X.sandhit = function (c) {
    var T = THREE, v = c.view, ch = v.ch.g, r = v.ch.raw, s0 = ch.scale.x, joints = [r.kneeL, r.kneeR, r.elbowL, r.elbowR, r.armL, r.armR], p = new T.Vector3(), t = 0, gone = 0;
    var mon = new T.Mesh(new T.DodecahedronGeometry(1, 1), new T.MeshStandardMaterial({ color: 0xc9a060, flatShading: true, roughness: 1 })); mon.visible = false; c.scene.add(mon);
    return {
      fire: function () { var x = v.pos.x, z = v.pos.z, y = v.pos.y; c.fx.dust(x, z, 7, 2, A, 0.4); c.fx.sparks(x, y + 1.1, z, 4, 2.2, AC); },
      update: function (dt) {
        var k = 1 - ch.scale.x / s0, f; t += dt; gone = k > 0.9 ? gone + dt : 0; f = Math.max(0, 1 - gone / 0.9); k *= f; mon.visible = k > 0.03;   // el montón de arena se hunde y desaparece tras la muerte
        if (mon.visible) { mon.scale.set(Math.max(0.01, 0.3 * k * s0 * 1.6), Math.max(0.01, 0.09 * k * s0 * 1.6), Math.max(0.01, 0.3 * k * s0 * 1.6)); mon.position.set(v.pos.x, v.pos.y, v.pos.z); if (Math.random() < 0.08) c.fx.puff(v.pos.x + Q(-0.3, 0.3), v.pos.y + 0.2 + Q(0, 0.5), v.pos.z + Q(-0.3, 0.3), Q(-0.4, 0.4), Q(-0.5, 0.5), Q(-0.4, 0.4), 0.7, 0.2, Math.random() < 0.5 ? A : AD); }
        if (ch.visible && k < 0.03 && Math.random() < 0.12) { var j = joints[(Math.random() * joints.length) | 0]; j.getWorldPosition(p); c.fx.puff(p.x, p.y, p.z, Q(-0.1, 0.1), 0, Q(-0.1, 0.1), 0.8, 0.07, A); }   // arena que gotea de las juntas
      }
    };
  };
  // 'storm': ráfaga de arena y tres columnas que brotan del suelo hacia el objetivo.
  X.storm = function (c) {
    var T = THREE, pool = [], geo = new T.ConeGeometry(0.34, 1.9, 7), m1 = new T.MeshStandardMaterial({ color: 0xc9a060, flatShading: true, roughness: 1 }), m2 = new T.MeshStandardMaterial({ color: 0xb8985a, flatShading: true, roughness: 1 });
    for (var i = 0; i < 3; i++) { var m = new T.Mesh(geo, i % 2 ? m1 : m2); m.visible = false; c.scene.add(m); pool.push({ m: m, x: 0, z: 0, t: 0, on: false, emit: false }); }
    return {
      fire: function () {
        var v = c.view, a = c.aim(), ang = v.yaw, d = 4.4; if (a) { ang = Math.atan2(a.x - v.pos.x, a.z - v.pos.z); d = Math.hypot(a.x - v.pos.x, a.z - v.pos.z); }
        [0.45, 0.72, 1].forEach(function (f, i) { var q = pool[i], t = Math.max(1.2, d * f); q.x = v.pos.x + Math.sin(ang) * t; q.z = v.pos.z + Math.cos(ang) * t; q.t = -0.12 * i; q.on = true; q.emit = false; });
        for (var n = 0; n < 40; n++) { var o = Q(-0.5, 0.5); c.fx.puff(v.pos.x + Math.sin(ang) * 0.6, v.pos.y + Q(0.3, 1.6), v.pos.z + Math.cos(ang) * 0.6, Math.sin(ang + o) * Q(5, 9), Q(-0.2, 0.8), Math.cos(ang + o) * Q(5, 9), Q(0.5, 1), Q(0.15, 0.3), n % 3 ? A : AD); }
        c.fx.ring({ x: v.pos.x, y: v.pos.y + 0.05, z: v.pos.z, s0: 0.4, s1: 3, dur: 0.7, color: A });
      },
      update: function (dt) {
        var y = c.view.pos.y;
        pool.forEach(function (p) {
          if (!p.on) return; p.t += dt; if (p.t < 0) return;
          if (!p.emit) { p.emit = true; p.m.visible = true; c.fx.dust(p.x, p.z, 12, 2, A, 0.6); c.fx.sparks(p.x, y + 0.3, p.z, 6, 2, AC); }
          var s = p.t < 0.18 ? ease(p.t / 0.18) : p.t < 0.9 ? 1 : Math.max(0, 1 - (p.t - 0.9) / 0.4);
          p.m.scale.y = Math.max(0.001, s); p.m.position.set(p.x, y + 0.95 * s, p.z); if (s > 0.2 && Math.random() < 0.5) c.fx.puff(p.x + Q(-0.3, 0.3), y + Q(0, 1.6), p.z + Q(-0.3, 0.3), Q(-0.5, 0.5), Q(0.5, 1.4), Q(-0.5, 0.5), 0.7, 0.3, A);
          if (p.t > 1.3) { p.on = false; p.m.visible = false; }
        });
      }
    };
  };
  var K = { sp: AC, hr: A, s1: A, s2: AC }, AGA = { lgl: -1, lgr: -1, kl: 1.5, kr: 1.5 };
  var TAJO = [{ d: 0.38, p: { arx: -2.5, erx: -0.7, ury: -0.45, urx: -0.02, hy: -0.08, lgl: -0.3, kl: 0.35, lgr: 0.3, kr: 0.35, anl: 0.1, alx: -0.15 } }, { d: 0.15, e: 'in', p: { arx: -0.2, erx: -0.25, ury: 0.45, urx: 0.2, hy: -0.15, hz: 0.3, lgl: -0.7, kl: 0.7, anl: -0.1, lgr: 0.5, kr: 0.25, anr: -0.2, alx: -0.5 } }, { d: 0.35, e: 'out', p: { arx: 0.05, erx: -0.15, ury: 0.3, urx: 0.14, hy: -0.12, hz: 0.35, lgl: -0.65, kl: 0.65, lgr: 0.45, kr: 0.2, alx: -0.3 } }, { d: 0.5, p: {} }];
  var MARTILLO = [{ d: 0.55, p: { arx: -2.9, erx: -0.4, ury: -0.35, urx: -0.25, hy: -0.1, lgl: -0.3, kl: 0.4, lgr: 0.3, kr: 0.4, hdx: -0.15 } }, { d: 0.17, e: 'in', p: { arx: -0.1, erx: -0.2, ury: 0.2, urx: 0.4, hy: -0.22, hz: 0.45, lgl: -0.8, kl: 0.8, lgr: 0.5, kr: 0.3 } }, { d: 0.45, e: 'out', p: { arx: 0.05, erx: -0.15, urx: 0.34, hy: -0.2, hz: 0.45, lgl: -0.75, kl: 0.75, lgr: 0.45, kr: 0.25 } }, { d: 0.6, p: {} }];
  var ARCO = [{ d: 0.35, p: { wz: -0.1, arx: 0.35, erx: -0.6, urx: -0.04, hdz: -0.12, hy: -0.04, lgl: -0.15, lgr: 0.2, kl: 0.15, kr: 0.25 } }, { d: 0.3, p: { wz: -0.14, arx: 0.5, erx: -0.8, urx: -0.05, hdz: -0.12, hy: -0.04, lgl: -0.15, lgr: 0.2, kl: 0.15, kr: 0.25 } }, { d: 0.08, e: 'in', p: { wz: 0, arx: 0.05, urx: -0.1, hdz: -0.1, hy: -0.04, lgl: -0.15, lgr: 0.2, kl: 0.15, kr: 0.25 } }, { d: 0.3, e: 'out', p: { wz: 0, urx: -0.04 } }, { d: 0.4, p: {} }];
  var CONJURO = [{ d: 0.5, p: { arx: -1.2, erx: -0.4, wx: -0.9, alx: -1.1, hy: -0.04, urx: -0.12, hdx: -0.12, lgl: 0.15, lgr: -0.2, kl: 0.2, kr: 0.2 } }, { d: 0.4, p: { arx: -1.35, erx: -0.5, wx: -1, alx: -1.3, urx: -0.22, hdx: -0.2, hy: -0.06, lgl: 0.15, lgr: -0.2, kl: 0.2, kr: 0.2 } }, { d: 0.12, e: 'in', p: { arx: -1.1, erx: -0.2, wx: -0.6, alx: -1.45, urx: 0.2, hdx: 0.1, hz: 0.15, lgl: -0.4, kl: 0.3, lgr: 0.25 } }, { d: 0.45, e: 'out', p: { arx: -1, wx: -0.5, alx: -1.3, urx: 0.12, hz: 0.15, lgl: -0.35, kl: 0.25, lgr: 0.2 } }, { d: 0.5, p: {} }];
  var DEATH = { keys: [{ d: 0.25, e: 'out', p: { urx: -0.2, hdx: -0.2, hz: -0.1, arx: 0.2, alx: 0.2 } }, { d: 0.55, p: { hy: -0.3, kl: 1.2, kr: 1.1, lgl: -0.3, lgr: -0.3, urx: 0.15, hdx: 0.3, arx: 0.3, alx: 0.3, elx: -0.3, erx: -0.3, esc: 0.85 } },
    { d: 0.75, e: 'in', p: { hy: -0.55, kl: 1.4, kr: 1.4, lgl: -0.4, lgr: -0.4, urx: 0.25, hdx: 0.5, arx: 0.4, alx: 0.4, esc: 0.35 } }, { d: 0.55, e: 'out', p: { hy: -0.65, kl: 1.5, kr: 1.5, lgl: -0.4, lgr: -0.4, urx: 0.3, hdx: 0.55, esc: 0.02 } }], ev: [[0.25, 'sandhit']] };   // las rodillas ceden y el cuerpo se deshace en arena
  var RISE = { keys: [{ d: 0.5, p: { hy: -0.65, kl: 1.5, kr: 1.5, lgl: -0.4, lgr: -0.4, urx: 0.3, hdx: 0.55, esc: 0.4 } }, { d: 0.6, e: 'out', p: { hy: -0.3, kl: 1.0, kr: 1.0, lgl: -0.3, lgr: -0.3, urx: 0.15, hdx: 0.25, esc: 0.85 } }, { d: 0.5, p: {} }], ev: [] };   // rearmarse: la arena vuelve a formar el cuerpo
  var E = ['sandhit'];
  TT.EnemyAnim.GK = { RISE: RISE, DEATH: DEATH, MARTILLO: MARTILLO };   // compartidos con el jefe (js/enemyanim_golemboss.js)
  R('golemsoldier', { base: { wx: -1.2 }, skills: ['golemcut'], keys: TAJO, ev: [[0.36, 'trailOn'], [0.52, 'hit'], [0.86, 'trailOff']], fire: 0.52, trail: [-0.95, -0.3], k: K, dc: A, dn: 12, sink: true, extra: E, rc: A, death: DEATH, rise: RISE });
  R('golemcaptain', { base: { wx: -1.2 }, skills: ['dunehammer'], keys: MARTILLO, ev: [[0.52, 'trailOn'], [0.72, 'smash'], [1.02, 'trailOff']], fire: 0.72, trail: [-1.25, -0.3], k: K, dc: A, dn: 12, sm: [3.4, 60, 24], heavy: 1.2, sink: true, extra: E, rc: A, death: DEATH });
  R('golemarcher', { base: { wx: 0 }, skills: ['sanddart'], keys: ARCO, ev: [[0.65, 'shoot'], [0.65, 'hide'], [1.05, 'show']], fire: 0.65, fly: 0.25, k: K, bi: [AC, A], bow: [0.445, -0.1], sink: true, extra: E, rc: A, death: DEATH,
    shot: { k: 'box', sz: [0.028, 0.028, 0.7], col: 0xd8b878, tc: A, ts: 0.13, from: 'flecha', at: [0, 0, 0.3] } });
  R('golemmage', { base: { wx: 0 }, skills: ['sandstorm'], keys: CONJURO, ev: [[0.01, 'charge'], [0.25, 'ring'], [0.9, 'uncharge'], [0.9, 'storm']], fire: 0.9, fly: 0.25, k: K, tip: 1.5, rc: A, cc: AC, sink: true, extra: ['sandhit', 'storm'], death: DEATH });
})();
// FIN DE ARCHIVO
