// Interior con pixel art de CraftPix (img/env/cx_home.png): muebles como cajas 3D con el dibujo en la cara frontal o en la tapa,
// alfombra pegada al suelo, y muro y suelo del pack. Se activa en las salas con `px: true` en areas.js. Solo vista.
window.TT = window.TT || {};
(function () {
  // Recortes del atlas: [x, y, ancho, alto]
  var R = { rug: [0, 0, 52, 62], shelfVeg: [96, 0, 51, 55], shelfA: [0, 63, 46, 52], books: [47, 63, 26, 44], bed: [74, 63, 23, 39], table: [125, 63, 25, 22], crate2: [151, 63, 19, 27], cabinet: [17, 116, 13, 19], wall: [0, 142, 32, 30], floor: [40, 142, 32, 32], chest: [0, 178, 23, 20], jug: [25, 178, 14, 16], plant: [41, 178, 16, 17], window: [59, 178, 17, 20], flame: [78, 178, 22, 24] };
  var WALL = ['books', 'shelfA', 'crate2', 'shelfVeg', 'books', 'shelfA', 'crate2', 'books', 'shelfA', 'cabinet', 'books'];   // muebles del fondo de la sala
  var cvs = {}, mats = {}, P = TT.PropsIN = {};

  function atlas() { return TT.Pack && TT.Pack.img('cx_home'); }
  function img(id) {
    var at = atlas(); if (!at || !R[id]) return null;
    if (!cvs[id]) { var r = R[id], c = TT.PX.canvas(r[2], r[3]); c.getContext('2d').drawImage(at, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]); cvs[id] = c; }
    return cvs[id];
  }
  function lam(c) { return new THREE.MeshLambertMaterial({ map: TT.PX.tex(c), color: 0xc8beb2, transparent: true, alphaTest: 0.5 }); }   // color: baja el brillo naranja de la luz cálida
  function plain(col) { var c = TT.PX.canvas(2, 2), g = c.getContext('2d'); g.fillStyle = col; g.fillRect(0, 0, 2, 2); return lam(c); }
  function avg(cv, x, y) { var d = cv.getContext('2d').getImageData(x, y, 1, 1).data; return 'rgb(' + d[0] + ',' + d[1] + ',' + d[2] + ')'; }
  function shade(cv, x, y, k) { var d = cv.getContext('2d').getImageData(x, y, 1, 1).data; return 'rgb(' + (d[0] * k | 0) + ',' + (d[1] * k | 0) + ',' + (d[2] * k | 0) + ')'; }

  // Caja con el dibujo en la cara frontal (+z); tapa y laterales con la madera del propio dibujo.
  function furniture(X, id, x, z, w) {
    var cv = img(id); if (!cv) return false;
    var h = w * cv.height / cv.width, d = 0.45, k = 'f' + id;
    if (!mats[k]) { var side = plain(shade(cv, cv.width >> 1, 3, 0.7)), top = plain(shade(cv, cv.width >> 1, 3, 0.85)); mats[k] = [side, side, top, side, lam(cv), side]; }
    X.mesh(new THREE.BoxGeometry(w, h, d), mats[k], x, h / 2, z);
    return true;
  }
  // Mesa: tapa con la textura del pack y cuatro patas.
  function table(X, x, z) {
    var cv = img('table'); if (!cv) return false;
    if (!mats.table) { var wd = plain('#7a4f2c'); mats.table = [wd, wd, lam(cv), wd, wd, wd]; mats.leg = wd; }
    X.mesh(new THREE.BoxGeometry(0.9, 0.07, 0.8), mats.table, x, 0.76, z);
    [[-0.38, -0.32], [0.38, -0.32], [-0.38, 0.32], [0.38, 0.32]].forEach(function (p) { X.mesh(new THREE.BoxGeometry(0.07, 0.72, 0.07), mats.leg, x + p[0], 0.36, z + p[1], false); });
    return true;
  }
  // Cama: base con el colchón dibujado en la tapa y cabecero detrás.
  function bed(X, x, z) {
    var cv = img('bed'); if (!cv) return false;
    if (!mats.bed) { var wd = plain('#8a5a30'); mats.bed = [wd, wd, lam(cv), wd, wd, wd]; mats.bedw = wd; }
    X.mesh(new THREE.BoxGeometry(0.78, 0.4, 1.3), mats.bed, x, 0.2, z + 0.15);
    X.mesh(new THREE.BoxGeometry(0.82, 0.75, 0.08), mats.bedw, x, 0.37, z - 0.52);
    return true;
  }
  // Cofre: caja con el cofre dibujado en la cara frontal.
  function chest(X, x, z) {
    var cv = img('chest'); if (!cv) return false;
    if (!mats.chest) { var wd = plain('#4a2a1c'); mats.chest = [wd, wd, plain('#5a3422'), wd, lam(cv), wd]; }
    X.mesh(new THREE.BoxGeometry(0.72, 0.62, 0.5), mats.chest, x, 0.31, z);
    return true;
  }
  // Taburete: asiento con patas de la madera del pack.
  function stool(X, x, z) {
    if (!mats.stool) { mats.stool = plain('#9a6a3a'); mats.stoolLeg = plain('#6a4224'); }
    X.mesh(new THREE.BoxGeometry(0.44, 0.06, 0.44), mats.stool, x, 0.46, z);
    [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]].forEach(function (p) { X.mesh(new THREE.BoxGeometry(0.06, 0.44, 0.06), mats.stoolLeg, x + p[0], 0.22, z + p[1], false); });
    return true;
  }
  // Chimenea: bloque con la piedra del muro, hueco oscuro, llama dibujada y un solo brillo cálido.
  function fireplace(X, x, z) {
    var at = atlas(), cv = img('flame'); if (!at || !cv) return false;
    if (!mats.stone) {
      var r = R.wall, c = TT.PX.canvas(32, 40), g = c.getContext('2d'); g.imageSmoothingEnabled = false;
      g.drawImage(at, r[0], r[1], 32, 24, 0, 0, 32, 24); g.drawImage(at, r[0], r[1], 32, 16, 0, 24, 32, 16);
      mats.stone = lam(c); mats.hole = new THREE.MeshBasicMaterial({ color: 0x140a06 });
    }
    X.mesh(new THREE.BoxGeometry(1, 1.3, 0.5), mats.stone, x, 0.65, z - 0.25);
    X.mesh(new THREE.BoxGeometry(1.1, 0.08, 0.58), mats.stone, x, 1.34, z - 0.22, false);
    X.mesh(new THREE.BoxGeometry(0.6, 0.55, 0.1), mats.hole, x, 0.35, z + 0.01, false);
    var f = X.billboard(cv, 1 / 44, x, z + 0.05); f.position.y = 0.1;
    X.glow(x, 0.4, z + 0.1, 1.0, 0xff8a30);
    return true;
  }
  // Objetos sobre la mesa: jarra y planta como carteles pequeños.
  function onTable(X, x, z) {
    var j = img('jug'), p = img('plant'); if (!j || !p) return;
    X.billboard(j, 1 / 44, x - 0.2, z - 0.05).position.y = 0.8;
    X.billboard(p, 1 / 48, x + 0.22, z + 0.1).position.y = 0.8;
  }
  // Ventanas en el muro oeste (hijas del muro: se ocultan con él cuando la cámara lo tapa).
  P.decor = function (X, a, walls) {
    var cv = img('window'), w = walls[1] && walls[1].m; if (!cv || !w) return;
    var mat = new THREE.MeshBasicMaterial({ map: TT.PX.tex(cv), color: 0xd8d0c8, transparent: true, alphaTest: 0.4 });
    [-1.2, 1.2].forEach(function (dz) {
      var m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.74), mat); m.rotation.y = Math.PI / 2; m.position.set(0.11, 0.35, dz); w.add(m);
    });
  };

  // Alfombra: un solo plano que cubre el bloque de casillas 'r' (girada para que quede apaisada).
  function rug(X, a, x, y) {
    var Ar = TT.Areas, at = atlas(); if (!at) return false;
    if (Ar.ch(a, x - 1, y) === 'r' || Ar.ch(a, x, y - 1) === 'r') return true;
    var w = 1, h = 1; while (Ar.ch(a, x + w, y) === 'r') w++; while (Ar.ch(a, x, y + h) === 'r') h++;
    var r = R.rug, c = TT.PX.canvas(r[3], r[2]), g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    g.translate(r[3] / 2, r[2] / 2); g.rotate(Math.PI / 2); g.drawImage(at, r[0], r[1], r[2], r[3], -r[2] / 2, -r[3] / 2, r[2], r[3]);
    var m = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.3, h + 0.3), new THREE.MeshBasicMaterial({ map: TT.PX.tex(c), transparent: true, alphaTest: 0.4, color: 0xe0d0c0 }));
    m.rotation.x = -Math.PI / 2; m.position.set(x + (w - 1) / 2, 0.015, y + (h - 1) / 2); X.group.add(m);
    return true;
  }

  // Muro de piedra del pack: 32 px por casilla de ancho, 2 casillas de alto (cuerpo repetido + zócalo claro abajo).
  P.wallTex = function () {
    var at = atlas(); if (!at) return null;
    var r = R.wall, c = TT.PX.canvas(32, 64), g = c.getContext('2d'), y; g.imageSmoothingEnabled = false;
    g.save(); g.beginPath(); g.rect(0, 0, 32, 58); g.clip();
    for (y = 0; y < 58; y += 24) g.drawImage(at, r[0], r[1], 32, 24, 0, y, 32, 24);
    g.restore(); g.drawImage(at, r[0], r[1] + 24, 32, 6, 0, 58, 32, 6);
    return c;
  };
  // Suelo de piedra/tablones del pack, una baldosa de 32 px por casilla.
  P.floorTex = function (a) {
    var at = atlas(); if (!at) return null;
    var r = R.floor, c = TT.PX.canvas(a.W * 32, a.H * 32), g = c.getContext('2d'), x, y; g.imageSmoothingEnabled = false;
    for (y = 0; y < a.H; y++) for (x = 0; x < a.W; x++) g.drawImage(at, r[0], r[1], 32, 32, x * 32, y * 32, 32, 32);
    return c;
  };

  // Devuelve true si dibujó la casilla (si no, se usa el dibujo 3D de siempre).
  P.cell = function (X, c, x, y) {
    var a = X.area; if (!a || !a.def.px || !atlas()) return false;
    if (c === 'k') return furniture(X, WALL[x % WALL.length], x, y - 0.25, Math.min(0.95, R[WALL[x % WALL.length]][2] / 28));
    if (c === 'b') return bed(X, x, y);
    if (c === 't') { var ok = table(X, x, y); if (ok) onTable(X, x, y); return ok; }
    if (c === 'a') return chest(X, x, y);
    if (c === 's') return stool(X, x, y);
    if (c === 'p') return fireplace(X, x, y);
    if (c === 'r') return rug(X, a, x, y);
    return false;
  };
})();
// FIN DE ARCHIVO
