// Mapa "El paso del río". Lógica pura: sin THREE ni DOM.
// Fila = y (norte a sur), columna = x (oeste a este, A-J).
window.TT = window.TT || {};
(function () {
  // Escenarios. Fila = y (norte a sur), columna = x. Casilla: dígito = hierba a esa altura · Dn = tierra · Tn = árbol · Rn = roca · ~ agua profunda · w vado · B puente.
  // Diferencia de altura >= 2 entre vecinas = risco (no se cruza). wall(x1,y1,x2,y2): muros entre casillas contiguas (opcional). torches: [x, y, dx, dz, dy].
  var MAPS = {
    river: { id: 'river', name: 'El paso del río', torches: [], rows: [
      '1 1 2 2 2 2 1 1 1 1',
      '1 1 2 2 2 2 1 T1 1 0',
      '0 1 1 1 1 1 1 1 1 0',
      '0 0 1 1 1 1 R1 1 1 0',
      '~ ~ ~ ~ B ~ ~ w w ~',
      '~ ~ ~ ~ B ~ ~ w w ~',
      '1 2 2 1 1 0 0 0 0 0',
      '1 1 1 0 0 0 T0 0 0 0',
      '0 0 0 0 0 0 0 0 1 1',
      '0 0 0 0 0 0 0 0 1 2'],
      wall: function (x1, y1, x2, y2) {                       // muros del fuerte: cortan el paso entre la meseta (x 2-5, y 0-1) y sus lados
        if (y1 !== y2 || y1 > 1) return false;
        var a = Math.min(x1, x2), b = Math.max(x1, x2);
        return b - a === 1 && (a === 1 || a === 5);
      } },
    // El Altozano: sin río, cuatro niveles de altura, riscos al oeste y al este, camino de tierra que sube hasta la meseta norte.
    hills: { id: 'hills', name: 'El Altozano', torches: [[1, 1, 0.3, 0.3, 0], [6, 1, -0.3, 0.3, 0], [3, 4, 0.4, 0, 0]], rows: [
      'R2 2 2 2 2 2 2 T2 1 1',
      '2 2 2 2 2 2 2 2 1 0',
      '3 2 2 D2 2 2 D2 1 1 0',
      '3 3 1 D1 D1 2 1 1 0 0',
      '1 1 1 D1 D1 1 1 T1 0 0',
      'T0 0 0 D0 D0 0 R0 0 1 2',
      '0 0 0 D0 0 0 0 1 2 3',
      '0 1 0 D0 D0 0 T0 0 1 2',
      '0 0 0 0 D0 D0 0 0 0 1',
      '0 0 0 0 0 D0 0 0 0 0'] },
    // El claro del bosque: mucha tierra, algún árbol y roca, alturas 0-3 con un risco al oeste (x1/x2, fila 3) y subida central de tierra.
    forest: { id: 'forest', name: 'El claro del bosque', torches: [[2, 2, 0.3, 0.3, 0], [6, 2, -0.3, 0.3, 0], [4, 6, 0.4, 0, 0]], rows: [
      'T2 2 2 3 3 3 2 T2 2 T1',
      '2 2 D2 2 2 2 D2 2 1 1',
      '3 2 2 D2 D2 2 2 1 1 0',
      'T3 3 1 D1 D1 1 1 R1 0 0',
      '1 1 1 D1 D1 D1 1 1 T1 0',
      'R1 0 0 D0 D1 1 0 0 0 T0',
      '0 D0 D0 D0 0 0 T0 0 1 2',
      '0 T0 D0 D0 D0 0 0 0 1 2',
      '0 0 D0 0 D0 D0 D0 0 0 1',
      '0 R0 0 0 0 D0 D0 D0 0 0'] },
    // La loma de los orcos: la altura está del lado de los héroes (meseta de altura 3 al sur) y los enemigos empiezan en la hondonada (altura 0) al norte; camino de tierra en rampa y un risco al oeste.
    orcridge: { id: 'orcridge', name: 'La loma de los orcos', torches: [[2, 6, 0.3, 0.3, 0], [6, 6, -0.3, 0.3, 0], [3, 3, 0.4, 0, 0]], rows: [
      '0 0 T0 0 0 0 0 T0 0 0',
      '0 D0 0 0 0 0 D0 0 0 0',
      '0 0 0 D0 0 0 0 R0 0 0',
      '1 0 D0 D0 D0 0 0 0 1 1',
      '3 1 1 D1 D1 1 1 1 2 2',
      '3 2 2 D2 D2 2 2 R2 3 3',
      '3 3 3 D3 D3 3 3 3 3 3',
      'T3 3 D3 D3 D3 3 3 3 T3 3',
      '3 3 3 D3 3 D3 3 3 3 3',
      '3 R3 3 3 3 3 3 3 3 3'] },
    // Escenarios del cementerio (tema 'grave': todo oscuro; árboles = árboles muertos, rocas = lápidas y sarcófagos).
    crypt: { id: 'crypt', theme: 'grave', name: 'La cripta olvidada', torches: [[1, 3, 0.3, 0.3, 0], [8, 3, -0.3, 0.3, 0], [4, 6, 0, -0.3, 0]], rows: [
      'R2 2 T2 2 2 2 2 T2 2 R2',
      '2 2 2 2 D2 2 2 2 2 2',
      '2 R2 2 2 2 2 2 2 R2 2',
      '1 1 D1 D1 D1 D1 D1 D1 1 1',
      'R1 1 1 R1 1 1 R1 1 1 R1',
      '1 0 0 D0 D0 D0 0 0 0 1',
      '0 R0 0 0 0 0 0 0 R0 0',
      '0 0 0 R0 D0 0 R0 0 0 0',
      '0 0 0 D0 0 D0 0 0 0 0',
      'R0 0 0 0 0 0 0 0 0 R0'] },
    graves: { id: 'graves', theme: 'grave', name: 'El camposanto', torches: [[2, 4, 0.3, 0, 0], [7, 5, -0.3, 0, 0], [4, 0, 0, 0.3, 0]], rows: [
      'T0 0 0 R0 0 0 R0 0 0 T0',
      '0 R0 0 0 0 0 0 0 R0 0',
      '0 0 0 0 D0 0 0 0 0 T0',
      '2 2 1 1 D1 1 1 0 0 0',
      '2 0 1 R1 1 1 R1 1 0 R0',
      '0 0 D0 0 0 D0 0 0 T0 0',
      'T0 0 0 R0 0 0 0 R0 0 0',
      '0 R0 0 0 D0 0 0 0 R0 0',
      '0 0 0 D0 0 D0 0 0 0 T0',
      'R0 0 T0 0 0 0 R0 0 0 0'] },
    // Caverna (tema 'cave': oscura y azulada; árboles = cristales, rocas = estalagmitas). Para el ejército de espectros.
    cavern: { id: 'cavern', theme: 'cave', name: 'La caverna', torches: [[1, 3, 0.3, 0.3, 0], [8, 3, -0.3, 0.3, 0], [4, 6, 0, -0.3, 0]], rows: [
      'R2 2 T2 2 2 2 T2 2 2 R2',
      '2 2 2 2 D2 2 2 2 R2 2',
      'R2 2 2 2 2 2 2 2 2 2',
      '1 1 R1 D1 D1 D1 1 R1 1 1',
      'R1 1 1 D1 1 D1 1 1 1 T1',
      '0 1 0 0 D0 0 0 1 0 0',
      'T0 0 R0 0 0 0 R0 0 0 T0',
      '0 0 0 0 D0 0 0 0 0 0',
      '0 R0 0 D0 0 D0 0 R0 0 0',
      'R0 0 0 0 0 0 0 0 0 R0'] },
    // Sala de la torre (tema 'hall': suelo de piedra, braseros = árboles, columnas = rocas). Escenario del nivel 5.
    hall: { id: 'hall', theme: 'hall', name: 'La sala de la torre', torches: [[1, 3, 0.3, 0.3, 0], [8, 3, -0.3, 0.3, 0], [4, 6, 0, -0.3, 0]], rows: [
      'R1 1 T1 1 1 1 1 T1 1 R1',
      '1 1 1 1 D1 D1 1 1 1 1',
      '1 R1 1 1 1 1 1 1 R1 1',
      '1 1 1 1 1 1 1 1 1 1',
      '0 0 D0 D0 D0 D0 D0 D0 0 0',
      '0 0 0 0 D0 D0 0 0 0 0',
      '0 R0 0 0 0 0 0 0 R0 0',
      'T0 0 0 0 0 0 0 0 0 T0',
      '0 R0 0 0 D0 D0 0 R0 0 0',
      'R0 0 0 0 0 0 0 0 0 R0'] },
    bonehill: { id: 'bonehill', theme: 'grave', name: 'La colina de los huesos', torches: [[1, 1, 0.3, 0.3, 0], [8, 1, -0.3, 0.3, 0], [3, 5, 0.4, 0, 0]], rows: [
      '3 3 T3 3 3 3 3 T3 3 3',
      '3 R3 3 3 D3 3 3 3 R3 3',
      '3 3 3 3 3 D3 3 3 3 3',
      '1 1 D2 D2 D2 D2 D2 1 1 1',
      '0 0 1 D1 D1 D1 1 0 0 0',
      '0 R0 0 0 D0 0 0 0 R0 0',
      'T0 0 0 0 0 0 0 0 0 T0',
      '0 0 0 R0 D0 0 R0 0 0 0',
      '0 0 0 D0 0 D0 0 0 0 0',
      'R0 0 0 0 0 0 0 0 0 R0'] }
  };
  var LV = 0.5; // altura de un nivel en unidades de mundo
  var N = 10;
  var cells = [], wallFn = null;

  function parse(tok) {
    if (tok === '~') return { h: -1, type: 'deep' };
    if (tok === 'w') return { h: 0, type: 'ford' };
    if (tok === 'B') return { h: 1, type: 'bridge' };
    if (tok.charAt(0) === 'T') return { h: +tok.charAt(1), type: 'tree' };
    if (tok.charAt(0) === 'R') return { h: +tok.charAt(1), type: 'rock' };
    if (tok.charAt(0) === 'D') return { h: +tok.charAt(1), type: 'ground', soil: true };
    return { h: +tok, type: 'ground' };
  }
  var M = TT.Map = {
    N: N, LV: LV, cells: cells, id: 'river', maps: MAPS,
    // Cambia de escenario (TT.Map.cells y TT.Props.torches se sustituyen; los módulos de vista leen M.cells al construir).
    use: function (id) {
      var d = MAPS[id] || MAPS.river; M.id = d.id; M.name = d.name; M.theme = d.theme || ''; wallFn = d.wall || null;
      var out = [];
      for (var y = 0; y < N; y++) { var row = [], toks = d.rows[y].split(' '); for (var x = 0; x < N; x++) { var c = parse(toks[x]); c.x = x; c.y = y; row.push(c); } out.push(row); }
      M.cells = out; if (TT.Props) TT.Props.torches = (d.torches || []).slice();
      return M;
    },
    inBounds: function (x, y) { return x >= 0 && y >= 0 && x < N && y < N; },
    get: function (x, y) { return M.inBounds(x, y) ? M.cells[y][x] : null; },
    // Altura de la superficie donde se pisa (en unidades de mundo).
    topY: function (x, y) {
      var c = M.get(x, y);
      if (c.type === 'deep') return -0.1;
      if (c.type === 'ford') return 0.15;
      return (c.h + 1) * LV;
    },
    walkable: function (x, y) {
      var c = M.get(x, y);
      return !!c && c.type !== 'deep' && c.type !== 'tree' && c.type !== 'rock';
    },
    cost: function (x, y) { return M.get(x, y).type === 'ford' ? 2 : 1; },
    // Paso permitido entre vecinas: diferencia de nivel <= 1 y sin muro entre ambas.
    wall: function (x1, y1, x2, y2) { return !!wallFn && wallFn(x1, y1, x2, y2); },
    canStep: function (x1, y1, x2, y2) {
      if (!M.walkable(x2, y2) || M.wall(x1, y1, x2, y2)) return false;
      return Math.abs(M.get(x1, y1).h - M.get(x2, y2).h) <= 1;
    },
    // Casillas alcanzables con presupuesto de movimiento (Dijkstra simple).
    reach: function (sx, sy, mv, blocked) {
      var best = {}, open = [{ x: sx, y: sy, c: 0 }], out = [];
      best[sx + ',' + sy] = 0;
      var D = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      while (open.length) {
        open.sort(function (a, b) { return a.c - b.c; });
        var cur = open.shift();
        if (cur.c > best[cur.x + ',' + cur.y]) continue; // duplicado peor
        out.push(cur);
        for (var i = 0; i < 4; i++) {
          var nx = cur.x + D[i][0], ny = cur.y + D[i][1];
          if (!M.inBounds(nx, ny) || !M.canStep(cur.x, cur.y, nx, ny)) continue;
          if (blocked && blocked(nx, ny)) continue;
          var nc = cur.c + M.cost(nx, ny), k = nx + ',' + ny;
          if (nc > mv || (best[k] !== undefined && best[k] <= nc)) continue;
          best[k] = nc;
          open.push({ x: nx, y: ny, c: nc, p: cur });
        }
      }
      return out;
    },
    label: function (x, y) { return 'ABCDEFGHIJ'.charAt(x) + (y + 1); }
  };

  // Decorado no ligado a casillas: x,y de casilla + desplazamiento en mundo.
  TT.Props = {
    torches: [], flags: []                                  // las antorchas las pone cada escenario (MAPS[id].torches)
  };
  M.use('river');
})();
// FIN DE ARCHIVO
