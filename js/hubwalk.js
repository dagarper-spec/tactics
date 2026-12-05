// Caminos por el pueblo low poly: rejilla fina que rodea edificios y objetos. Sin vista.
window.TT = window.TT || {};
(function () {
  var N = 0.2, R = 0.22, W = 41, H = 59;                 // casilla, radio del personaje y tamaño de la rejilla (8 x 11,6)
  var BOXES = [[0.65, 0.8, 2.95, 2.75], [3.95, 0.45, 7.25, 2.95], [0.35, 6.65, 2.65, 8.75], [2.7, 7.7, 3.4, 8.3], [0.35, 3.34, 2.65, 3.46]];   // casa, taberna, herrería, fragua, valla
  var DISCS = [[3.2, 5.4, 0.6], [6.4, 4.85, 0.5], [7.7, 3.25, 0.45], [3.35, 8.65, 0.3], [0.7, 9.0, 0.45], [2.85, 10.4, 0.2], [5.15, 10.4, 0.2], [4.75, 4.5, 0.12], [2.9, 9.2, 0.25], [5.6, 3.6, 0.25]];
  var solid = null;
  function free(x, z) {
    return !BOXES.some(function (b) { return x > b[0] - R && x < b[2] + R && z > b[1] - R && z < b[3] + R; }) &&
      !DISCS.some(function (d) { return Math.hypot(x - d[0], z - d[1]) < d[2] + R; });
  }
  function build() { solid = []; for (var j = 0; j < H; j++) for (var i = 0; i < W; i++) solid.push(!free(i * N, j * N)); }
  function cell(p) { return Math.max(0, Math.min(W - 1, Math.round(p.x / N))) + W * Math.max(0, Math.min(H - 1, Math.round(p.z / N))); }
  function clear(a, b) { var n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.02); for (var i = 1; i < n; i++) if (!free(a.x + (b.x - a.x) * i / n, a.z + (b.z - a.z) * i / n)) return false; return true; }

  TT.HubWalk = {
    free: free,
    // Dónde se coloca David para cada destino.
    STOP: { house: { x: 1.8, z: 3.8 }, smith: { x: 3.75, z: 9.3 }, bar: { x: 4.85, z: 3.7 }, gate: { x: 4, z: 10.85 }, archer: { x: 4.9, z: 4.9 }, mage: { x: 7.45, z: 5.35 }, cleric: { x: 6.3, z: 6.5 } },
    // Puntos a recorrer desde a hasta b ({x,z}), sin incluir a. Si no hay camino, va en línea recta.
    path: function (a, b) {
      if (!solid) build();
      var s = cell(a), t = cell(b), prev = {}, q = [s]; prev[s] = s;
      for (var h = 0; h < q.length && prev[t] === undefined; h++) {
        var c = q[h], x = c % W, y = (c - x) / W;
        [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (d) {
          var nx = x + d[0], ny = y + d[1], n = nx + W * ny;
          if (nx < 0 || ny < 0 || nx >= W || ny >= H || prev[n] !== undefined || (solid[n] && n !== t)) return;
          prev[n] = c; q.push(n);
        });
      }
      if (prev[t] === undefined) return [{ x: b.x, z: b.z }];
      var pts = [{ x: b.x, z: b.z }];
      for (var k = prev[t]; k !== s; k = prev[k]) pts.unshift({ x: (k % W) * N, z: Math.floor(k / W) * N });
      var out = [], from = a, i = 0;                     // recorta puntos intermedios con línea despejada
      while (i < pts.length) { var j = pts.length - 1; while (j > i && !clear(from, pts[j])) j--; out.push(from = pts[j]); i = j + 1; }
      return out;
    }
  };
})();
// FIN DE ARCHIVO
