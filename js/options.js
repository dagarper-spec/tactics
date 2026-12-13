// Ventana «Opciones» del título: sonido y calidad de vídeo (los mismos ajustes del engranaje) + idioma y dificultad (solo botones, aún sin función).
window.TT = window.TT || {};
(function () {
  var O = TT.Options = {};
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
        add('Idioma: Español', function () { msg.textContent = 'Idioma: próximamente.'; });
        add('Dificultad: Normal', function () { msg.textContent = 'Dificultad: próximamente.'; });
      }
    });
  };
})();
// FIN DE ARCHIVO
