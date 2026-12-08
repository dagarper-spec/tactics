// Animaciones del ejército orco (soldado, arquero, chamán, capitán) para TT.EnemyAnim (js/enemyanim.js). Solo datos del laboratorio del usuario.
// Los orcos van encorvados (pose base con urx/hdx) y el arco del arquero tensa su cuerda con el canal wz.
window.TT = window.TT || {};
(function () {
  var F = 0xff9a4a, FC = 0xffd8a0, K = { sp: F, hr: FC, s1: F, s2: FC };      // fuego: colores del golpe
  var HACHAZO = [{ d: 0.36, p: { arx: -2.5, erx: -0.7, ury: -0.45, urx: -0.02, hy: -0.08, lgl: -0.3, kl: 0.35, lgr: 0.3, kr: 0.35, anl: 0.1, alx: -0.15 } },
    { d: 0.14, e: 'in', p: { arx: -0.2, erx: -0.25, ury: 0.45, urx: 0.22, hy: -0.15, hz: 0.3, lgl: -0.7, kl: 0.7, anl: -0.1, lgr: 0.5, kr: 0.25, anr: -0.2, alx: -0.5 } },
    { d: 0.35, e: 'out', p: { arx: 0.05, erx: -0.15, ury: 0.3, urx: 0.16, hy: -0.12, hz: 0.35, lgl: -0.65, kl: 0.65, lgr: 0.45, kr: 0.2, alx: -0.3 } }, { d: 0.5, p: {} }];
  var TAJO = [{ d: 0.5, p: { arx: -2.9, erx: -0.4, ury: -0.35, urx: -0.25, hy: -0.1, lgl: -0.3, kl: 0.4, lgr: 0.3, kr: 0.4, hdx: -0.15 } },
    { d: 0.16, e: 'in', p: { arx: -0.1, erx: -0.2, ury: 0.2, urx: 0.38, hy: -0.22, hz: 0.4, lgl: -0.8, kl: 0.8, lgr: 0.5, kr: 0.3 } },
    { d: 0.4, e: 'out', p: { arx: 0.05, erx: -0.15, urx: 0.32, hy: -0.2, hz: 0.4, lgl: -0.75, kl: 0.75, lgr: 0.45, kr: 0.25 } }, { d: 0.55, p: {} }];
  var ARCO = [{ d: 0.35, p: { wz: -0.1, arx: 0.35, erx: -0.6, urx: -0.02, hdz: -0.12, hy: -0.04, lgl: -0.15, lgr: 0.2, kl: 0.15, kr: 0.25 } },
    { d: 0.3, p: { wz: -0.14, arx: 0.5, erx: -0.8, urx: -0.03, hdz: -0.12, hy: -0.04, lgl: -0.15, lgr: 0.2, kl: 0.15, kr: 0.25 } },
    { d: 0.08, e: 'in', p: { wz: 0, arx: 0.05, urx: -0.1, hdz: -0.1, hy: -0.04, lgl: -0.15, lgr: 0.2, kl: 0.15, kr: 0.25 } }, { d: 0.3, e: 'out', p: { wz: 0, urx: -0.02 } }, { d: 0.4, p: {} }];
  var FUEGO = [{ d: 0.45, p: { arx: -1.2, erx: -0.4, wx: -0.9, alx: -1.1, hy: -0.04, urx: -0.1, hdx: -0.12, lgl: 0.15, lgr: -0.2, kl: 0.2, kr: 0.2 } },
    { d: 0.35, p: { arx: -1.35, erx: -0.5, wx: -1, alx: -1.3, urx: -0.2, hdx: -0.2, hy: -0.06, lgl: 0.15, lgr: -0.2, kl: 0.2, kr: 0.2 } },
    { d: 0.12, e: 'in', p: { arx: -1.1, erx: -0.2, wx: -0.6, alx: -1.45, urx: 0.22, hdx: 0.1, hz: 0.15, lgl: -0.4, kl: 0.3, lgr: 0.25 } },
    { d: 0.35, e: 'out', p: { arx: -1, wx: -0.5, alx: -1.3, urx: 0.14, hz: 0.15, lgl: -0.35, kl: 0.25, lgr: 0.2 } }, { d: 0.5, p: {} }];
  var DEATH = { keys: [{ d: 0.25, e: 'out', p: { urx: -0.3, hdx: -0.3, hz: -0.15, arx: 0.2, alx: 0.2, hy: -0.04 } }, { d: 0.55, p: { urx: 0.15, hdx: 0.35, hy: -0.5, kl: 1.5, kr: 1.45, hz: -0.1, alx: 0.3, arx: 0.3, elx: -0.3, erx: -0.3 } },
    { d: 0.65, e: 'in', p: { hrx: -1.5, hy: 0.22, hz: -0.4, hdx: -0.2, lgl: 0.1, lgr: 0.05, kl: 0.5, kr: 0.7, alz: 0.6, arz: -0.6 } }, { d: 0.3, e: 'out', p: { hrx: -1.57, hy: 0.22, hz: -0.4, hdx: -0.1, lgl: 0.1, lgr: 0.05, kl: 0.3, kr: 0.5, alz: 0.7, arz: -0.7 } }], ev: [[1.38, 'dust']] };
  var R = TT.EnemyAnim.reg;
  R('orcsoldier', { base: { wx: -1.2, urx: 0.1, hdx: 0.08 }, skills: ['chop'], keys: HACHAZO, ev: [[0.34, 'trailOn'], [0.5, 'hit'], [0.84, 'trailOff']], fire: 0.5, trail: [-0.95, -0.3], k: K, dc: 0x9a8a6a, dn: 12, death: DEATH });
  R('orccaptain', { base: { wx: -1.2, urx: 0.12, hdx: 0.1 }, skills: ['warcut'], keys: TAJO, ev: [[0.47, 'trailOn'], [0.66, 'smash'], [0.96, 'trailOff']], fire: 0.66, trail: [-1.25, -0.3], k: K, dc: 0x9a8a6a, sm: [3, 36, 20], heavy: 1.6, death: DEATH });
  R('orcarcher', { base: { wx: 0, urx: 0.05 }, skills: ['arrow'], keys: ARCO, ev: [[0.65, 'shoot'], [0.65, 'hide'], [1.05, 'show']], fire: 0.65, fly: 0.25, k: K, bi: [F, 0x9a8a6a], death: DEATH,
    shot: { k: 'box', sz: [0.022, 0.022, 0.7], col: 0xd8cfae, tc: FC, ts: 0.12, from: 'flecha', at: [0, 0, 0.3] } });
  R('orcshaman', { base: { wx: 0, urx: 0.08, hdx: 0.06 }, skills: ['curse', 'blaze'], keys: FUEGO, ev: [[0.01, 'charge'], [0.2, 'ring'], [0.8, 'shoot']], fire: 0.8, fly: 0.5, k: K, tip: 1.66, rc: F, cc: 0xff8a3a, ic: [F, 0xff6a1a, F, 0x6a5a4a], death: DEATH,
    shot: { k: 'orb', r: 0.18, col: 0xff8a1e, tc: 0xff8a3a, ts: 0.24, from: 'tip' } });
})();
// FIN DE ARCHIVO
