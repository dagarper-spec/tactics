// Animaciones de Valdrek, el Rey Huesudo (TT.LPModels.skelboss): tajo, lluvia de flechas de hueso (anim propia por habilidad, cfg.alt), grito de invocación y reagrupación.
// Usa los extras bowOn/bowOff de js/enemyanim_boss.js (arco a la mano, espada oculta). Solo vista.
window.TT = window.TT || {};
(function () {
  var V = 0x6affd0, VC = 0xbfffe8, K = { sp: V, hr: V, s1: V, s2: VC };
  var PI = { lgl: -0.8, kl: 0.8, lgr: 0.5, kr: 0.3 }, AP = { lgl: -0.2, lgr: 0.2, kl: 0.2, kr: 0.25 };
  var TAJO = [{ d: 0.7, p: { arx: -3, erx: -0.4, ury: -0.3, urx: -0.35, hdx: -0.2, hz: -0.2, lgl: -0.3, kl: 0.4, lgr: 0.3, kr: 0.4, alx: 0.3 } },
    { d: 0.18, e: 'in', p: Object.assign({ arx: -0.1, erx: -0.2, ury: 0.2, urx: 0.5, hz: 0.45, alx: -0.4 }, PI) },
    { d: 0.5, e: 'out', p: Object.assign({ arx: 0.05, urx: 0.45, hz: 0.45 }, PI) }, { d: 0.7, p: {} }];
  var ARCO = [{ d: 0.5, p: Object.assign({ alx: -0.3, arx: -0.3, erx: -0.3 }, AP) },
    { d: 0.45, p: Object.assign({ alx: -1.45, arx: -1.0, erx: -1.9, urx: -0.05, hdx: -0.2, wz: -0.3 }, AP) },
    { d: 0.4, p: Object.assign({ alx: -1.7, arx: -1.2, erx: -2.1, urx: -0.25, hdx: -0.5, wz: -0.7 }, AP) },
    { d: 0.25, p: Object.assign({ alx: -1.7, arx: -1.2, erx: -2.1, urx: -0.25, hdx: -0.5, wz: -0.7 }, AP) },
    { d: 0.06, e: 'in', p: Object.assign({ alx: -1.7, arx: -0.5, erx: -0.6, urx: -0.2, hdx: -0.4, wz: 0 }, AP) },
    { d: 0.5, e: 'out', p: { alx: -0.8, arx: 0, urx: 0 } }, { d: 0.5, p: {} }];
  var SHOUT = [{ d: 0.55, p: { arx: -2.9, erx: -0.3, alx: -0.5, hdx: -0.55, urx: -0.25, hy: 0.05, lgl: -0.25, kl: 0.3, lgr: 0.25, kr: 0.3 } },
    { d: 0.1, e: 'in', p: { arx: -0.2, erx: -0.2, alx: -0.2, hdx: 0.35, urx: 0.45, hz: 0.25, lgl: -0.7, kl: 0.7, lgr: 0.4, kr: 0.3 } },
    { d: 0.6, e: 'out', p: { arx: 0, urx: 0.4, hdx: 0.3, hz: 0.25, lgl: -0.7, kl: 0.7, lgr: 0.4, kr: 0.3 } }, { d: 0.5, p: {} }];
  var RISE = { keys: [{ d: 0.6, p: { hy: -0.5, hz: -0.3, kl: 1.5, kr: 1.45, urx: 0.2, hdx: 0.4, alx: -0.3, arx: -0.3 } }, { d: 0.6, e: 'out', p: { hy: -0.25, kl: 0.9, kr: 0.9, lgl: -0.4, lgr: -0.4, urx: 0.3, hdx: 0.2 } }, { d: 0.5, p: {} }], ev: [[0.5, 'dust'], [0.5, 'bones']] };
  var DEATH = { keys: TT.TomAnim.death.keys, ev: [[1.3, 'dust'], [1.3, 'bones']] };
  TT.EnemyAnim.reg('skelboss', { base: { wx: -1.2 }, skills: ['bonecut', 'bonerain'], keys: TAJO, ev: [[0.6, 'trailOn'], [0.88, 'smash'], [0.88, 'hit'], [1.2, 'trailOff']], fire: 0.88, trail: [-1.65, -0.2], k: K, dc: 0x9a9a80, sm: [5, 60, 34], heavy: 2, death: DEATH, rise: RISE,
    extra: ['bones', 'bowOn', 'bowOff'], cc: V, rc: V, ic: [V, 0x2affb0, VC, 0x9a9a80],
    shot: { k: 'orb', r: 0.28, col: 0x6affd0, tc: 0x6affd0, ts: 0.3, from: 'flecha', at: [0, 0, 0.6] },
    alt: { shout: { keys: SHOUT, ev: [[0.62, 'smash'], [0.62, 'dust']], fire: 0.62 }, bonerain: { keys: ARCO, ev: [[0.05, 'bowOn'], [1.6, 'shoot'], [2.2, 'bowOff']], fire: 1.6, fly: 0.7 } } });
})();
// FIN DE ARCHIVO
