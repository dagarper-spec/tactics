// Animaciones del ejército de espectros (soldado, arquero, mago, capitán) para TT.EnemyAnim (js/enemyanim.js). Datos del laboratorio del usuario.
// Flotan (base hy), la cola y la capa ondean (motor), y al morir se desvanecen subiendo (canal op). El mago lanza anillos de aullido (extra 'howl' en js/enemyanim_fx.js).
window.TT = window.TT || {};
(function () {
  var C = 0x9affff, CC = 0xdfffff, N = 0x9fd8e8, K = { sp: C, hr: C, s1: C, s2: CC }, R = TT.EnemyAnim.reg;
  var STAB = [{ d: 0.32, p: { arx: -2.5, erx: -0.7, ury: -0.45, urx: -0.02, alx: -0.15 } }, { d: 0.13, e: 'in', p: { arx: -0.2, erx: -0.25, ury: 0.45, urx: 0.2, hz: 0.35, alx: -0.5 } }, { d: 0.35, e: 'out', p: { arx: 0.05, erx: -0.15, ury: 0.3, urx: 0.14, hz: 0.4, alx: -0.3 } }, { d: 0.45, p: {} }];
  var CLEAVE = [{ d: 0.45, p: { arx: -2.9, erx: -0.4, ury: -0.35, urx: -0.2, lgl: -0.3, lgr: 0.3 } }, { d: 0.15, e: 'in', p: { arx: -0.1, erx: -0.2, ury: 0.2, urx: 0.32, hz: 0.45 } }, { d: 0.4, e: 'out', p: { arx: 0.05, erx: -0.15, urx: 0.28, hz: 0.45 } }, { d: 0.5, p: {} }];
  var ARCO = [{ d: 0.35, p: { wz: -0.1, arx: 0.35, erx: -0.6, urx: -0.04, hdz: -0.12 } }, { d: 0.3, p: { wz: -0.14, arx: 0.5, erx: -0.8, urx: -0.05, hdz: -0.12 } }, { d: 0.08, e: 'in', p: { wz: 0, arx: 0.05, urx: -0.1, hdz: -0.1 } }, { d: 0.3, e: 'out', p: { wz: 0, urx: -0.04 } }, { d: 0.4, p: {} }];
  var AULLIDO = [{ d: 0.5, p: { arz: -1.1, alz: 1.1, hdx: -0.45, urx: -0.3, hy: 0.36, wx: -0.3 } }, { d: 0.3, p: { arz: -1.25, alz: 1.25, hdx: -0.55, urx: -0.38, hy: 0.44, wx: -0.3 } }, { d: 0.14, e: 'in', p: { arx: -1.1, alx: -1.1, hdx: 0.3, urx: 0.22, hz: 0.2, hy: 0.18 } }, { d: 0.5, e: 'out', p: { arx: -1, alx: -1, hdx: 0.15, urx: 0.14, hz: 0.2, hy: 0.2 } }, { d: 0.5, p: {} }];
  var DEATH = { keys: [{ d: 0.25, e: 'out', p: { urx: -0.3, hdx: -0.3, hz: -0.2, arx: 0.3, alx: 0.3 } }, { d: 0.6, p: { urx: -0.2, hdx: -0.4, hy: 0.5, alz: 0.9, arz: -0.9, op: 0.55 } }, { d: 0.7, e: 'in', p: { hy: 1.1, alz: 1.1, arz: -1.1, hdx: -0.5, op: 0 } }], ev: [[0.25, 'fade'], [0.7, 'fade']] };
  var B = { hy: 0.22 };
  R('ghostsoldier', { base: { wx: -1.2, hy: 0.22 }, skills: ['ghostcut'], keys: STAB, ev: [[0.3, 'trailOn'], [0.43, 'hit'], [0.76, 'trailOff']], fire: 0.43, trail: [-0.95, -0.3], k: K, dc: N, dn: 4, mist: N, death: DEATH });
  R('ghostcaptain', { base: { wx: -1.2, hy: 0.22 }, skills: ['knightcut'], keys: CLEAVE, ev: [[0.42, 'trailOn'], [0.6, 'smash'], [0.9, 'trailOff']], fire: 0.6, trail: [-1.25, -0.3], k: K, dc: N, dn: 4, sm: [2.8, 26, 18], mist: N, death: DEATH });
  R('ghostarcher', { base: { wx: 0, hy: 0.22 }, skills: ['ghostarrow'], keys: ARCO, ev: [[0.65, 'shoot'], [0.65, 'hide'], [1.05, 'show']], fire: 0.65, fly: 0.25, k: K, bi: [C, N], bow: [0.445, -0.1], mist: N, death: DEATH,
    shot: { k: 'box', sz: [0.022, 0.022, 0.7], col: CC, tc: C, ts: 0.13, from: 'flecha', at: [0, 0, 0.3] } });
  R('ghostmage', { base: { wx: 0, hy: 0.22 }, skills: ['wail'], keys: AULLIDO, ev: [[0.01, 'charge'], [0.2, 'ring'], [0.8, 'uncharge'], [0.8, 'howl'], [0.88, 'howl'], [0.96, 'howl'], [1.04, 'howl']], fire: 0.8, fly: 0.4, k: K, tip: 1.55, rc: C, cc: 0xff7a4a, extra: ['howl'], mist: N, death: DEATH });
})();
// FIN DE ARCHIVO
