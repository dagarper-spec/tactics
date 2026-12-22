// Animaciones de Brogan (jefe bandido, 'banditboss') y de Malakor (súper jefe final, 'malakor'). Brogan: hachazo, lluvia de cuchillos y grito; Malakor: bola de ceniza, tormenta de ceniza (área), grito y rearme ("rebobina el tiempo"). Solo vista.
window.TT = window.TT || {};
(function () {
  var K0 = TT.EnemyAnim.K, R = TT.EnemyAnim.reg, K = { sp: 0xffd08a, hr: 0xffd08a, s1: 0xffd08a, s2: 0xfff0c0 }, KM = { sp: 0xff7a2a, hr: 0xff7a2a, s1: 0xff9a4a, s2: 0xffd09a };
  var LANZA = [{ d: 0.4, p: { arx: -2.6, erx: -0.5, urx: -0.15, wx: -0.5, hdx: -0.1 } }, { d: 0.1, e: 'in', p: { arx: -0.6, erx: -0.2, urx: 0.2, hz: 0.2, wx: 0 } }, { d: 0.3, e: 'out', p: { arx: 0, urx: 0.1 } }, { d: 0.4, p: {} }];
  var SHOUT = [{ d: 0.5, p: { arx: -2.8, alx: -1.2, hdx: -0.5, urx: -0.25 } }, { d: 0.1, e: 'in', p: { arx: -0.3, alx: -0.3, hdx: 0.35, urx: 0.4, hz: 0.25 } }, { d: 0.6, e: 'out', p: { urx: 0.3, hz: 0.2 } }, { d: 0.5, p: {} }];
  var TORM = [{ d: 0.5, p: { arx: -2.6, erx: -0.4, alz: 1.1, hdx: -0.45, urx: -0.3, hy: 0.15 } }, { d: 0.45, p: { arx: -2.9, erx: -0.3, alz: 1.3, hdx: -0.55, urx: -0.4, hy: 0.25 } }, { d: 0.14, e: 'in', p: { arx: -0.5, alx: -0.8, hdx: 0.3, urx: 0.25, hz: 0.2 } }, { d: 0.5, e: 'out', p: { arx: 0, urx: 0.1 } }, { d: 0.5, p: {} }];
  var RISE = { keys: [{ d: 0.6, p: { hy: -0.5, kl: 1.2, kr: 1.2, urx: 0.3, hdx: 0.4 } }, { d: 0.6, e: 'out', p: { hy: -0.25, kl: 0.7, kr: 0.7, urx: 0.15 } }, { d: 0.5, p: {} }], ev: [[0.5, 'dust']] };
  var DEATH = { keys: TT.TomAnim.death.keys, ev: [[1.3, 'dust']] };
  R('banditboss', { bi: [0xffe0b0, 0xb8a98a], base: { wx: -1.2 }, skills: ['bandaxe', 'knives'], keys: K0.CLEAVE, ev: [[0.42, 'trailOn'], [0.6, 'smash'], [0.9, 'trailOff']], fire: 0.6, trail: [-1.3, -0.4], k: K, dc: 0xb8a98a, sm: [3, 36, 20], death: DEATH, rise: RISE,
    shot: { k: 'box', sz: [0.03, 0.03, 0.4], col: 0xd8dce4, tc: 0xffe9c0, ts: 0.12, from: 'arma', at: [0, -0.5, 0.3] },
    alt: { shout: { keys: SHOUT, ev: [[0.62, 'smash']], fire: 0.62 }, knives: { keys: LANZA, ev: [[0.45, 'shoot']], fire: 0.45, fly: 0.3 } } });
  R('malakor', { base: { wx: 0 }, skills: ['ashbolt', 'ashstorm'], keys: K0.RAY, ev: [[0.01, 'charge'], [0.2, 'ring'], [0.8, 'shoot']], fire: 0.8, fly: 0.5, k: KM, tip: 1.8, rc: 0xff5a3a, cc: 0xff7a4a, ic: [0xff8a5a, 0xff6a3a, 0xff9a6a, 0x8a6a5a], death: DEATH, rise: RISE,
    shot: { k: 'orb', r: 0.26, col: 0xff6a3a, tc: 0xff7a4a, ts: 0.26, from: 'tip' },
    alt: { shout: { keys: SHOUT, ev: [[0.62, 'dust']], fire: 0.62 }, ashstorm: { keys: TORM, ev: [[0.01, 'charge'], [0.2, 'ring'], [1.0, 'shoot']], fire: 1.0, fly: 0.7 } } });
})();
// FIN DE ARCHIVO
