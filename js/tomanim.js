// Habilidades de Tom con armadura (animaciones del laboratorio del usuario): golpe (slash), remolino (whirl), escudo (shield) y provocar (taunt).
// Motor de poses por canales con fotogramas clave; la espada y el escudo vuelan entre la vaina/espalda, la mano y el frente del cuerpo.
// make(scene, view) -> { start(id), update(dt), cancel(), busy } . Solo vista: el daño y los números los sigue poniendo TT.PlayFX en selection.js.
window.TT = window.TT || {};
(function () {
  var CHN = ['hy', 'hz', 'hrx', 'hry', 'urx', 'ury', 'urz', 'upy', 'hdx', 'hdy', 'hdz', 'alx', 'alz', 'arx', 'arz', 'elx', 'erx', 'lgl', 'lgr', 'kl', 'kr', 'anl', 'anr', 'swr'];
  var CRUCE = Math.PI * 4;
  function zero() { var o = {}; CHN.forEach(function (c) { o[c] = 0; }); return o; }
  function clamp(x) { return Math.min(1, Math.max(0, x)); }
  function ease(u) { return u * u * (3 - 2 * u); }
  var EASE = { 'in': function (u) { return u * u; }, out: function (u) { return 1 - (1 - u) * (1 - u); }, io: ease };

  // Fotogramas: d = duración, e = suavizado, p = canales (los que no se nombran vuelven a la postura base). ev = [segundo, nombre del evento].
  var ANIM = {
    slash: { items: 'sword',
      keys: [{ d: 0.3, p: { arx: -2.5, erx: -0.7, swr: -1.2, ury: -0.45, urx: -0.05, hy: -0.08, lgl: -0.3, kl: 0.35, lgr: 0.3, kr: 0.35, anl: 0.1, hdx: 0.05 } },
        { d: 0.13, e: 'in', p: { arx: -0.2, erx: -0.25, swr: -1.2, ury: 0.45, urx: 0.18, hy: -0.15, hz: 0.3, lgl: -0.7, kl: 0.7, anl: -0.1, lgr: 0.5, kr: 0.25, anr: -0.2 } },
        { d: 0.35, e: 'out', p: { arx: 0.05, erx: -0.15, swr: -1.2, ury: 0.3, urx: 0.12, hy: -0.12, hz: 0.35, lgl: -0.65, kl: 0.65, lgr: 0.45, kr: 0.2 } }, { d: 0.45, p: {} }],
      ev: [[0.29, 'trailOn'], [0.43, 'hit'], [0.76, 'trailOff']] },
    whirl: { items: 'sword',
      keys: [{ d: 0.3, p: { arz: -1, alz: 1, swr: 0, hy: -0.12, lgl: -0.25, lgr: -0.25, kl: 0.5, kr: 0.5, ury: 0.6, hdx: 0.05 } },
        { d: 0.95, p: { hry: CRUCE, arz: -1.55, alz: 1.3, swr: 0, hy: -0.1, lgl: -0.25, lgr: -0.25, kl: 0.35, kr: 0.35, urz: -0.2, urx: 0.1 } },
        { d: 0.35, e: 'out', p: { hry: CRUCE, arz: -1, alz: 0.6, hy: -0.06, lgl: -0.15, lgr: -0.15, kl: 0.2, kr: 0.2 } }, { d: 0.4, p: { hry: CRUCE } }],
      ev: [[0.3, 'whirlOn'], [1.25, 'whirlOff']] },
    shield: { items: 'shield',
      keys: [{ d: 0.35, p: { alx: -1.45, urx: -0.12, hz: -0.12, hy: -0.1, lgl: 0.15, lgr: -0.25, kl: 0.3, kr: 0.45, ury: 0.1 } },
        { d: 0.14, e: 'in', p: { alx: -1.45, urx: 0.22, hz: 0.5, hy: -0.14, lgl: -0.7, kl: 0.55, anl: -0.15, lgr: 0.45, kr: 0.25, ury: -0.1 } },
        { d: 0.4, e: 'out', p: { alx: -1.45, urx: 0.12, hz: 0.5, hy: -0.12, lgl: -0.65, kl: 0.5, lgr: 0.4, kr: 0.2 } }, { d: 0.4, p: { alx: -1, hz: 0.2 } }, { d: 0.4, p: {} }],
      ev: [[0.48, 'bash'], [1.05, 'shieldHome']] },
    taunt: { items: null,
      keys: [{ d: 0.3, p: { hdx: -0.18, hdz: 0.22, urx: -0.12, hy: -0.03, lgl: 0.2, lgr: -0.2, arx: -1.3, erx: -1.7 } },
        { d: 0.25, p: { hdx: -0.18, hdz: 0.22, urx: -0.12, hy: -0.03, lgl: 0.2, lgr: -0.2, arx: -1.3, erx: -1.1 } }, { d: 0.25, p: { hdx: -0.2, hdz: 0.25, urx: -0.1, hy: -0.03, lgl: 0.2, lgr: -0.2, arx: -1.3, erx: -1.7 } },
        { d: 0.25, p: { hdx: -0.18, hdz: 0.22, urx: -0.12, hy: -0.03, lgl: 0.2, lgr: -0.2, arx: -1.3, erx: -1.1 } }, { d: 0.25, p: { hdx: -0.2, hdz: 0.25, urx: -0.1, hy: -0.03, lgl: 0.2, lgr: -0.2, arx: -1.3, erx: -1.7 } },
        { d: 0.3, p: { hdx: -0.1, hdz: 0.12, urx: -0.05, arx: -1, erx: -1.2 } }, { d: 0.4, p: {} }],
      ev: [[0.05, 'taunt']] }                                      // sin signo de exclamación: solo anillos dorados y destellos
  };
  // Caída (del laboratorio): retroceso, las rodillas ceden y cae de espaldas; se queda en el suelo (hold).
  ANIM.death = { items: null, hold: true,
    keys: [{ d: 0.22, e: 'out', p: { urx: -0.3, hdx: -0.3, hz: -0.15, arx: 0.2, alx: 0.2, hy: -0.04 } },
      { d: 0.5, p: { urx: 0.15, hdx: 0.35, hy: -0.5, kl: 1.5, kr: 1.45, hz: -0.1, alx: 0.3, arx: 0.3, elx: -0.3, erx: -0.3 } },
      { d: 0.65, e: 'in', p: { hrx: -1.5, hy: 0.22, hz: -0.4, hdx: -0.2, lgl: 0.1, lgr: 0.05, kl: 0.5, kr: 0.7, alz: 0.6, arz: -0.6 } },
      { d: 0.3, e: 'out', p: { hrx: -1.57, hy: 0.22, hz: -0.4, hdx: -0.1, lgl: 0.1, lgr: 0.05, kl: 0.3, kr: 0.5, alz: 0.7, arz: -0.7 } }],
    ev: [[1.34, 'dust']] };
  // Cuándo se ven los números de daño (s) y cuánto dura la acción (s, con la espada ya guardada).
  var HIT = { slash: 0.43, whirl: 1.0, shield: 0.48, taunt: 0.3 };
  var DIE = 2.3;                                                   // caída 1,67 s + un rato en el suelo antes de encogerse
  function total(id) { var t = 0; ANIM[id].keys.forEach(function (k) { t += k.d; }); return t; }

  TT.TomAnim = {
    live: false,                                                   // lo activa la vista 3D de batalla
    has: function (id) { return !!ANIM[id]; },
    delay: function (id) { return HIT[id]; },
    dur: function (id) { return total(id) + 0.4; },
    dieTime: DIE,
    death: ANIM.death, total: total, EASE: EASE,                     // los enemigos del ejército comparten la caída (js/enemyanim.js)

    make: function (scene, view) {
      var T = THREE, V = T.Vector3, r = view.ch.raw, ks = view.ch.ks, ch = view.ch.g, fx = TT.TomFX.make(scene, view), A = { busy: false };
      if (TT.TomTier) TT.TomTier.wrap(fx, scene, view);   // efectos que crecen con el nivel (js/tomtier.js)
      fx.bind(r);
      // Soportes: frente del cuerpo (escudo) y empuñadura en la mano derecha del modelo.
      var front = new T.Object3D(); front.position.set(0.02, 1.33, 0.47); front.rotation.y = Math.PI; r.upper.add(front);
      var hand = new T.Object3D(); hand.position.set(0, -0.25, 0.05); r.elbowR.add(hand);
      var items = { sword: { obj: r.sword, sock: r.vaina, home: r.vaina, fl: null }, shield: { obj: r.shield, sock: r.escudoBack, home: r.escudoBack, fl: null } };
      var pw = new V(), qw = new T.Quaternion(), P = zero(), act = null, hold = null;

      // Vuelo suave de un objeto a otro soporte (sale conservando su sitio en el mundo; así no se duplica).
      function mount(it, sock, dur, arc) {
        if (!it.fl && it.sock === sock) return; if (it.fl && it.fl.to === sock) return;
        scene.updateMatrixWorld(true); if (!it.fl) scene.attach(it.obj);
        it.fl = { to: sock, t: 0, dur: dur, arc: arc, p0: it.obj.position.clone(), q0: it.obj.quaternion.clone() };
      }
      function fly(dt) {
        Object.keys(items).forEach(function (n) {
          var it = items[n], f = it.fl; if (!f) return;
          f.t += dt; var u = ease(clamp(f.t / f.dur));
          f.to.getWorldPosition(pw); f.to.getWorldQuaternion(qw);
          it.obj.position.lerpVectors(f.p0, pw, u); it.obj.position.y += Math.sin(Math.PI * u) * f.arc * ks; it.obj.quaternion.copy(f.q0).slerp(qw, u);
          if (f.t >= f.dur) { f.to.add(it.obj); it.obj.position.set(0, 0, 0); it.obj.quaternion.set(0, 0, 0, 1); it.obj.scale.set(1, 1, 1); it.sock = f.to; it.fl = null; }
        });
      }
      function homeAll(dur) { mount(items.sword, items.sword.home, dur, 0.2); mount(items.shield, items.shield.home, dur, 0.3); }
      function homeNow() { Object.keys(items).forEach(function (n) { var it = items[n]; it.fl = null; it.home.add(it.obj); it.obj.position.set(0, 0, 0); it.obj.quaternion.set(0, 0, 0, 1); it.obj.scale.set(1, 1, 1); it.sock = it.home; }); }

      var EV = {
        trailOn: function () { fx.estela(true); }, trailOff: function () { fx.estela(false); }, hit: function () { fx.golpe(); },
        whirlOn: function () { fx.remolino(false); }, whirlOff: function () { fx.remolino(true); },
        bash: function () { fx.escudo(); }, shieldHome: function () { mount(items.shield, items.shield.home, 0.4, 0.35); }, taunt: function () { fx.provocar(); }, dust: function () { fx.muerte(); }
      };

      // Aplica los canales a los pivotes originales del modelo (lados del usuario). hy/hz se pasan a unidades del juego.
      function apply(p) {
        ch.position.set(0, p.hy * ks, p.hz * ks); ch.rotation.set(p.hrx, p.hry, 0);
        r.upper.rotation.set(p.urx, p.ury, p.urz); r.upper.position.y = p.upy; r.head.rotation.set(p.hdx, p.hdy, p.hdz);
        r.armL.rotation.set(p.alx, 0, p.alz); r.armR.rotation.set(p.arx, 0, p.arz); r.elbowL.rotation.x = p.elx; r.elbowR.rotation.x = p.erx;
        r.legL.rotation.x = p.lgl; r.legR.rotation.x = p.lgr; r.kneeL.rotation.x = p.kl; r.kneeR.rotation.x = p.kr; r.ankleL.rotation.x = p.anl; r.ankleR.rotation.x = p.anr; hand.rotation.x = p.swr;
      }
      function rest() { hold = null; ch.position.set(0, 0, 0); ch.rotation.set(0, 0, 0); r.upper.rotation.set(0, 0, 0); r.upper.position.y = 0; hand.rotation.x = 0; }

      // Empieza la habilidad: espada o escudo salen hacia su sitio de combate.
      A.start = function (id) {
        var d = ANIM[id]; P = zero(); fx.clear();
        act = { d: d, t: 0, from: zero(), poses: d.keys.map(function (k) { return Object.assign(zero(), k.p); }), ev: (d.ev || []).map(function (e) { return { t: e[0], fn: EV[e[1]], done: false }; }), end: total(id) };
        if (d.items === 'sword') mount(items.sword, hand, 0.22, 0.1); else if (d.items === 'shield') mount(items.shield, front, 0.3, 0.35);
        A.busy = true;
      };
      A.rest = rest;                                          // la reacción de daño (js/hurtanim.js) lo usa al terminar
      // Cancelar: todo a su sitio y sin efectos.
      A.cancel = function () { act = null; A.busy = false; fx.clear(); homeNow(); rest(); };
      // Morir: espada y escudo vuelven a su sitio mientras cae; el cuerpo se queda tumbado.
      A.die = function () {
        var d = ANIM.death; fx.clear(); P = zero(); homeAll(0.4);
        act = { d: d, t: 0, from: zero(), poses: d.keys.map(function (k) { return Object.assign(zero(), k.p); }), ev: d.ev.map(function (e) { return { t: e[0], fn: EV[e[1]], done: false }; }), end: total('death') };
      };
      A.update = function (dt, time) {
        fly(dt); fx.update(dt, time);
        if (!act) { if (hold) apply(hold); return; }
        var k = act.d.keys, a = act; a.t += dt;
        var acc = 0, i = 0; for (; i < k.length; i++) { if (a.t < acc + k[i].d) break; acc += k[i].d; }
        a.ev.forEach(function (e) { if (!e.done && a.t >= e.t) { e.done = true; e.fn(); } });
        if (i >= k.length) { if (a.d.hold) { hold = a.poses[k.length - 1]; act = null; apply(hold); return; } act = null; rest(); homeAll(0.35); fx.estela(false); fx.torbellino(false); return; }   // fin: el juego recupera la postura de reposo (el último fotograma es la base)
        var prev = i ? a.poses[i - 1] : a.from, nxt = a.poses[i], u = (EASE[k[i].e] || ease)((a.t - acc) / k[i].d);
        CHN.forEach(function (c) { P[c] = prev[c] + (nxt[c] - prev[c]) * u; });
        apply(P);
      };
      Object.defineProperty(A, 'active', { get: function () { return !!act; } });
      return A;
    }
  };
})();
// FIN DE ARCHIVO
