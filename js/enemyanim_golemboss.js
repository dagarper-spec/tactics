// Animaciones de Zahar, el Coloso eterno (TT.LPModels.golemboss): martillazo, Temblor (golpe al suelo que alcanza a todos los adyacentes), grito de invocación y rearme. Reutiliza las claves de js/enemyanim_golems.js. Solo vista.
window.TT = window.TT || {};
(function () {
  var A = 0xe8c880, AC = 0xffe0a0, K = { sp: A, hr: A, s1: A, s2: AC }, GK = TT.EnemyAnim.GK;
  var SHOUT = [{ d: 0.6, p: { arx: -2.9, alx: -2.9, hdx: -0.5, urx: -0.3, hy: -0.1, lgl: -0.3, kl: 0.4, lgr: 0.3, kr: 0.4 } }, { d: 0.12, e: 'in', p: { arx: -0.3, alx: -0.3, hdx: 0.35, urx: 0.4, hy: -0.22, hz: 0.3, lgl: -0.8, kl: 0.8, lgr: 0.4, kr: 0.3 } }, { d: 0.6, e: 'out', p: { urx: 0.3, hy: -0.2, lgl: -0.7, kl: 0.7 } }, { d: 0.5, p: {} }];
  var EV = [[0.52, 'trailOn'], [0.72, 'smash'], [1.02, 'trailOff']];
  TT.EnemyAnim.reg('golemboss', { base: { wx: -1.2 }, skills: ['titanhammer', 'quake'], keys: GK.MARTILLO, ev: EV, fire: 0.72, trail: [-1.35, -0.3], k: K, dc: A, dn: 12, sm: [4.2, 70, 30], heavy: 1.5, sink: true, extra: ['sandhit'], rc: A, death: GK.DEATH, rise: GK.RISE,
    alt: { quake: { keys: GK.MARTILLO, ev: [[0.52, 'trailOn'], [0.72, 'smash'], [0.74, 'smash'], [1.02, 'trailOff']], fire: 0.72 }, shout: { keys: SHOUT, ev: [[0.7, 'smash']], fire: 0.7 } } });
})();
// FIN DE ARCHIVO
