// Animaciones de Gorthak, jefe final orco (TT.LPModels.orcboss): tajo demoledor y lluvia de flechas ardientes (anim propia por habilidad: cfg.alt).
// Al disparar saca el arco de la espalda (extras bowOn/bowOff) y guarda la espada. Solo vista.
window.TT = window.TT || {};
(function () {
  var F = 0xff9a4a, FC = 0xffd8a0, K = { sp: F, hr: FC, s1: F, s2: FC };
  var PI = { lgl: -0.8, kl: 0.8, lgr: 0.5, kr: 0.3 };
  var TAJO = [{ d: 0.7, p: { arx: -3, erx: -0.4, ury: -0.3, urx: -0.35, hdx: -0.2, hz: -0.2, lgl: -0.3, kl: 0.4, lgr: 0.3, kr: 0.4, alx: 0.3 } },
    { d: 0.18, e: 'in', p: Object.assign({ arx: -0.1, erx: -0.2, ury: 0.2, urx: 0.5, hz: 0.45, alx: -0.4 }, PI) },
    { d: 0.5, e: 'out', p: Object.assign({ arx: 0.05, urx: 0.45, hz: 0.45 }, PI) }, { d: 0.7, p: {} }];
  var AP = { lgl: -0.2, lgr: 0.2, kl: 0.2, kr: 0.25 };
  var ARCO = [{ d: 0.5, p: Object.assign({ alx: -0.3, arx: -0.3, erx: -0.3 }, AP) },
    { d: 0.45, p: Object.assign({ alx: -1.45, arx: -1.0, erx: -1.9, urx: -0.05, hdx: -0.2, wz: -0.3 }, AP) },
    { d: 0.4, p: Object.assign({ alx: -1.7, arx: -1.2, erx: -2.1, urx: -0.25, hdx: -0.5, wz: -0.7 }, AP) },
    { d: 0.25, p: Object.assign({ alx: -1.7, arx: -1.2, erx: -2.1, urx: -0.25, hdx: -0.5, wz: -0.7 }, AP) },
    { d: 0.06, e: 'in', p: Object.assign({ alx: -1.7, arx: -0.5, erx: -0.6, urx: -0.2, hdx: -0.4, wz: 0 }, AP) },
    { d: 0.5, e: 'out', p: { alx: -0.8, arx: 0, urx: 0 } }, { d: 0.5, p: {} }];
  // Grito de guerra (invocación): alza la espada rugiendo y la clava en el suelo con una onda de polvo.
  var SHOUT = [{ d: 0.55, p: { arx: -2.9, erx: -0.3, alx: -0.5, hdx: -0.55, urx: -0.25, hy: 0.05, lgl: -0.25, kl: 0.3, lgr: 0.25, kr: 0.3 } },
    { d: 0.1, e: 'in', p: { arx: -0.2, erx: -0.2, alx: -0.2, hdx: 0.35, urx: 0.45, hz: 0.25, lgl: -0.7, kl: 0.7, lgr: 0.4, kr: 0.3 } },
    { d: 0.6, e: 'out', p: { arx: 0, urx: 0.4, hdx: 0.3, hz: 0.25, lgl: -0.7, kl: 0.7, lgr: 0.4, kr: 0.3 } }, { d: 0.5, p: {} }];
  var DEATH = { keys: [{ d: 0.3, e: 'out', p: { urx: -0.3, hdx: -0.4, hz: -0.1, arx: 0.3, alx: 0.3 } }, { d: 0.8, p: { urx: 0.2, hdx: 0.4, hy: -0.5, kl: 1.5, kr: 1.45, hz: -0.1, alx: 0.3, arx: 0.3, elx: -0.3, erx: -0.3 } },
    { d: 1, e: 'in', p: { hrx: -1.5, hy: 0.22, hz: -0.5, hdx: -0.2, lgl: 0.1, lgr: 0.05, kl: 0.5, kr: 0.7, alz: 0.6, arz: -0.6 } }, { d: 0.5, e: 'out', p: { hrx: -1.57, hy: 0.22, hz: -0.5, hdx: -0.1, lgl: 0.1, lgr: 0.05, kl: 0.3, kr: 0.5, alz: 0.7, arz: -0.7 } }], ev: [[1.8, 'dust']] };

  // Extras: el arco pasa de la espalda a la mano izquierda (y la espada se esconde) mientras dura la lluvia de flechas.
  var X = TT.EnemyAnim.X = TT.EnemyAnim.X || {}, held = false;
  function swap(r, on) {
    if (!r.arco) return; held = on;
    if (on) { if (!r.manoArco) { r.manoArco = new THREE.Group(); r.manoArco.position.set(0, -0.3, 0.06); r.manoArco.rotation.x = Math.PI / 2; r.elbowL.add(r.manoArco); } r.manoArco.add(r.arco); }
    else if (r.sockArcoEsp) r.sockArcoEsp.add(r.arco);
    if (r.espada) r.espada.visible = !on;
  }
  X.bowOn = function (o) { var r = o.view.ch.raw; return { fire: function () { swap(r, true); }, update: function () { if (held && !o.view.tom.active) swap(r, false); } }; };
  X.bowOff = function (o) { var r = o.view.ch.raw; return { fire: function () { swap(r, false); }, update: function () {} }; };

  TT.EnemyAnim.reg('orcboss', { base: { wx: -1.2, urx: 0.12, hdx: 0.1 }, skills: ['gorthcut', 'gorthrain'], keys: TAJO, ev: [[0.6, 'trailOn'], [0.88, 'smash'], [0.88, 'hit'], [1.2, 'trailOff']], fire: 0.88, trail: [-1.65, -0.2], k: K, dc: 0x9a8a6a, sm: [5, 60, 34], heavy: 2.2, death: DEATH,
    extra: ['bowOn', 'bowOff'], cc: 0xff8a3a, rc: F, ic: [F, 0xff6a1a, F, 0x6a5a4a],
    shot: { k: 'orb', r: 0.3, col: 0xff8a1e, tc: 0xff8a3a, ts: 0.3, from: 'flecha', at: [0, 0, 0.6] },
    alt: { gorthshout: { keys: SHOUT, ev: [[0.62, 'smash'], [0.62, 'dust']], fire: 0.62 }, gorthrain: { keys: ARCO, ev: [[0.05, 'bowOn'], [1.6, 'shoot'], [2.2, 'bowOff']], fire: 1.6, fly: 0.7 } } });
})();
// FIN DE ARCHIVO
