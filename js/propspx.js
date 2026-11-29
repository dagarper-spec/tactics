// Objetos del pueblo con pixel art de CraftPix (img/env/cx_props.png), como carteles que miran a la cámara. Solo vista.
window.TT = window.TT || {};
(function () {
  // Recortes del atlas: [x, y, ancho, alto]
  var R = { stall4: [0, 0, 64, 71], stall1: [65, 0, 73, 65], stall3: [139, 0, 65, 62], stall2: [0, 72, 64, 61], well: [65, 72, 43, 54], lamp: [109, 72, 17, 40], cart2: [127, 72, 41, 38], cart1: [169, 72, 48, 26], crate3: [218, 72, 18, 25], barrel1: [0, 134, 20, 22], barrel2: [21, 134, 20, 22], crate2: [42, 134, 16, 22], crate1: [59, 134, 16, 21], wood: [76, 134, 19, 21] };
  var cache = {}, P = TT.PropsPX = {};

  function img(id) {
    var at = TT.Pack && TT.Pack.img('cx_props'); if (!at || !R[id]) return null;
    if (!cache[id]) { var r = R[id], c = TT.PX.canvas(r[2], r[3]); c.getContext('2d').drawImage(at, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]); cache[id] = c; }
    return cache[id];
  }
  // Tabla carácter → [lista de imágenes, px por unidad de mundo, radio de sombra]; varía por casilla.
  var MAP = { o: [['barrel1', 'barrel2'], 32, 0.4], q: [['crate1', 'crate2', 'crate3'], 32, 0.4], v: [['stall1', 'stall2', 'stall3', 'stall4'], 48, 0.8], w: [['well'], 36, 0.7], l: [['lamp'], 26, 0.25], c: [['cart1', 'cart2'], 36, 0.7], g: [['wood'], 32, 0.4] };

  // Dibuja el objeto del carácter c en (x, y) si hay imagen; devuelve true si lo hizo (si no, se usa el dibujo 3D antiguo).
  // X = { billboard(canvas, scale, x, z), blob(x, z, r), glow(x, y, z, size, color) }
  P.cell = function (X, c, x, y) {
    var m = MAP[c]; if (!m) return false;
    var id = m[0][(x * 5 + y * 3) % m[0].length], cv = img(id); if (!cv) return false;
    X.billboard(cv, 1 / m[1], x, y); var rx = Math.max(0.2, cv.width / m[1] * 0.45); X.blob(x, y, rx, rx * (c === 'l' ? 0.7 : 0.5));
    if (c === 'l') X.glow(x, 1.35, y, 1.4, 0xff9a40);
    return true;
  };
})();
// FIN DE ARCHIVO
