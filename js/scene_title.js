// Escena de título: Continuar / Nueva partida. Solo DOM.
window.TT = window.TT || {};
(function () {
  function $(id) { return document.getElementById(id); }
  var armed = false;

  TT.Scenes.add('title', {
    three: false,
    enter: function () {
      if (TT.TitleBG) TT.TitleBG.build();
      var cvr = $('cover'); if (!TT.coverDone) {                                   // portada con botón «Comenzar» (una vez por carga)
        var im = $('coverImg'); im.src = innerWidth / innerHeight >= 1.25 ? 'img/cover-l' + (TT.lang === 'en' ? '-en' : '') + '.jpg' : 'img/cover-p' + (TT.lang === 'en' ? '-en' : '') + '.jpg'; cvr.hidden = false;
        $('coverGo').onclick = function () { TT.Audio.unlock(); TT.Audio.play('ui_confirm'); TT.coverDone = true; cvr.hidden = true; TT.Audio.playMusic('music_town', true); };
      } else { cvr.hidden = true; TT.Audio.playMusic('music_town', true); }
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
    }
  });
})();
// FIN DE ARCHIVO
