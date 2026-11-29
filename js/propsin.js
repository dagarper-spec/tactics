// Muebles de interior con pixel art de CraftPix (img/env/cx_home.png): carteles de cara a la cámara y alfombra pegada al suelo. Solo vista.
// Se activa en las habitaciones con `px: true` en su definición (areas.js).
window.TT = window.TT || {};
(function () {
  var R = { rug: [0, 0, 52, 62], shelfVeg: [96, 0, 51, 55], shelfA: [0, 63, 46, 52], books: [47, 63, 26, 44], bed: [74, 63, 23, 39], potions: [98, 63, 26, 38], table: [125, 63, 25, 32], crate2: [151, 63, 19, 27], barrel: [0, 116, 16, 24], cabinet: [17, 116, 13, 19], crate: [31, 116, 13, 17] };
  var WALL = ['books', 'shelfA', 'crate2', 'shelfVeg', 'books', 'shelfA', 'crate2', 'books', 'shelfA', 'cabinet', 'books'];   // fondo de la sala
  var cache = {}, P = TT.PropsIN = {};

  function img(id) {
    var at = TT.Pack && TT.Pack.img('cx_home'); if (!at || !R[id]) return null;
    if (!cache[id]) {
      var r = R[id], c = TT.PX.canvas(r[2], r[3]); c.getContext('2d').drawImage(at, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]); cache[id] = c;
    }
    return cache[id];
  }
  function sprite(X, id, x, z, sc, w) {                       // sc = 1/px por unidad; w = ancho máximo en casillas
    var cv = img(id); if (!cv) return false;
    var s = Math.min(sc, w / cv.width);
    X.billboard(cv, s, x, z, new THREE.MeshBasicMaterial({ map: TT.PX.tex(cv), transparent: true, alphaTest: 0.4, color: 0xf2dcc0 }));
    X.blob(x, z, Math.max(0.2, cv.width * s * 0.45), cv.width * s * 0.25);
    return true;
  }
  // Alfombra: un solo plano que cubre el bloque de casillas 'r' (girada para que quede apaisada).
  function rug(X, a, x, y) {
    var Ar = TT.Areas, at = TT.Pack && TT.Pack.img('cx_home'); if (!at) return false;
    if (Ar.ch(a, x - 1, y) === 'r' || Ar.ch(a, x, y - 1) === 'r') return true;
    var w = 1, h = 1; while (Ar.ch(a, x + w, y) === 'r') w++; while (Ar.ch(a, x, y + h) === 'r') h++;
    var r = R.rug, c = TT.PX.canvas(r[3], r[2]), g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    g.translate(r[3] / 2, r[2] / 2); g.rotate(Math.PI / 2); g.drawImage(at, r[0], r[1], r[2], r[3], -r[2] / 2, -r[3] / 2, r[2], r[3]);
    var m = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.3, h + 0.3), new THREE.MeshBasicMaterial({ map: TT.PX.tex(c), transparent: true, alphaTest: 0.4, color: 0xe0d0c0 }));
    m.rotation.x = -Math.PI / 2; m.position.set(x + (w - 1) / 2, 0.015, y + (h - 1) / 2); X.group.add(m);
    return true;
  }
  // Devuelve true si dibujó la casilla (si no, se usa el dibujo 3D de siempre).
  P.cell = function (X, c, x, y) {
    var a = X.area; if (!a || !a.def.px || !(TT.Pack && TT.Pack.img('cx_home'))) return false;
    if (c === 'k') return sprite(X, WALL[x % WALL.length], x, y - 0.15, 1 / 28, 0.95);
    if (c === 'b') return sprite(X, 'bed', x, y, 1 / 28, 1);
    if (c === 't') return sprite(X, 'table', x, y, 1 / 34, 1);
    if (c === 'o') return sprite(X, 'barrel', x, y, 1 / 28, 0.8);
    if (c === 'r') return rug(X, a, x, y);
    return false;
  };
})();
// FIN DE ARCHIVO
