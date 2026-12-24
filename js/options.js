// Ventana «Opciones» del título: sonido y calidad de vídeo (los mismos ajustes del engranaje) + idioma y dificultad (solo botones, aún sin función).
window.TT = window.TT || {};
(function () {
  var O = TT.Options = {};
  O.DF = { easy: 'Fácil', normal: 'Normal', hard: 'Difícil' };
  O.HELP = { easy: 'Fácil: enemigos más blandos, menos oro y EXP.', normal: 'Normal: la dificultad pensada para el juego.', hard: 'Difícil: enemigos más duros, +25 % de oro y EXP.' };
  // Elige la dificultad (al empezar partida nueva, antes del clip inicial); done() al elegir. También se cambia en Opciones.
  O.pickDiff = function (done) {
    TT.Menu.show({ title: 'Dificultad', html: '<p>Elige cómo quieres jugar. Podrás cambiarla después en Opciones.</p>' + ['easy', 'normal', 'hard'].map(function (d) { return '<p class="dim">' + O.HELP[d] + '</p>'; }).join(''),
      buttons: ['easy', 'normal', 'hard'].map(function (d) { return { label: O.DF[d], main: d === 'normal', fn: function () { TT.Run.setDiff(d); if (done) done(); } }; }) });
  };
  O.open = function () {
    var A = TT.Audio, Q = TT.Quality, cur = (TT.R && TT.R.q && TT.R.q.name) || '';
    var html = '<div id="opBtns"></div><div id="opMsg" class="dim"></div>';
    TT.Menu.show({
      title: 'Opciones', html: html, cls: 'opts', buttons: [{ label: 'Cerrar' }],
      after: function (body) {
        var box = body.querySelector('#opBtns'), msg = body.querySelector('#opMsg');
        function add(label, fn) { var b = document.createElement('button'); b.className = 'plank'; b.textContent = label; b.onclick = function () { fn(b); }; box.appendChild(b); return b; }
        function snd(b) { b.textContent = (A.enabled ? '♪ ' : '✕ ') + 'Sonido: ' + (A.enabled ? 'Sí' : 'No'); }
        snd(add('', function (b) { A.unlock(); A.toggle(); snd(b); if (A.enabled) A.play('ui_select'); }));
        add('Calidad de vídeo: ' + cur, function () { var o = Q.order, k = o[(o.indexOf(Q.pick()) + 1) % o.length]; Q.save(k); location.reload(); });
        add(TT.lang === 'en' ? 'Credits' : 'Créditos', function () { var en = TT.lang === 'en'; TT.Menu.show({ title: en ? 'Credits' : 'Créditos', html: '<p><b>Ceniza y arena / Ash and Sand</b></p><p>' + (en ? 'Game design and development with Claude (Anthropic).' : 'Diseño y desarrollo con Claude (Anthropic).') + '</p><p>' + (en ? 'Sound effects: Kenney (kenney.nl), CC0.' : 'Efectos de sonido: Kenney (kenney.nl), CC0.') + '</p><p>' + (en ? 'Built with three.js.' : 'Hecho con three.js.') + '</p>', buttons: [{ label: en ? 'Close' : 'Cerrar' }] }); });
        add('Language: ' + (TT.lang === 'en' ? 'English' : 'Español'), function () { TT.setLang(TT.lang === 'en' ? 'es' : 'en'); });
        var dl = add('', function () { var o = ['easy', 'normal', 'hard'], d = o[(o.indexOf(TT.Run.diff()) + 1) % 3]; TT.Run.setDiff(d); dl.textContent = 'Dificultad: ' + O.DF[d]; msg.textContent = O.HELP[d]; });
        dl.textContent = 'Dificultad: ' + O.DF[TT.Run.diff()];
      }
    });
  };
})();
// FIN DE ARCHIVO
