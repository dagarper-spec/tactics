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
      cont.disabled = !S.exists(); $('hLoad').disabled = !TT.Slots.list().length; nw.textContent = 'Nueva partida';
      $('hSave').textContent = S.summary();
      function enter() { TT.Scenes.go(TT.Run.active() ? 'map' : 'area', { id: S.flag('area') || 'village' }); }
      cont.onclick = function () { TT.Audio.unlock(); TT.Audio.play('ui_confirm'); enter(); };
      $('hLoad').onclick = function () { TT.Audio.unlock(); TT.Audio.play('ui_select'); TT.Slots.openLoad(enter); };      // cargar una partida guardada con nombre
      $('hOpt').onclick = function () { TT.Audio.unlock(); TT.Audio.play('ui_select'); TT.Options.open(); };
      nw.onclick = function () {
        TT.Audio.unlock();
        if (S.exists() && !armed) { armed = true; nw.textContent = 'Pulsa otra vez: se borra la partida'; return; }
        S.fresh(); TT.Party.load(); TT.Audio.play('ui_confirm');
        var go = function () { TT.Scenes.go('area', { id: 'house' }); };
        TT.Options.pickDiff(function () { if (TT.Intro && TT.Intro.available()) TT.Intro.play(go); else go(); });   // dificultad y luego Escena Cero (con botón Saltar); sin WebGL pasa directo
      };
      $('hBat').onclick = function () {                                               // elegir el ejército enemigo de la batalla de prueba (TT.Encounters.tests)
        TT.Audio.unlock(); TT.Audio.play('ui_confirm');
        TT.Lab.open();
      };
    }
  });
})();
// FIN DE ARCHIVO
