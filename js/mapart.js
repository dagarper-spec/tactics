// Dibujo del mapa de la run (SVG): hierba, montañas, castillo, río con puentes, caminos, bosque, casitas, aldea y detalles en los nodos (hoguera, tienda...). Solo vista.
window.TT = window.TT || {};
(function () {
  var A = TT.MapArt = { W: 300, PAD: 40, STEP: 74, X: [60, 150, 240] };
  A.pos = function (n, F) { return { x: A.X[n.col], y: (F - n.floor + 0.5) * A.STEP }; };
  function P(a) { return a.map(function (v) { return +v.toFixed(1); }).join(' '); }
  function poly(pts, fill, extra) { return '<polygon points="' + P(pts) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, extra) { return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function mountain(x, y, w, h) {
    return poly([x - w, y, x, y - h, x + w, y], '#6b6f8c') + poly([x, y - h, x + w, y, x + w * 0.15, y], '#4d516c') +
      poly([x - w * 0.3, y - h * 0.7, x, y - h, x + w * 0.3, y - h * 0.7, x + w * 0.1, y - h * 0.6, x - w * 0.1, y - h * 0.72], '#eef2f8');
  }
  function pine(x, y, s) {
    return '<ellipse cx="' + x + '" cy="' + (y + 5) + '" rx="' + 6 * s + '" ry="' + 2 * s + '" fill="#000" opacity=".18"/>' + rect(x - 1.5, y, 3, 5, '#5a3a1e') +
      poly([x - 6 * s, y + 1, x, y - 10 * s, x + 6 * s, y + 1], '#2d5a2e') + poly([x - 5 * s, y - 4 * s, x, y - 14 * s, x + 5 * s, y - 4 * s], '#3d7a3a');
  }
  function house(x, y, s, wall, roof) {
    return '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="' + 11 * s + '" ry="' + 3 * s + '" fill="#000" opacity=".2"/>' + rect(x - 8 * s, y - 9 * s, 16 * s, 10 * s, wall) +
      poly([x - 10 * s, y - 9 * s, x, y - 18 * s, x + 10 * s, y - 9 * s], roof) + rect(x - 2 * s, y - 6 * s, 4 * s, 7 * s, '#4b2e1b') + rect(x + 3.5 * s, y - 7 * s, 3 * s, 3 * s, '#f0d070');
  }
  function tent(x, y, c) { return '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="12" ry="3" fill="#000" opacity=".2"/>' + poly([x - 11, y, x, y - 17, x + 11, y], c) + poly([x, y - 17, x + 11, y, x + 2, y], '#00000033') + poly([x - 3, y, x, y - 8, x + 3, y], '#3b2214'); }
  function fire(x, y) {
    return rect(x - 7, y - 1, 14, 3, '#5a3a1e', ' transform="rotate(12 ' + x + ' ' + y + ')"') + rect(x - 7, y - 1, 14, 3, '#7a4a28', ' transform="rotate(-12 ' + x + ' ' + y + ')"') +
      '<ellipse class="flame" cx="' + x + '" cy="' + (y - 5) + '" rx="4.5" ry="7" fill="#f08a30"/><ellipse class="flame" cx="' + x + '" cy="' + (y - 4) + '" rx="2.4" ry="4.5" fill="#ffe070"/>';
  }
  function stall(x, y) { var s = ''; for (var i = 0; i < 5; i++) s += rect(x - 12 + i * 5, y - 14, 5, 7, i % 2 ? '#f2eadb' : '#c0463a'); return rect(x - 11, y - 7, 2, 8, '#5a3a1e') + rect(x + 9, y - 7, 2, 8, '#5a3a1e') + rect(x - 11, y - 1, 22, 3, '#8a5a30') + s; }
  function flag(x, y) { return rect(x - 1, y - 18, 2, 20, '#4b2e1b') + poly([x + 1, y - 18, x + 12, y - 14, x + 1, y - 10], '#c0463a'); }
  function castle(x, y) {
    var s = rect(x - 30, y - 30, 60, 34, '#7b7f92') + rect(x - 52, y - 46, 20, 52, '#8a8ea0') + rect(x + 32, y - 46, 20, 52, '#8a8ea0') + rect(x - 30, y - 30, 60, 3, '#a0a4b4'), i;
    for (i = 0; i < 5; i++) s += rect(x - 30 + i * 12.5, y - 35, 7, 6, '#7b7f92');
    s += poly([x - 55, y - 46, x - 42, y - 64, x - 29, y - 46], '#9c3a3a') + poly([x + 29, y - 46, x + 42, y - 64, x + 55, y - 46], '#9c3a3a') + rect(x - 45, y - 36, 5, 9, '#2a2038') + rect(x + 40, y - 36, 5, 9, '#2a2038');
    return s + rect(x - 11, y - 14, 22, 18, '#2a2038') + rect(x + 41, y - 76, 1.5, 14, '#4b2e1b') + poly([x + 42.5, y - 76, x + 54, y - 72, x + 42.5, y - 68], '#e8c868');
  }

  A.svg = function (m, F, cur) {
    var W = A.W, H = F * A.STEP + A.PAD, r = TT.RunMap.rng(m.seed + 11), N = Object.keys(m.nodes).map(function (k) { return m.nodes[k]; }), segs = [], roads = '', hot = '', s = '', i, k;
    function R(a, b) { return a + r() * (b - a); }
    function seg(a, b) { var mx = (a.x + b.x) / 2 + R(-14, 14), my = (a.y + b.y) / 2; segs.push([a, b]); return 'M' + P([a.x, a.y]) + ' Q' + P([mx, my, b.x, b.y]); }
    var yR = (F - 5) * A.STEP, riv = function (x) { return yR + 10 * Math.sin(x / 38) + 4 * Math.sin(x / 13); };
    // hierba y manchas
    s += '<defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b8a52"/><stop offset="1" stop-color="#4c7a3a"/></linearGradient></defs>' + rect(0, 0, W, H, 'url(#gr)');
    for (i = 0; i < 22; i++) s += '<ellipse cx="' + R(0, W).toFixed(0) + '" cy="' + R(60, H).toFixed(0) + '" rx="' + R(14, 34).toFixed(0) + '" ry="' + R(6, 14).toFixed(0) + '" fill="' + (i % 2 ? '#62965a' : '#447033') + '" opacity=".45"/>';
    // montañas: cordillera al norte y laderas a los lados
    for (k = 0; k < 2; k++) for (i = -10 + k * 18; i < W + 40; i += 36) s += mountain(i, 100 - k * 6, R(26, 40), R(40, 80) - k * 8);
    s += '<ellipse cx="150" cy="102" rx="190" ry="14" fill="#4a7a3c"/>';
    for (i = 150; i < H - 130; i += 118) { s += mountain(-4, i + 46, R(30, 40), R(44, 64)); s += mountain(W + 4, i + 86, R(30, 40), R(44, 64)); }
    // río (con brillo animado)
    var rp = 'M-10 ' + riv(-10).toFixed(1); for (i = 0; i <= W + 10; i += 8) rp += ' L' + i + ' ' + riv(i).toFixed(1);
    s += '<path d="' + rp + '" stroke="#2a5a88" stroke-width="24" fill="none" stroke-linecap="round"/><path d="' + rp + '" stroke="#3f7fb8" stroke-width="18" fill="none"/><path class="rv" d="' + rp + '" stroke="#bfe0f5" stroke-width="2" fill="none" stroke-dasharray="6 14" opacity=".7"/>';
    // caminos entre nodos (y de la aldea a los del piso 1)
    var vil = { x: 150, y: F * A.STEP + 10 };
    N.forEach(function (n) { var a = A.pos(n, F); n.next.forEach(function (t) { var b = A.pos(m.nodes[t], F), d = seg(a, b); roads += d + '|'; if (cur === n.id) hot += d + '|'; }); if (n.floor === 1) { var d2 = seg(vil, a); roads += d2 + '|'; if (!cur) hot += d2 + '|'; } });
    roads = roads.split('|').filter(Boolean);
    roads.forEach(function (d) { s += '<path d="' + d + '" stroke="#6e4f28" stroke-width="12" fill="none" stroke-linecap="round"/>'; });
    roads.forEach(function (d) { s += '<path d="' + d + '" stroke="#cfae72" stroke-width="8" fill="none" stroke-linecap="round"/>'; });
    hot.split('|').filter(Boolean).forEach(function (d) { s += '<path d="' + d + '" stroke="#fff3c0" stroke-width="2" fill="none" stroke-dasharray="5 5" class="hot"/>'; });
    segs.forEach(function (sg) {                                          // puentes donde un camino cruza el río
      var a = sg[0], b = sg[1]; if ((a.y - yR) * (b.y - yR) < 0) { var t = (yR - a.y) / (b.y - a.y), x = a.x + t * (b.x - a.x), ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
        s += '<g transform="translate(' + x.toFixed(1) + ' ' + riv(x).toFixed(1) + ') rotate(' + ang.toFixed(0) + ')">' + rect(-16, -8, 32, 16, '#8a5a30', ' stroke="#3b2214" stroke-width="1.5"') + rect(-9, -8, 2, 16, '#3b2214') + rect(-1, -8, 2, 16, '#3b2214') + rect(7, -8, 2, 16, '#3b2214') + '</g>'; } });
    // aldea al sur y castillo al norte
    s += castle(150, 60) + house(48, F * A.STEP + 26, 1.1, '#d9c7a0', '#9c4a3a') + house(250, F * A.STEP + 24, 1, '#c9a98a', '#3f6fa8') + house(104, F * A.STEP + 30, 0.9, '#e8d9b8', '#8a3a2a');
    // bosque y casitas sueltas, lejos de nodos, caminos y río
    function free(x, y, d) {
      if (Math.abs(y - riv(x)) < 20) return false;
      for (var j = 0; j < N.length; j++) { var p = A.pos(N[j], F); if (Math.abs(p.x - x) < 40 && Math.abs(p.y - y) < 40) return false; }
      for (j = 0; j < segs.length; j++) { var a = segs[j][0], b = segs[j][1], dx = b.x - a.x, dy = b.y - a.y, u = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy))), qx = a.x + u * dx - x, qy = a.y + u * dy - y; if (qx * qx + qy * qy < d * d) return false; }
      return y > 110 && y < H - 50;
    }
    var trees = [], t;
    for (i = 0; i < 150 && trees.length < 46; i++) { var x = R(6, W - 6), y = R(112, H - 52); if (free(x, y, 18)) trees.push([x, y, R(0.8, 1.25)]); }
    trees.sort(function (a, b) { return a[1] - b[1]; }).forEach(function (q) { s += pine(q[0], q[1], q[2]); });
    var hs = 0; for (i = 0; i < 80 && hs < 5; i++) { var hx = R(20, W - 20), hy = R(130, H - 70); if (free(hx, hy, 30)) { s += house(hx, hy, 0.85, hs % 2 ? '#d9c7a0' : '#c9a98a', hs % 3 ? '#9c4a3a' : '#5a7a4a'); hs++; } }
    // detalles junto a los nodos
    N.forEach(function (n) {
      var p = A.pos(n, F), dx = n.col === 2 ? -38 : 38, x = p.x + dx, y = p.y + 8;
      if (n.type === 'camp') s += tent(x, y, '#d9c7a0') + fire(x + (dx > 0 ? 16 : -16), y + 2);
      else if (n.type === 'rest') s += tent(x, y, '#5a8a5a');
      else if (n.type === 'shop') s += stall(x, y);
      else if (n.type === 'elite') s += flag(x, y);
    });
    return s;
  };
})();
// FIN DE ARCHIVO
