// Animaciones del ejército de esqueletos (soldado, arquero, mago, capitán) para TT.EnemyAnim (js/enemyanim.js). Solo datos del laboratorio del usuario.
// Soldado, capitán y mago comparten fotogramas con el ejército humano (TT.EnemyAnim.K); el arquero tiene los suyos. El mago clava lanzas de hueso (js/enemyanim_fx.js) y al morir se esparcen los huesos.
window.TT = window.TT || {};
(function () {
  var V = 0x6affd0, VC = 0xbfffe8, K = { sp: V, hr: V, s1: V, s2: VC }, S = TT.EnemyAnim.K;     // verde espectral
  var ARCO = [{ d: 0.35, p: { wz: -0.1, arx: 0.35, erx: -0.6, urx: -0.05, hdz: -0.12, hy: -0.04, lgl: -0.15, lgr: 0.2, kl: 0.15, kr: 0.25 } },
    { d: 0.3, p: { wz: -0.14, arx: 0.5, erx: -0.8, urx: -0.06, hdz: -0.12, hy: -0.04, lgl: -0.15, lgr: 0.2, kl: 0.15, kr: 0.25 } },
    { d: 0.08, e: 'in', p: { wz: 0, arx: 0.05, urx: -0.1, hdz: -0.1, hy: -0.04, lgl: -0.15, lgr: 0.2, kl: 0.15, kr: 0.25 } }, { d: 0.3, e: 'out', p: { wz: 0, urx: -0.04 } }, { d: 0.4, p: {} }];
  var DEATH = { keys: TT.TomAnim.death.keys, ev: [[1.3, 'dust'], [1.3, 'bones']] };
  var R = TT.EnemyAnim.reg;
  R('skelsoldier', { base: { wx: -1.2 }, skills: ['rustcut'], keys: S.STAB, ev: [[0.3, 'trailOn'], [0.43, 'hit'], [0.76, 'trailOff']], fire: 0.43, trail: [-0.95, -0.3], k: K, dc: 0x9a9a80, extra: ['bones'], death: DEATH });
  R('skelcaptain', { base: { wx: -1.2 }, skills: ['doomcut'], keys: S.CLEAVE, ev: [[0.42, 'trailOn'], [0.6, 'smash'], [0.9, 'trailOff']], fire: 0.6, trail: [-1.25, -0.3], k: K, dc: 0x9a9a80, sm: [2.6, 30, 18], extra: ['bones'], death: DEATH });
  R('skelarcher', { base: { wx: 0 }, skills: ['bonearrow'], keys: ARCO, ev: [[0.65, 'shoot'], [0.65, 'hide'], [1.05, 'show']], fire: 0.65, fly: 0.25, k: K, bi: [V, 0x9a9a80], bow: [0.445, -0.1], extra: ['bones'], death: DEATH,
    shot: { k: 'box', sz: [0.02, 0.02, 0.7], col: 0xd8cfae, tc: VC, ts: 0.12, from: 'flecha', at: [0, 0, 0.3] } });
  R('skelmage', { base: { wx: 0 }, skills: ['bonespear'], keys: S.RAY, ev: [[0.01, 'charge'], [0.2, 'ring'], [0.8, 'spears']], fire: 0.8, fly: 0.35, k: K, tip: 1.5, rc: V, cc: V, extra: ['spears', 'bones'], death: DEATH });
})();
// FIN DE ARCHIVO
