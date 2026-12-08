// Reacción al recibir daño (sobre los pivotes originales del modelo, como el motor de poses): se arquea hacia atrás con los brazos abiertos,
// se encoge retorciéndose abrazando el golpe y se recompone. Sin desplazamiento del cuerpo. Solo vista.
// Inspirada en el primer tramo de la caída del laboratorio (retroceso del impacto); no había una animación de daño propia en los archivos del usuario.
window.TT = window.TT || {};
(function () {
  var CHN = ['hy', 'hz', 'urx', 'ury', 'hdx', 'hdy', 'alx', 'alz', 'arx', 'arz', 'elx', 'erx', 'lgl', 'lgr', 'kl', 'kr'];
  var KEYS = [
    { d: 0.10, e: 'out', p: { urx: -0.3, hdx: -0.35, hz: -0.12, hy: -0.03, alx: 0.4, arx: 0.4, alz: 0.3, arz: -0.3, kl: 0.15, kr: 0.15, lgl: -0.1, lgr: -0.1 } },              // se arquea hacia atrás
    { d: 0.16, e: 'io', p: { urx: 0.3, ury: 0.32, hdx: 0.32, hdy: -0.22, hy: -0.14, hz: 0.06, kl: 0.55, kr: 0.55, lgl: -0.35, lgr: -0.35, alx: -0.7, arx: -0.7, elx: -0.8, erx: -0.8 } },   // se encoge y se retuerce
    { d: 0.14, e: 'io', p: { urx: 0.18, ury: -0.26, hdx: 0.2, hdy: 0.18, hy: -0.1, kl: 0.4, kr: 0.4, lgl: -0.25, lgr: -0.25, alx: -0.45, arx: -0.5, elx: -0.5, erx: -0.5 } },       // se retuerce al otro lado
    { d: 0.20, e: 'io', p: { urx: 0.05, hy: -0.03, kl: 0.1, kr: 0.1, lgl: -0.05, lgr: -0.05 } }];                                                                             // se recompone
  var EASE = { out: function (u) { return 1 - (1 - u) * (1 - u); }, io: function (u) { return u * u * (3 - 2 * u); } };
  var POSES = KEYS.map(function (k) { var o = {}; CHN.forEach(function (c) { o[c] = k.p[c] || 0; }); return o; }), ZERO = {};
  CHN.forEach(function (c) { ZERO[c] = 0; });
  var dur = KEYS.reduce(function (t, k) { return t + k.d; }, 0);

  TT.HurtAnim = {
    dur: dur,
    can: function (ch) { return !!(ch && ch.raw && ch.raw.upper && ch.raw.kneeL); },
    // t = segundos desde el golpe.
    pose: function (ch, t) {
      var r = ch.raw, ks = ch.ks, i = 0, acc = 0, p = {};
      for (; i < KEYS.length - 1; i++) { if (t < acc + KEYS[i].d) break; acc += KEYS[i].d; }
      var a = i ? POSES[i - 1] : ZERO, b = POSES[i], u = EASE[KEYS[i].e](Math.min(1, Math.max(0, (t - acc) / KEYS[i].d)));
      CHN.forEach(function (c) { p[c] = a[c] + (b[c] - a[c]) * u; });
      ch.g.position.set(0, p.hy * ks, p.hz * ks); r.upper.rotation.set(p.urx, p.ury, 0); r.head.rotation.x = p.hdx; r.head.rotation.y = p.hdy;
      r.armL.rotation.set(p.alx, 0, p.alz); r.armR.rotation.set(p.arx, 0, p.arz); r.elbowL.rotation.x = p.elx; r.elbowR.rotation.x = p.erx;
      r.legL.rotation.x = p.lgl; r.legR.rotation.x = p.lgr; r.kneeL.rotation.x = p.kl; r.kneeR.rotation.x = p.kr;
    },
    // Vuelve al reposo (el motor de la unidad, si lo tiene, restituye su postura base).
    clear: function (ch, eng) {
      var r = ch.raw; ch.g.position.set(0, 0, 0); r.upper.rotation.set(0, 0, 0); r.head.rotation.x = 0; r.armL.rotation.z = r.armR.rotation.z = 0; r.elbowL.rotation.x = r.elbowR.rotation.x = 0; r.kneeL.rotation.x = r.kneeR.rotation.x = 0;
      if (eng && eng.rest) eng.rest();
    }
  };
})();
// FIN DE ARCHIVO
