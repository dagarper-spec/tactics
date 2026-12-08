// Iconos de tipos de daño (forma propia + color, para no depender solo del color). Solo vista.
window.TT = window.TT || {};
(function () {
  var PX = TT.PX, P = TT.PAL;
  var ROWS = {
    slash:  ['.....##', '....###', '...###.', '..###..', '.###...', '###....', '##.....'],
    blunt:  ['.#####.', '.#####.', '.#####.', '...#...', '...#...', '...#...', '...#...'],
    pierce: ['...#...', '..###..', '.#.#.#.', '...#...', '...#...', '...#...', '...#...'],
    fire:   ['...#...', '..##...', '..###..', '.#####.', '.#####.', '.#####.', '..###..'],
    ice:    ['...#...', '.#.#.#.', '..###..', '#######', '..###..', '.#.#.#.', '...#...'],
    light:  ['#..#..#', '.#.#.#.', '..###..', '###.###', '..###..', '.#.#.#.', '#..#..#']
  };
  var BOOST = ['...#...', '..###..', '.#####.', '#######', '..###..', '..###..', '..###..'];
  var SHIELD = ['.#######.', '#########', '#########', '#########', '#########', '.#######.', '..#####..', '...###...', '....#....'];
  var OUT = '#14121F';
  var cache = {}, urls = {};

  var I = TT.Icons = {};

  // Icono de un tipo con contorno oscuro. scale = píxeles por celda.
  I.canvas = function (type, scale) {
    var k = type + scale;
    if (!cache[k]) cache[k] = TT.Sprites.outline(PX.fromRows(ROWS[type], { '#': P.dmg[type] }, scale), OUT);
    return cache[k];
  };
  I.shield = function (color, scale) {
    return TT.Sprites.outline(PX.fromRows(SHIELD, { '#': color }, scale), OUT);
  };
  // Flecha hacia arriba: puntos de Potenciar.
  I.boost = function (scale) { return TT.Sprites.outline(PX.fromRows(BOOST, { '#': P.state.boost }, scale), OUT); };
  // ---- Low poly: iconos vectoriales de caras planas (claras/oscuras) con contorno achaflanado, a juego con los marcos del juego ----
  function mix(h, t, k) { var n = parseInt(h.slice(1), 16), c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (v) { return Math.round(v + (t - v) * k); }); return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join(''); }
  function poly(pts, fill, ns) { return '<polygon points="' + pts + '" fill="' + fill + '"' + (ns ? ' stroke="none"' : '') + '/>'; }
  function star(cx, cy, r1, r2, n, c) {                                    // estrella en abanico de triángulos alternando claro/oscuro
    var v = [], o = '', i; for (i = 0; i < n * 2; i++) { var a = Math.PI * i / n - Math.PI / 2, r = i % 2 ? r2 : r1; v.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    o = poly(v.join(' '), c);                                              // silueta con contorno; las caras internas van sin él
    for (i = 0; i < v.length; i++) { var q = v[(i + 1) % v.length]; o += poly(cx + ',' + cy + ' ' + v[i] + ' ' + q, i % 2 ? mix(c, 0, 0.3) : mix(c, 255, 0.35), true); } return o;
  }
  var LP = {                                                              // viewBox 24x24; c = color base
    slash: function (c) { return poly('21,3 6.5,13.5 9,16', mix(c, 255, 0.45)) + poly('21,3 9,16 11,17.5', mix(c, 0, 0.2)) + poly('4.5,13 7,11 14,18 12,20.5', '#8a6a3a') + poly('10.5,17.5 12.5,19.5 6,23 4,21', '#5a4328'); },
    blunt: function (c) { return poly('12,2 18,6 18,12 12,16', mix(c, 0, 0.25)) + poly('12,2 6,6 6,12 12,16', mix(c, 255, 0.3)) + poly('11,15 13,15 13,22 11,22', '#8a6a3a'); },
    pierce: function (c) { return poly('12,1 17,11 12,16', mix(c, 0, 0.25)) + poly('12,1 7,11 12,16', mix(c, 255, 0.35)) + poly('11.2,15 12.8,15 12.8,23 11.2,23', '#8a6a3a'); },
    fire: function (c) { return poly('12,2 17,9 19,14 16,21 12,22', mix(c, 0, 0.2)) + poly('12,2 8,10 5,14 8,21 12,22', c) + poly('12,10 15,15 14,20 12,21', '#ffe08a') + poly('12,10 9,15 10,20 12,21', '#ffc14a'); },
    ice: function (c) { return poly('12,1 7,9 12,9', mix(c, 255, 0.5)) + poly('12,1 17,9 12,9', mix(c, 255, 0.2)) + poly('7,9 12,23 12,9', mix(c, 0, 0.1)) + poly('17,9 12,23 12,9', mix(c, 0, 0.35)); },
    light: function (c) { return star(12, 12, 11, 4.5, 8, c); },
    shield: function (c) { return poly('12,2 3,5 4,14 12,22', mix(c, 255, 0.3)) + poly('12,2 21,5 20,14 12,22', mix(c, 0, 0.25)) + poly('12,7 8,8.5 8.5,13 12,17', mix(c, 255, 0.6)) + poly('12,7 16,8.5 15.5,13 12,17', mix(c, 255, 0.35)); },
    boost: function (c) { return poly('12,2 3,12 9,12 9,22 12,22', mix(c, 255, 0.35)) + poly('12,2 21,12 15,12 15,22 12,22', mix(c, 0, 0.2)); }
  };
  var lpUrls = {};
  function svg(name, color) {
    var k = name + color; if (lpUrls[k]) return lpUrls[k];
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke="#2b1d13" stroke-width="1.3" stroke-linejoin="bevel">' + LP[name](color) + '</g></svg>';
    return lpUrls[k] = 'data:image/svg+xml,' + encodeURIComponent(s);
  }
  I.shieldUrl = function (color) { return svg('shield', color); };
  I.boostUrl = function () { return svg('boost', P.state.boost); };
  // Data URL para usar en <img> dentro del HUD (low poly: vectorial).
  I.url = function (type) {
    if (TT.LP && LP[type]) return svg(type, P.dmg[type]);
    if (!urls[type]) urls[type] = I.canvas(type, 3).toDataURL();
    return urls[type];
  };
})();
// FIN DE ARCHIVO
