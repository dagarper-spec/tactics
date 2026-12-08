// Animaciones del ejército de Malakor (soldado, capitán, ballestero, hechicero) para TT.EnemyAnim (js/enemyanim.js). Solo datos del laboratorio del usuario.
window.TT = window.TT || {};
(function () {
  var K = { sp: 0xffb08a, hr: 0xffa890, s1: 0xff8a6a, s2: 0xe8d8b0 };       // colores del golpe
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
  TT.EnemyAnim.K = { STAB: STAB, CLEAVE: CLEAVE, RAY: RAY };                // los esqueletos comparten estos fotogramas
  var R = TT.EnemyAnim.reg;
  R('soldier', { base: { wx: -1.2 }, skills: ['stab'], keys: STAB, ev: [[0.3, 'trailOn'], [0.43, 'hit'], [0.76, 'trailOff']], fire: 0.43, trail: [-0.9, -0.25], k: K, dc: 0xb8a98a });
  R('captain', { base: { wx: -1.2 }, skills: ['cleave'], keys: CLEAVE, ev: [[0.42, 'trailOn'], [0.6, 'smash'], [0.9, 'trailOff']], fire: 0.6, trail: [-1.2, -0.4], k: K, dc: 0xb8a98a, sm: [2.6, 30, 16] });
  R('crossbow', { base: { wx: 0.25 }, skills: ['bolt'], keys: AIM, ev: [[0.43, 'shoot']], fire: 0.43, fly: 0.25, k: K, bi: [0xffe0b0, 0xb8a98a],
    shot: { k: 'box', sz: [0.03, 0.03, 0.5], col: 0xd8dce4, tc: 0xffe9c0, ts: 0.12, from: 'arma', at: [0, 0.045, 0.5] } });
  R('sorcerer', { base: { wx: 0 }, skills: ['dark', 'blaze'], keys: RAY, ev: [[0.01, 'charge'], [0.2, 'ring'], [0.8, 'shoot']], fire: 0.8, fly: 0.5, k: K, tip: 1.5, rc: 0xff5a3a, cc: 0xff7a4a, ic: [0xff8a5a, 0xff6a3a, 0xff9a6a, 0x8a6a5a],
    shot: { k: 'orb', r: 0.17, col: 0xff6a3a, tc: 0xff7a4a, ts: 0.22, from: 'tip' } });
})();
// FIN DE ARCHIVO
