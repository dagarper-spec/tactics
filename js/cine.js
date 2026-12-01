// Escenas de recuerdo: secuencia de imágenes fijas (fondo en degradado, sprites grandes y texto). Se toca para avanzar. Solo DOM.
// Fotograma: { bg: 'color1,color2', who: ['warrior', 'herrero'], name: 'Herrero', s: 'texto' } (sin name = narración).
window.TT = window.TT || {};
(function () {
  var C = TT.Cine = { open: false }, q = [], cb = null, at = 0;
  function $(id) { return document.getElementById(id); }

  function show() {
    var f = q[0], el = $('cine'), box = $('cineChars'), c = f.bg.split(',');
    at = performance.now();
    el.style.background = 'radial-gradient(ellipse at 50% 35%, ' + c[1] + ', ' + c[0] + ' 75%)';
    box.innerHTML = '';
    (f.who || []).forEach(function (t) {                              // sprites ampliados sin suavizar (pixel art)
      var src = TT.UnitArt.canvas(t, false), cv = document.createElement('canvas');
      cv.width = src.width; cv.height = src.height; cv.getContext('2d').drawImage(src, 0, 0);
      cv.style.width = src.width * (200 / src.height) + 'px'; cv.style.height = '200px'; box.appendChild(cv);
    });
    $('cineName').textContent = f.name || ''; $('cineText').textContent = f.s;
    $('cineText').className = f.name ? '' : 'narr';
    el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');            // reinicia el fundido
  }
  function end() { $('cine').hidden = true; C.open = false; q = []; var f = cb; cb = null; if (f) f(); }
  function next() {
    if (!C.open || performance.now() - at < 250) return;
    TT.Audio.play('ui_select'); q.shift(); if (q.length) show(); else end();
  }
  C.play = function (frames, done) {
    if (!frames || !frames.length) return done && done();
    q = frames.slice(); cb = done || null; C.open = true; $('cine').hidden = false; show();
  };
  window.addEventListener('load', function () {
    var el = $('cine'); if (!el) return;
    el.addEventListener('click', function (e) { if (e.target.id === 'cineSkip') { if (C.open) end(); } else next(); });
  });
})();
// FIN DE ARCHIVO
