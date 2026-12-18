// Animaciones del Señor de los espectros (TT.LPModels.ghostboss): bastonazo, "Lamento de las almas" (magia de área sin arco: carga el orbe del cetro y lo lanza a la zona) y grito de invocación.
// Reutiliza el extra 'howl' (anillos) de js/enemyanim_fx.js. Solo vista.
window.TT = window.TT || {};
(function () {
  var C = 0x9affff, CC = 0xdfffff, N = 0x9fd8e8, K = { sp: C, hr: C, s1: C, s2: CC };
  var TAJO = [{ d: 0.5, p: { arx: -2.9, erx: -0.4, ury: -0.35, urx: -0.2, lgl: -0.3, lgr: 0.3 } }, { d: 0.15, e: 'in', p: { arx: -0.1, erx: -0.2, ury: 0.2, urx: 0.32, hz: 0.45 } }, { d: 0.4, e: 'out', p: { arx: 0.05, erx: -0.15, urx: 0.28, hz: 0.45 } }, { d: 0.5, p: {} }];
  var MAGIA = [{ d: 0.6, p: { arx: -2.6, erx: -0.5, alz: 1.2, hdx: -0.4, urx: -0.3, hy: 0.4 } }, { d: 0.5, p: { arx: -2.9, erx: -0.3, alz: 1.35, hdx: -0.55, urx: -0.4, hy: 0.55 } },
    { d: 0.14, e: 'in', p: { arx: -0.4, erx: -0.3, alx: -0.8, hdx: 0.3, urx: 0.25, hz: 0.25, hy: 0.2 } }, { d: 0.5, e: 'out', p: { arx: 0, urx: 0.1, hy: 0.22 } }, { d: 0.5, p: {} }];
  var SHOUT = [{ d: 0.55, p: { arz: -1.2, alz: 1.2, hdx: -0.5, urx: -0.3, hy: 0.45 } }, { d: 0.1, e: 'in', p: { arx: -0.8, alx: -0.8, hdx: 0.35, urx: 0.3, hz: 0.25, hy: 0.2 } }, { d: 0.6, e: 'out', p: { urx: 0.1, hy: 0.22 } }, { d: 0.5, p: {} }];
  var DEATH = { keys: [{ d: 0.3, e: 'out', p: { urx: -0.3, hdx: -0.3, hz: -0.2, arx: 0.3, alx: 0.3 } }, { d: 0.7, p: { urx: -0.2, hdx: -0.4, hy: 0.5, alz: 0.9, arz: -0.9, op: 0.55 } }, { d: 0.8, e: 'in', p: { hy: 1.2, alz: 1.1, arz: -1.1, hdx: -0.5, op: 0 } }], ev: [[0.3, 'fade'], [0.8, 'fade']] };
  TT.EnemyAnim.reg('ghostboss', { base: { wx: -1.2, hy: 0.22 }, skills: ['kingcut', 'soulwail'], keys: TAJO, ev: [[0.5, 'trailOn'], [0.65, 'smash'], [0.65, 'hit'], [1.05, 'trailOff']], fire: 0.65, trail: [-1.5, -0.3], k: K, dc: N, dn: 4, sm: [3.4, 30, 20], mist: N, death: DEATH,
    ic: [C, 0x2affff, CC, N], extra: ['howl'], tip: 1.35, rc: C, cc: 0xff7a4a, shot: { k: 'orb', r: 0.3, col: C, tc: C, ts: 0.28, from: 'tip' },
    alt: { shout: { keys: SHOUT, ev: [[0.62, 'howl'], [0.7, 'howl'], [0.78, 'howl']], fire: 0.62 },
      soulwail: { keys: MAGIA, ev: [[0.01, 'charge'], [0.2, 'ring'], [1.1, 'uncharge'], [1.1, 'shoot'], [1.25, 'howl'], [1.35, 'howl']], fire: 1.1, fly: 0.6 } } });
})();
// FIN DE ARCHIVO
