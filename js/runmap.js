// Mapa de la run (tipo Slay the Spire): 8 pisos, 3 nodos por piso, caminos que se cruzan. Datos puros; se guarda en Run.cur().map.
// Nodo: { id, floor, col, type, next: [ids] }. Piso 3 = hoguera (1 nodo), piso 8 = jefe (1 nodo). Tipos: battle elite shop(carro) inn(cabaña) camp(hoguera) boss (rest y chest ya no se generan; siguen soportados por partidas antiguas).
window.TT = window.TT || {};
(function () {
  var M = TT.RunMap = {};
  function rng(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  // Nivel 1 (bosque), por pisos: 1 batallas · 2 cabaña / batalla / batalla · 3 hoguera · 4 carro / batalla / élite · 5 batalla o élite · 6 élite (guarda el puente) · 7 hoguera / carro / batalla · 8 jefe.
  // Estaciones: camp = hoguera (como la casa + cura total), shop = carro (como la herrería), inn = cabaña (como la taberna). Los demás nodos no delatan qué son.
  // Con el grupo completo ya no hay cabaña (reclutar era lo único que daba): ese sitio pasa a ser una batalla y los consumibles se compran en el carro.
  function full() { var c = TT.Run && TT.Run.cur && TT.Run.cur(); return !!(c && c.party && c.party.length >= (TT.Run.MAXGROUP || 4)); }
  function noInn(a) { return full() ? a.map(function (t) { return t === 'inn' ? 'battle' : t; }) : a; }
  function shuffle(r, a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function types(r, f, n, lv) {
    if (f === 1) return ['battle', 'battle', 'battle'];
    if (f === 2) return shuffle(r, noInn(['inn', 'battle', 'battle']));                   // cabaña en todos los niveles (en el 3 permite reclutar al último miembro)
    if (f === 3) return shuffle(r, ['shop', 'battle', 'battle']);                 // carro en el piso 3
    if (f === 4) return shuffle(r, ['camp', 'battle', 'elite']);                  // la hoguera ocupa el sitio del primer carro
    if (f === 7) return shuffle(r, ['camp', 'battle', 'battle']);                 // 2.ª hoguera antes del jefe (los caídos solo vuelven en una hoguera)                 // nunca dos estaciones en la misma fila: elegir una haría perder la otra
    if (f === 5) return ['battle'];                                      // misión del río A (cruzar)
    if (f === 6) return ['battle'];                                      // misión del río B (aguantar)
    return ['battle', 'elite', 'battle'].slice(0, n);
  }
  // Nivel 5 (la torre): 7 rellanos con 2-3 puertas cada uno (col 0/1/2 = izquierda/centro/derecha); el último es la puerta del jefe.
  function genTower(seed) {
    var r = rng(seed), plan = [shuffle(r, ['shop', 'battle', 'battle']), shuffle(r, noInn(['battle', 'battle', 'inn'])), shuffle(r, ['battle', 'elite']), ['camp'], shuffle(r, ['battle', 'elite']), shuffle(r, ['camp', 'elite', 'battle']), ['boss']], nodes = {}, rows = [];
    plan.forEach(function (ty, i) {
      var f = i + 1, row = ty.map(function (t, c) { var nd = { id: f + '.' + c, floor: f, col: ty.length === 1 ? 1 : ty.length === 2 ? c * 2 : c, type: t, next: [] }; nodes[nd.id] = nd; return nd; }); rows.push(row);
    });
    rows.forEach(function (A, f) {                  // cada puerta lleva a las más cercanas del rellano siguiente y todas las del siguiente reciben alguna
      var B = rows[f + 1]; if (!B) return;
      A.forEach(function (a) { var s = B.slice().sort(function (x, y) { return Math.abs(x.col - a.col) - Math.abs(y.col - a.col); }); a.next.push(s[0].id); if (s[1] && Math.abs(s[1].col - a.col) <= 1 && r() < 0.5) a.next.push(s[1].id); });
      B.forEach(function (b) { if (!A.some(function (a) { return a.next.indexOf(b.id) >= 0; })) A.slice().sort(function (x, y) { return Math.abs(x.col - b.col) - Math.abs(y.col - b.col); })[0].next.push(b.id); });
    });
    return { seed: seed, nodes: nodes, floors: plan.length };
  }
  M.gen = function (seed, level) {
    if (level === 'tower') return genTower(seed);
    var r = rng(seed), F = TT.Run.FLOORS, CAMP = TT.Run.CAMP, nodes = {}, rows = [], f, c;
    for (f = 1; f <= F; f++) {
      var n = (f === F || f === CAMP || f === 5 || f === 6) ? 1 : 3, row = [], ty = types(r, f, n, level);   // pisos de un solo nodo: hoguera, los dos del puente y el jefe
      
      for (c = 0; c < n; c++) { var nd = { id: f + '.' + c, floor: f, col: n === 1 ? 1 : c, type: f === F ? 'boss' : f === CAMP ? 'camp' : ty[c], next: [] }; nodes[nd.id] = nd; row.push(nd); }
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
