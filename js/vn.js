// Escenas de diálogo de historia (estilo novela visual): un fondo 3D fijo (TT.VNScenes[id]) y cuadros de diálogo que saltan al lado de quien habla.
// Uso: TT.VN.play('forge', [{ w: 'Tom', s: 'texto' }, ...], done). Tocar avanza (o completa el texto); «Saltar» cierra la escena; «Auto» pasa solo.
// Líneas sin w = narración (cuadro centrado, sin nombre ni retrato). Solo DOM + la escena registrada; sin lógica de juego.
window.TT = window.TT || {};
(function () {
  var V = TT.VN = { open: false }, SCN = TT.VNScenes = TT.VNScenes || {}, st = null, CPS = 38;     // CPS: letras por segundo de la máquina de escribir
  function $(id) { return document.getElementById(id); }

  // Retrato en rombo: busto 3D del personaje; si no hay, se oculta el rombo.
  function portrait(type) {
    var cv = $('vnPicCv'), x = cv.getContext('2d'), p = type && TT.LPPortrait ? TT.LPPortrait.get(type, 128) : null;
    x.clearRect(0, 0, cv.width, cv.height);
    if (p) x.drawImage(p, -cv.width * 0.15, -cv.height * 0.12, cv.width * 1.3, cv.height * 1.3);     // algo ampliado: la cara llena el rombo
    $('vnPic').style.visibility = p ? 'visible' : 'hidden';
  }

  // Muestra la línea actual: nombre, retrato, lado del cuadro y salto (solo si cambia quien habla).
  function show() {
    var l = st.lines[st.i], c = st.cast[l.w] || {}, row = $('vnRow'), same = st.prev === l.w;
    st.who = l.w || null; st.prev = l.w; st.text = TT.T ? TT.T(l.s || '') : (l.s || ''); st.t0 = performance.now(); st.full = false; st.fullAt = 0;
    row.className = (l.w ? 'side' + (c.side || 'L') : 'narr') + (st.i === 0 || !same ? ' pop' : '');
    $('vnName').textContent = l.w || ''; $('vnText').textContent = ''; $('vn').classList.remove('full');
    portrait(l.w ? c.type : null);
    void row.offsetWidth;
  }

  function next() {
    if (!st || st.ending || performance.now() - st.t0 < 150) return;      // evita saltarse una línea con el mismo toque
    if (!st.full) { st.full = true; st.fullAt = performance.now(); $('vnText').textContent = st.text; $('vn').classList.add('full'); return; }
    if (TT.Audio) TT.Audio.play('ui_select');
    st.i++;
    if (st.i >= st.lines.length) return finish(); show();
  }

  // Fin: funde a negro, avisa (con la pantalla en negro, para que el cambio no se vea) y funde de vuelta al juego.
  function finish() {
    if (!st || st.ending) return; st.ending = true; var fade = $('vnFade'), s = st;
    fade.style.transition = 'opacity .3s'; fade.style.opacity = 1;
    setTimeout(function () {
      cancelAnimationFrame(s.raf); if (s.S) s.S.dispose();
      $('vn').classList.add('out'); V.open = false; st = null;
      if (s.done) s.done();
      fade.style.transition = 'opacity .45s'; fade.style.opacity = 0;
      setTimeout(function () { if (V.open) return; $('vn').hidden = true; $('vn').classList.remove('out'); }, 480);   // si ya empezó otra escena, no se oculta
    }, 320);
  }

  V.play = function (id, lines, done) {
    if (V.open || !lines || !lines.length) { if (done) done(); return; }
    var sc = SCN[id], S = null, root = $('vn'), fade = $('vnFade'), auto = false;
    V.open = true;
    st = { lines: lines.map(function (p) { return { w: p[0], s: p[1] }; }), cast: sc ? sc.cast : {}, done: done || null, i: 0, S: null, raf: 0, ending: false, prev: undefined };
    // Lienzo nuevo en cada escena: un lienzo cuyo contexto WebGL se liberó (forceContextLoss) no vuelve a dibujar y se quedaba en blanco.
    var old = $('vnCv'), cv = document.createElement('canvas'); cv.id = 'vnCv'; old.parentNode.replaceChild(cv, old);
    try { S = sc ? sc.build(cv) : null; } catch (e) { S = null; if (window.console) console.warn('VN: no se pudo crear la escena', e); }
    st.S = S;
    function rs() { if (S) S.resize(innerWidth, innerHeight); }
    rs();
    root.hidden = false; root.classList.remove('out'); $('vnAuto').classList.remove('on'); st.auto = false;
    fade.style.transition = 'none'; fade.style.opacity = 1; void fade.offsetWidth; fade.style.transition = 'opacity .5s'; fade.style.opacity = 0;
    show();
    var t00 = performance.now();
    (function frame(now) {
      if (!st) return; st.raf = requestAnimationFrame(frame);
      if (S) {                                                              // si la escena 3D falla, se sigue con el fondo liso: el texto nunca se bloquea
        try { if (S.w !== innerWidth || S.h !== innerHeight) { S.w = innerWidth; S.h = innerHeight; rs(); } S.update((now - t00) / 1000, st.who); S.render(); }
        catch (e) { if (window.console) console.warn('VN: error de dibujo', e); try { S.dispose(); } catch (e2) {} S = st.S = null; }
      }
      if (!st.full) {                                                       // máquina de escribir
        var n = Math.floor((now - st.t0) / 1000 * CPS);
        if (n >= st.text.length) { st.full = true; st.fullAt = now; $('vn').classList.add('full'); n = st.text.length; }
        $('vnText').textContent = st.text.slice(0, n);
      } else if (st.auto && now - st.fullAt > 900 + st.text.length * 25) next();
    })(t00);
  };

  V.init = function () {
    $('vn').addEventListener('click', next);
    $('vnSkip').addEventListener('click', function (e) { e.stopPropagation(); finish(); });
    $('vnAuto').addEventListener('click', function (e) { e.stopPropagation(); if (!st) return; st.auto = !st.auto; this.classList.toggle('on', st.auto); });
  };
})();
// FIN DE ARCHIVO
