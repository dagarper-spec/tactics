// Interior con pixel art de CraftPix (img/env/cx_home.png): muebles como cajas 3D con el dibujo en la cara frontal o en la tapa,
// alfombra pegada al suelo, y muro y suelo del pack. Se activa en las salas con `px: true` en areas.js. Solo vista.
window.TT = window.TT || {};
(function () {
  // Recortes del atlas: [x, y, ancho, alto]
  var R = { rug: [0, 0, 52, 62], shelfVeg: [96, 0, 51, 55], shelfA: [0, 63, 46, 52], books: [47, 63, 26, 44], bed: [74, 63, 23, 39], table: [125, 63, 25, 22], crate2: [151, 63, 19, 27], cabinet: [17, 116, 13, 19], wall: [0, 142, 32, 30], floor: [40, 142, 32, 32], chest: [0, 178, 23, 20], jug: [25, 178, 14, 16], plant: [41, 178, 16, 17], window: [59, 178, 17, 20], flame: [78, 178, 22, 24] };
  var WALL = ['books', 'shelfA', 'shelfVeg', 'crate2', 'shelfA', 'books'];   // muebles del fondo de la sala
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
    X.mesh(new THREE.BoxGeometry(0.9, 0.07, 0.8), mats.table, x, 0.56, z);
    [[-0.38, -0.32], [0.38, -0.32], [-0.38, 0.32], [0.38, 0.32]].forEach(function (p) { X.mesh(new THREE.BoxGeometry(0.07, 0.52, 0.07), mats.leg, x + p[0], 0.26, z + p[1], false); });
    return true;
  }
  // Cama de 2 casillas en vertical, con el costado pegado al muro este: marco, colchón con el dibujo en la tapa, cabecero al norte y pie.
  function bed(X, a, x, z) {
    var cv = img('bed'); if (!cv) return false;
    if (TT.Areas.ch(a, x, z - 1) === 'b') return true;
    if (!mats.bed) { var wd = plain('#8a5a30'); mats.bed = { top: [wd, wd, lam(cv), wd, wd, wd], wood: wd, dark: plain('#5e3a1e') }; }
    var cz = z + 0.5;                                              // centro de la cama (ocupa z-0.25 .. z+1.25)
    X.mesh(new THREE.BoxGeometry(0.9, 0.2, 1.5), mats.bed.dark, x, 0.1, cz);
    X.mesh(new THREE.BoxGeometry(0.84, 0.14, 1.42), mats.bed.top, x, 0.27, cz);
    X.mesh(new THREE.BoxGeometry(0.92, 0.72, 0.08), mats.bed.wood, x, 0.36, cz - 0.77);
    X.mesh(new THREE.BoxGeometry(0.92, 0.34, 0.06), mats.bed.wood, x, 0.17, cz + 0.75);
    return true;
  }
  // Cofre: cuerpo y tapa como dos cajas (cada una con su mitad del dibujo en la cara frontal) y dos flejes dorados en la tapa.
  function half(cv, y0, h) { var c = TT.PX.canvas(cv.width, h); c.getContext('2d').drawImage(cv, 0, y0, cv.width, h, 0, 0, cv.width, h); return c; }
  function chest(X, x, z) {
    var cv = img('chest'); if (!cv) return false;
    if (!mats.chest) {
      var wd = plain('#4a2a1c'), hh = cv.height >> 1;
      mats.chest = { body: [wd, wd, wd, wd, lam(half(cv, hh, cv.height - hh)), wd], lid: [wd, wd, plain('#5a3422'), wd, lam(half(cv, 0, hh)), wd], gold: plain('#d89a2a') };
    }
    X.mesh(new THREE.BoxGeometry(0.72, 0.3, 0.5), mats.chest.body, x, 0.15, z);
    X.mesh(new THREE.BoxGeometry(0.72, 0.28, 0.46), mats.chest.lid, x, 0.44, z - 0.01);
    [-0.24, 0.24].forEach(function (dx) { X.mesh(new THREE.BoxGeometry(0.07, 0.3, 0.48), mats.chest.gold, x + dx, 0.44, z - 0.01, false); });
    return true;
  }
  // Taburete: asiento con patas de la madera del pack.
  function stool(X, x, z) {
    if (!mats.stool) { mats.stool = plain('#9a6a3a'); mats.stoolLeg = plain('#6a4224'); }
    X.mesh(new THREE.BoxGeometry(0.44, 0.06, 0.44), mats.stool, x, 0.46, z);
    [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]].forEach(function (p) { X.mesh(new THREE.BoxGeometry(0.06, 0.44, 0.06), mats.stoolLeg, x + p[0], 0.22, z + p[1], false); });
    return true;
  }
  // Chimenea pegada al muro (norte, o oeste si está en la columna 0): piedra del muro, hueco, llama del pack y un brillo cálido.
  function fireplace(X, x, z) {
    var at = atlas(), cv = img('flame'); if (!at || !cv) return false;
    if (!mats.stone) {
      var r = R.wall, c = TT.PX.canvas(32, 40), g = c.getContext('2d'); g.imageSmoothingEnabled = false;
      g.drawImage(at, r[0], r[1], 32, 24, 0, 0, 32, 24); g.drawImage(at, r[0], r[1], 32, 16, 0, 24, 32, 16);
      mats.stone = lam(c); mats.hole = new THREE.MeshBasicMaterial({ color: 0x140a06 });
    }
    var w = x === 0;                                              // oeste: gira 90 grados
    X.mesh(new THREE.BoxGeometry(w ? 0.5 : 1, 1.3, w ? 1 : 0.5), mats.stone, w ? x - 0.25 : x, 0.65, w ? z : z - 0.25);
    X.mesh(new THREE.BoxGeometry(w ? 0.58 : 1.1, 0.08, w ? 1.1 : 0.58), mats.stone, w ? x - 0.22 : x, 1.34, w ? z : z - 0.22, false);
    X.mesh(new THREE.BoxGeometry(w ? 0.1 : 0.6, 0.55, w ? 0.6 : 0.1), mats.hole, w ? x + 0.01 : x, 0.35, w ? z : z + 0.01, false);
    var f = X.billboard(cv, 1 / 44, w ? x + 0.05 : x, w ? z : z + 0.05); f.position.y = 0.1;
    X.glow(w ? x + 0.1 : x, 0.4, w ? z : z + 0.1, 1.0, 0xff8a30);
    return true;
  }
  // Objetos sobre la mesa: jarra y planta como carteles pequeños.
  function onTable(X, x, z) {
    var j = img('jug'), p = img('plant'); if (!j || !p) return;
    X.billboard(j, 1 / 44, x - 0.2, z - 0.05).position.y = 0.6;
    X.billboard(p, 1 / 48, x + 0.22, z + 0.1).position.y = 0.6;
  }
  // Ventanas en el muro oeste (hijas del muro: se ocultan con él cuando la cámara lo tapa).
  P.decor = function (X, a, walls) {
    var cv = img('window'), w = walls[1] && walls[1].m; if (!cv || !w) return;
    var mat = new THREE.MeshBasicMaterial({ map: TT.PX.tex(cv), color: 0xd8d0c8, transparent: true, alphaTest: 0.4 });
    [-1.2, 1.2].forEach(function (dz) {
      var m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.74), mat); m.rotation.y = Math.PI / 2; m.position.set(0.11, 0.35, dz); w.add(m);
    });
    var n = walls[0].m, mid = (a.W - 1) / 2;                        // muro norte: ventanas en la segunda columna y la penúltima
    [1, a.W - 2].forEach(function (cx) { var m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.74), mat); m.position.set(cx - mid, 0.35, 0.11); n.add(m); });
  };

  // Mostrador: cajas de tablones con tapa clara; algunas casillas llevan una jarra encima.
  function counter(X, x, z) {
    if (!mats.counter) {
      var c = TT.PX.canvas(32, 24), g = c.getContext('2d'), i;
      g.fillStyle = '#8a5a30'; g.fillRect(0, 0, 32, 24); g.fillStyle = '#6a4224';
      for (i = 8; i < 32; i += 8) g.fillRect(i, 2, 1, 22);
      g.fillRect(0, 22, 32, 2); g.fillStyle = '#a87440'; g.fillRect(0, 0, 32, 2);
      var wd = plain('#7a4f2c'); mats.counter = [wd, wd, plain('#b88450'), wd, lam(c), wd];
    }
    X.mesh(new THREE.BoxGeometry(1.02, 0.74, 0.6), mats.counter, x, 0.37, z);
    if ((x * 7 + z * 3) % 3 === 0 && img('jug')) X.billboard(img('jug'), 1 / 48, x, z).position.y = 0.76;
    return true;
  }
  // Barril de duelas con dos aros de hierro (textura propia, sin degradados).
  function barrel(X, x, z) {
    if (!mats.barrel) {
      var c = TT.PX.canvas(32, 24), g = c.getContext('2d'), i;
      g.fillStyle = '#8a5a30'; g.fillRect(0, 0, 32, 24); g.fillStyle = '#6a4224';
      for (i = 0; i < 32; i += 4) g.fillRect(i, 0, 1, 24);
      g.fillStyle = '#3a3a44'; g.fillRect(0, 4, 32, 2); g.fillRect(0, 18, 32, 2);
      mats.barrel = [lam(c), plain('#5a3a20'), plain('#3a2414')];
    }
    X.mesh(new THREE.CylinderGeometry(0.34, 0.3, 0.75, 12), mats.barrel, x, 0.37, z);
    return true;
  }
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
    if (c === 'k') { var id = (a.def.furn && a.def.furn[x]) || WALL[x % WALL.length]; return furniture(X, id, x, y - 0.25, Math.min(0.95, R[id][2] / 28)); }
    if (c === 'c') return counter(X, x, y);
    if (c === 'o') return barrel(X, x, y);
    if (c === 'b') return bed(X, a, x, y);
    if (c === 't') { var ok = table(X, x, y); if (ok) onTable(X, x, y); return ok; }
    if (c === 'a') return chest(X, x, y);
    if (c === 's') return stool(X, x, y);
    if (c === 'p') return fireplace(X, x, y);
    if (c === 'r') return rug(X, a, x, y);
    return false;
  };
})();
// FIN DE ARCHIVO
