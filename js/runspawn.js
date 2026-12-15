// Posiciones de salida de los enemigos en la run: cambian en cada combate (agrupados alrededor de un centro aleatorio, estable por nodo) para que
// una sola lluvia de flechas no acierte siempre a todos. Solo lógica. TT.Run.spawn(mapId, n, key) -> [[x, y], ...]
window.TT = window.TT || {};
(function () {
  function hash(s) { var h = 2166136261 >>> 0, i; for (i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h; }
  TT.Run = TT.Run || {};
  TT.Run.spawn = function (mapId, n, key) {
    var m = TT.Map.maps[mapId], h = hash(String(key) + mapId), cells = [], x, y, r = function () { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; };
    if (!m) return null;
    for (y = 0; y <= 3; y++) { var row = m.rows[y].split(' '); for (x = 1; x <= 8; x++) if (/^D?\d$/.test(row[x])) cells.push([x, y]); }
    var cx = 2 + Math.floor(r() * 6), cy = 1 + Math.floor(r() * 2), W = 0.9 + r() * 1.4;                 // centro del grupo y dispersión
    cells.forEach(function (c) { c.k = Math.hypot((c[0] - cx) * W * 0.6, (c[1] - cy) * 1.3) + r() * 2.2; });
    cells.sort(function (a, b) { return a.k - b.k; });
    return cells.length >= n ? cells.slice(0, n).map(function (c) { return [c[0], c[1]]; }) : null;   // null: usar las casillas fijas
  };
})();
// FIN DE ARCHIVO
