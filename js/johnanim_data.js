// Datos de las animaciones de John (js/johnanim.js): posturas de brazos (cinemática inversa), postura de arquero y fotogramas de cada habilidad. Solo datos.
window.TT = window.TT || {};
(function () {
  var CHN = ['hy', 'hz', 'hrx', 'hry', 'urx', 'ury', 'urz', 'hdx', 'hdy', 'hdz', 'alx', 'aly', 'alz', 'elx', 'arx', 'ary', 'arz', 'erx', 'lgl', 'lgr', 'kl', 'kr', 'anl', 'anr', 'wx', 'wy', 'dr', 'aw'];
  var A = {                                                       // brazos (izquierdo = arco, derecho = cuerda): [alx, aly, alz, elx] y [arx, ary, arz, erx]
    armar:   { alx: -1.28, aly: 1.18, alz: 0.4, elx: -1.99, arx: -0.97, ary: 1.35, arz: 1.58, erx: 0.05 },
    tensar:  { alx: -1.5, aly: 1.17, alz: 1.1, elx: -0.65, arx: -2.12, ary: 1.42, arz: 0.93, erx: -0.8 },
    certero: { alx: -0.73, aly: 1.12, alz: 1.27, elx: -0.46, arx: -0.94, ary: 1.45, arz: 1, erx: -1.16 },
    soltar:  { alx: -1.54, aly: 1.14, alz: 1.15, elx: -0.56, arx: -2.11, ary: 1.26, arz: 0, erx: -2.06 },
    lluv1:   { alx: -2.02, aly: 0.13, alz: 0.3, elx: -1.69, arx: -0.07, ary: -0.98, arz: 2.03, erx: -0.11 },
    lluv2:   { alx: -3, aly: -0.36, alz: 0.45, elx: 0.05, arx: 0.09, ary: -0.98, arz: 1.96, erx: 0.05 },
    lluv3:   { alx: -3, aly: -0.36, alz: 0.45, elx: 0.05, arx: -2.14, ary: 0.95, arz: 0.07, erx: -1.78 } };
  var ST = { hry: -0.7, ury: -0.75, hdy: 1.3, hdz: 0.05, lgl: -0.12, lgr: 0.18, kl: 0.12, kr: 0.2, aw: 1, wy: 1.571 };   // de lado al blanco, cabeza girada hacia él
  var LL = { wx: -1.08, urz: 0.12, hdz: 0.55 };                                                                           // lluvia: arco casi vertical, torso atrás, mira arriba
  function aim(arm, o) { return Object.assign({}, ST, arm, o || {}); }
  function build(spec) { var keys = [], ev = [], t = 0; spec.forEach(function (s) { keys.push({ d: s[0], e: s[1], p: s[2] }); if (s[3]) ev.push([t, s[3]]); t += s[0]; }); return { keys: keys, ev: ev, total: t }; }
  var HOP = { hry: -0.35, ury: -0.37, hdy: 0.65, alx: -0.5, arx: -0.4, elx: -0.6, erx: -0.6 };
  var D = {
    shot: build([[0.26, 0, aim(A.armar, { dr: 0.06 })], [0.26, 0, aim(A.tensar, { dr: 0.42 })], [0.1, 0, aim(A.tensar, { dr: 0.42 })], [0.07, 'in', aim(A.soltar, { dr: 0 }), 'shoot'], [0.26, 'out', {}], [0.3, 0, {}]]),
    aimed: build([[0.38, 0, aim(A.armar, { dr: 0.06 })], [0.55, 0, aim(A.certero, { dr: 0.5 }), 'charge'], [0.35, 0, aim(A.certero, { dr: 0.5 })], [0.07, 'in', aim(A.soltar, { dr: 0 }), 'shoot'], [0.3, 'out', {}], [0.3, 0, {}]]),
    rain: build([[0.36, 0, aim(A.lluv1, Object.assign({ dr: 0.06 }, LL))], [0.36, 0, aim(A.lluv2, Object.assign({ dr: 0.3 }, LL))], [0.12, 0, aim(A.lluv2, Object.assign({ dr: 0.3 }, LL))],
      [0.08, 'in', aim(A.lluv3, Object.assign({ dr: 0 }, LL)), 'sky'], [0.5, 'out', aim(A.lluv3, Object.assign({ dr: 0 }, LL, { wx: -0.9 })), 'rain'], [0.4, 0, {}]]),
    retreat: build([[0.22, 0, aim(A.armar, { dr: 0.06 })], [0.2, 0, aim(A.tensar, { dr: 0.42 })], [0.06, 0, aim(A.tensar, { dr: 0.42 })], [0.06, 'in', aim(A.soltar, { dr: 0 }), 'shoot'],
      [0.12, 'out', Object.assign({}, HOP, { hz: -0.3, hy: 0.12, urx: -0.2, hdx: -0.12, lgl: 0.5, lgr: -0.2, kl: 0.8, kr: 0.2 })],                    // salto hacia atrás
      [0.26, 0, Object.assign({}, HOP, { hz: -1.1, hy: 0.42, urx: -0.25, lgl: -0.5, lgr: 0.6, kl: 0.6, kr: 0.9 })],
      [0.16, 'out', Object.assign({}, HOP, { hz: -1.2, hy: 0, urx: 0.05, lgl: -0.4, lgr: 0.4, kl: 0.7, kr: 0.5 }), 'land'], [0.14, 0, { hz: -1.2, kl: 0.3, kr: 0.3 }],
      [0.2, 0, { hz: -0.65, hy: 0.07, lgl: 0.35, lgr: -0.35, kl: 0.45, kr: 0.1 }], [0.22, 'out', { hz: 0, hy: 0, lgl: -0.1, lgr: 0.1 }], [0.25, 0, {}]])   // y vuelve a su casilla
  };
  var FLY = { shot: 0.25, aimed: 0.14, retreat: 0.25 }, HIT = {};
  Object.keys(D).forEach(function (id) { var f = D[id].ev.filter(function (e) { return e[1] === 'shoot'; })[0]; HIT[id] = id === 'rain' ? 1.35 : f[0] + FLY[id]; });
  TT.JohnData = { CHN: CHN, D: D, HIT: HIT, FLY: FLY };
})();
// FIN DE ARCHIVO
