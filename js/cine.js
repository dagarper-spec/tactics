// Escenas de recuerdo (nivel 1 de animación): fondo en degradado, sprites ampliados que respiran (reposo 2 fotogramas + vaivén), zoom lento,
// partículas (brasas, polvo, nieve, motas), texto que se escribe solo y destello opcional. Se toca para avanzar; botón Saltar. Solo DOM.
// Fotograma: { bg: 'color1,color2', who: ['warrior', 'herrero'], name: 'Herrero', s: 'texto', flash: true } (sin name = narración).
window.TT = window.TT || {};
(function () {
  var C = TT.Cine = { open: false }, q = [], cb = null, at = 0, typing = null, idle = null, SPEED = 24;
  var FX = { '#0c0a18': 'mote', '#1a0a0e': 'ember', '#1a120a': 'dust', '#080e1a': 'snow' };        // tipo de partícula según el fondo
  function $(id) { return document.getElementById(id); }

  function particles(kind) {
    var box = $('cineFx'), h = '', i;
    for (i = 0; i < 18; i++) h += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-duration:' + (4 + Math.random() * 6).toFixed(1) + 's;animation-delay:-' + (Math.random() * 8).toFixed(1) + 's;width:' + (2 + Math.random() * 3).toFixed(1) + 'px;height:' + (2 + Math.random() * 3).toFixed(1) + 'px"></i>';
    box.className = 'fx-' + kind; box.innerHTML = h;
  }
  function stopType() { if (typing) { clearInterval(typing.t); typing = null; } }
  function typeText(s) {
    s = TT.T ? TT.T(s) : s; var el = $('cineText'), n = 0; stopType(); el.textContent = '';
    typing = { s: s, t: setInterval(function () { n++; el.textContent = s.slice(0, n); if (n >= s.length) stopType(); }, SPEED) };
  }

  function show() {
    var f = q[0], el = $('cine'), box = $('cineChars'), c = f.bg.split(','), pair = [];
    at = performance.now(); if (idle) { clearInterval(idle); idle = null; }
    el.style.background = 'radial-gradient(ellipse at 50% 35%, ' + c[1] + ', ' + c[0] + ' 75%)';
    box.innerHTML = '';
    var who = f.who || [], lp = [];
    who.forEach(function (t, i) {
      var yaw = who.length < 2 ? -0.25 : (i - (who.length - 1) / 2) * -0.35, L = TT.LP && TT.LPPortrait && TT.LPPortrait.full(t, yaw);        // low poly: cuerpo entero girado hacia el centro
      if (L) { L.style.width = '170px'; L.style.height = '255px'; L.style.animationDelay = (i * 0.35) + 's'; box.appendChild(L); lp.push(1); return; }
      var a = TT.UnitArt.canvas(t, false, 'idle0'), b = TT.UnitArt.canvas(t, false, 'idle1'), cv = document.createElement('canvas');     // pixel art: sprites ampliados, dos fotogramas de reposo
      cv.width = a.width; cv.height = a.height; cv.getContext('2d').drawImage(a, 0, 0);
      cv.style.width = a.width * (200 / a.height) + 'px'; cv.style.height = '200px'; cv.style.animationDelay = (i * 0.35) + 's'; box.appendChild(cv); pair.push([cv, a, b]);
    });
    var ph = 0; idle = setInterval(function () { ph ^= 1; pair.forEach(function (p) { var g = p[0].getContext('2d'); g.clearRect(0, 0, p[0].width, p[0].height); g.drawImage(p[ph ? 2 : 1], 0, 0); }); }, 650);
    particles(f.fx || FX[c[0]] || 'mote');
    $('cineName').textContent = f.name || ''; $('cineText').className = f.name ? '' : 'narr'; typeText(f.s);
    el.classList.remove('in', 'flash'); void el.offsetWidth; el.classList.add('in'); if (f.flash) el.classList.add('flash');       // reinicia animaciones
  }
  function end() { stopType(); if (idle) { clearInterval(idle); idle = null; } $('cine').hidden = true; C.open = false; q = []; var f = cb; cb = null; if (f) f(); }
  function next() {
    if (!C.open || performance.now() - at < 250) return;
    if (typing) { var s = typing.s; stopType(); $('cineText').textContent = s; return; }          // primer toque: completa el texto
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
