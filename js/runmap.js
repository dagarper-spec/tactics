// Mapa de la run (tipo Slay the Spire): 8 pisos, 3 nodos por piso, caminos que se cruzan. Datos puros; se guarda en Run.cur().map.
// Nodo: { id, floor, col, type, next: [ids] }. Piso 3 = hoguera (1 nodo), piso 8 = jefe (1 nodo). Tipos: battle elite rest chest shop camp boss.
window.TT = window.TT || {};
(function () {
  var M = TT.RunMap = {};
  function rng(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function pick(r, floor) {                       // tipo al azar según el piso (pisos 1-2 solo batallas)
    if (floor <= 2) return 'battle';
    var w = [['battle', 50], ['elite', floor >= 5 ? 14 : 6], ['rest', 14], ['chest', 14], ['shop', 10]], t = 0, i;
    w.forEach(function (x) { t += x[1]; });
    var v = r() * t; for (i = 0; i < w.length; i++) { v -= w[i][1]; if (v < 0) return w[i][0]; }
    return 'battle';
  }
  M.gen = function (seed) {
    var r = rng(seed), F = TT.Run.FLOORS, CAMP = TT.Run.CAMP, nodes = {}, rows = [], f, c;
    for (f = 1; f <= F; f++) {
      var n = (f === F || f === CAMP || f === 5 || f === 6) ? 1 : 3, row = [];   // pisos de un solo nodo: hoguera, los dos del puente y el jefe
      
      for (c = 0; c < n; c++) { var nd = { id: f + '.' + c, floor: f, col: n === 1 ? 1 : c, type: f === F ? 'boss' : f === CAMP ? 'camp' : pick(r, f), next: [] }; nodes[nd.id] = nd; row.push(nd); }
      rows.push(row);
    }
    for (f = 0; f < F - 1; f++) {                  // enlaces entre pisos contiguos: cada nodo sale a 1-2 vecinos y cada nodo del piso siguiente recibe al menos 1
      var A = rows[f], B = rows[f + 1];
      A.forEach(function (a) {
        var base = Math.min(B.length - 1, Math.round(a.col * (B.length - 1) / Math.max(1, A.length - 1)));
        a.next.push(B[base].id);
        if (B.length > 1 && r() < 0.5) { var o = Math.max(0, Math.min(B.length - 1, base + (r() < 0.5 ? -1 : 1))); if (B[o].id !== B[base].id) a.next.push(B[o].id); }
      });
      B.forEach(function (b) { if (!A.some(function (a) { return a.next.indexOf(b.id) >= 0; })) A[Math.min(A.length - 1, b.col)].next.push(b.id); });
    }
    return { seed: seed, nodes: nodes, floors: F };
  };
  M.rng = rng;
  M.node = function (map, id) { return map.nodes[id]; };
  // Nodos elegibles ahora: piso 1 al empezar; después, los siguientes del nodo actual.
  M.avail = function (run) {
    var m = run.map, out = [], k;
    if (!run.node) { for (k in m.nodes) if (m.nodes[k].floor === 1) out.push(m.nodes[k]); return out; }
    return m.nodes[run.node].next.map(function (id) { return m.nodes[id]; });
  };
  M.choose = function (run, id) {
    if (!M.avail(run).some(function (n) { return n.id === id; })) return null;
    var n = run.map.nodes[id]; TT.Run.setNode(n.floor, id); return n;
  };
})();
// FIN DE ARCHIVO
