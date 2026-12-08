// Escena de título: Continuar / Nueva partida. Solo DOM.
window.TT = window.TT || {};
(function () {
  function $(id) { return document.getElementById(id); }
  var armed = false;

  TT.Scenes.add('title', {
    three: false,
    enter: function () {
      var S = TT.Save; S.load(); TT.Party.load(); armed = false;
      if (TT.Intro) TT.Intro.preload();
      var cont = $('hCont'), nw = $('hNew');
      cont.disabled = !S.exists(); nw.textContent = 'Nueva partida';
      $('hSave').textContent = S.summary();
      cont.onclick = function () { TT.Audio.unlock(); TT.Audio.play('ui_confirm'); TT.Scenes.go(TT.Run.active() ? 'map' : 'area', { id: S.flag('area') || 'village' }); };
      nw.onclick = function () {
        TT.Audio.unlock();
        if (S.exists() && !armed) { armed = true; nw.textContent = 'Pulsa otra vez: se borra la partida'; return; }
        S.fresh(); TT.Party.load(); TT.Audio.play('ui_confirm');
        var go = function () { TT.Scenes.go('area', { id: 'house' }); };
        if (TT.Intro && TT.Intro.available()) TT.Intro.play(go); else go();             // Escena Cero (con botón Saltar); sin WebGL pasa directo
      };
      $('hBat').onclick = function () {                                               // elegir el ejército enemigo de la batalla de prueba (TT.Encounters.tests)
        TT.Audio.unlock(); TT.Audio.play('ui_confirm');
        TT.Menu.show({ title: 'Probar batalla', html: '<span class="dim">Elige el ejército enemigo.</span>', buttons: TT.Encounters.tests.map(function (t) { return { label: t.name, main: true, fn: function () { TT.Scenes.go('battle', { enc: t.id }); } }; }).concat([{ label: 'Cancelar' }]) });
      };
    }
  });
})();
// FIN DE ARCHIVO
