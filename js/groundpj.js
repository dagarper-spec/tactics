// Suelo del pueblo con pixel art de Pixeljad (16 px por baldosa, 2x2 baldosas por casilla = 32 px/casilla). Solo dibuja: sin lógica de juego.
// Atlas img/env/pj_terrain.png: fila 0 = césped + 6 detalles; fila 1 = tierra + 5 detalles; filas 2-4 = parche de tierra 3x3 (bordes y esquinas).
window.TT = window.TT || {};
(function () {
  var G = TT.GroundPJ = {}, B = 16;
  var GD = [3, 6, 3, 6, 3, 6, 2, 5, 3, 6, 2, 1];                       // detalles de césped (matas más frecuentes que flores y piedras)
  var NOTCH = ['#A9CC52', '#75A44C', '#477E47', '#4C2F33'];       // muesca de esquina interior: césped, borde medio, oscuro, tierra oscura

  function hash(x, y, s) { var h = Math.imul(x + 1, 374761393) ^ Math.imul(y + 1, 668265263) ^ Math.imul(s + 7, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return (h ^ (h >>> 16)) >>> 0; }
  function isPath(a, c) { return c === ',' || c === 'x' || (a.def.doors[c] && c !== 'x'); }

  // Esquina interior (hueco de césped en un cruce): arco pintado sobre la baldosa de tierra lisa. q: 0 NO, 1 NE, 2 SO, 3 SE.
  function notch(g, x, y, q) {
    for (var j = 0; j < 5; j++) for (var i = 0; i < 5; i++) {
      var d = Math.sqrt((i + 0.5) * (i + 0.5) + (j + 0.5) * (j + 0.5)), k = d < 2.2 ? 0 : d < 3.2 ? 1 : d < 4.2 ? 2 : d < 5 ? 3 : -1;
      if (k < 0) continue;
      g.fillStyle = NOTCH[k]; g.fillRect(x + ((q & 1) ? B - 1 - i : i), y + ((q & 2) ? B - 1 - j : j), 1, 1);
    }
  }

  // build(a, M, atlas): lienzo de (W+2M)x(H+2M) casillas a 32 px. La plaza ':' lleva adoquines; ',' y puertas, camino de tierra con borde.
  G.build = function (a, M, atlas) {
    var W = a.W + 2 * M, H = a.H + 2 * M, SW = W * 2, SH = H * 2, PX = TT.PX, o = PX.canvas(W * 32, H * 32), g = o.getContext('2d');
    var cb = TT.Pack && TT.Pack.img('cx_cobble'), vars = [], co = [PX.stoneTile('#9A9488', 2), PX.stoneTile('#8A8478', 6)];
    g.imageSmoothingEnabled = false;
    if (cb) for (var v = 0; v < 4; v++) {                         // 2 baldosas de adoquín x (normal, espejada) = 4 variantes de 32 px
      var vc = PX.canvas(32, 32), vg = vc.getContext('2d'); if (v & 1) { vg.translate(32, 0); vg.scale(-1, 1); }
      vg.drawImage(cb, (v >> 1) * 32, 0, 32, 32, 0, 0, 32, 32); vars.push(vc);
    }
    function ch(sx, sy) { return TT.Areas.ch(a, (sx >> 1) - M, (sy >> 1) - M); }
    function dirt(sx, sy) { if (sx < 0 || sy < 0 || sx >= SW || sy >= SH) return false; var c = ch(sx, sy); return c === ':' || c === 'w' || isPath(a, c); }
    function put(cx, cy, x, y) { g.drawImage(atlas, cx * B, cy * B, B, B, x * B, y * B, B, B); }
    for (var y = 0; y < SH; y++) for (var x = 0; x < SW; x++) {
      var c = ch(x, y), h = hash(x, y, 1), k = h % 100;
      if (c === ':' || c === 'w') {
        if (vars.length) { var hv = hash(x >> 1, y >> 1, 3) & 3; g.drawImage(vars[hv], (x & 1) * B, (y & 1) * B, B, B, x * B, y * B, B, B); } else g.drawImage(co[(x + y) % 2], x * B, y * B, B, B);
        continue;
      }
      if (!dirt(x, y)) { var d = k < 9 ? GD[(h >>> 8) % GD.length] : 0; put(d, 0, x, y); continue; }
      var n = dirt(x, y - 1), e = dirt(x + 1, y), s = dirt(x, y + 1), w = dirt(x - 1, y), tx = 1, ty = 1;
      if (!n) ty = 0; else if (!s) ty = 2;
      if (!w) tx = 0; else if (!e) tx = 2;
      if (tx === 1 && ty === 1) {                                  // interior: tierra lisa con algún guijarro y muescas en esquinas interiores
        put(k < 18 ? 1 + (h >>> 8) % 5 : 0, 1, x, y);
        if (!dirt(x - 1, y - 1)) notch(g, x * B, y * B, 0);
        if (!dirt(x + 1, y - 1)) notch(g, x * B, y * B, 1);
        if (!dirt(x - 1, y + 1)) notch(g, x * B, y * B, 2);
        if (!dirt(x + 1, y + 1)) notch(g, x * B, y * B, 3);
      } else put(tx, 2 + ty, x, y);
    }
    // Relieve: borde claro arriba/izquierda y oscuro abajo/derecha en la plaza, y sombra sobre lo que la rodea (luz desde el noroeste).
    function plz(sx, sy) { if (sx < 0 || sy < 0 || sx >= SW || sy >= SH) return false; var c = ch(sx, sy); return c === ':' || c === 'w'; }
    for (y = 0; y < SH; y++) for (x = 0; x < SW; x++) {
      var px = x * B, py = y * B;
      if (plz(x, y)) {
        if (!plz(x, y - 1)) { g.fillStyle = 'rgba(245,235,205,.55)'; g.fillRect(px, py, B, 2); }
        if (!plz(x - 1, y)) { g.fillStyle = 'rgba(245,235,205,.35)'; g.fillRect(px, py, 2, B); }
        if (!plz(x, y + 1)) { g.fillStyle = 'rgba(35,24,14,.6)'; g.fillRect(px, py + B - 3, B, 3); g.fillStyle = 'rgba(35,24,14,.3)'; g.fillRect(px, py + B - 5, B, 2); }
        if (!plz(x + 1, y)) { g.fillStyle = 'rgba(35,24,14,.5)'; g.fillRect(px + B - 3, py, 3, B); }
      } else {
        if (plz(x, y - 1)) { g.fillStyle = 'rgba(15,10,5,.35)'; g.fillRect(px, py, B, 4); g.fillStyle = 'rgba(15,10,5,.18)'; g.fillRect(px, py + 4, B, 3); }
        if (plz(x - 1, y)) { g.fillStyle = 'rgba(15,10,5,.3)'; g.fillRect(px, py, 4, B); }
      }
    }
    return o;
  };
})();
// FIN DE ARCHIVO
