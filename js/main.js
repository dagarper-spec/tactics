// Arranque: render compartido, ajustes, bucle con delta time y gestor de escenas.
window.TT = window.TT || {};
(function () {
  function $(id) { return document.getElementById(id); }

  function start() {
    if (typeof THREE === 'undefined' || !THREE.EffectComposer || !THREE.UnrealBloomPass || !THREE.FXAAShader) {
      $('hSave').textContent = 'No se pudo cargar three.js. Comprueba la conexión.';
      document.body.className = 'scene-title';
      return;
    }
    TT.Sheets.load(boot);
  }

  function boot() {
    var qKey = TT.Quality.pick();
    var R = TT.R = TT.Render.init($('game'), qKey);

    $('rotL').addEventListener('click', function () { TT.Cam.rotate(-1); });
    $('rotR').addEventListener('click', function () { TT.Cam.rotate(1); });
    function ask(title, txt, fn) { TT.Menu.show({ title: title, html: txt, buttons: [{ label: 'Sí', main: true, fn: fn }, { label: 'No', fn: function () { gear(); return false; } }] }); return false; }
    function back() { TT.Scenes.go(TT.Run.active() ? 'map' : 'area', { id: TT.Save.flag('area') || 'village' }); }
    function gear() {                                                // menú de la rueda dentada
      TT.Menu.show({ title: 'Menú', cls: 'gear', buttons: [
        { label: 'Pausa', fn: function () { TT.paused = true; if (TT.Audio.ctx && TT.Audio.ctx.suspend) try { TT.Audio.ctx.suspend(); } catch (e) {} TT.Menu.show({ title: 'Pausa', html: 'El juego está en pausa.', buttons: [{ label: 'Reanudar', main: true, fn: function () { TT.paused = false; if (TT.Audio.ctx && TT.Audio.ctx.resume) try { TT.Audio.ctx.resume(); } catch (e) {} } }] }); return false; } },
        { label: 'Guardar', fn: function () { TT.Slots.openSave(); return false; } },
        { label: 'Cargar', fn: function () { TT.Slots.openLoad(back); return false; } },
        { label: 'Opciones', fn: function () { TT.Options.open(); return false; } },
        { label: 'Inicio', fn: function () { return ask('Volver al inicio', 'Se conserva el progreso de la partida actual. ¿Volver al menú de inicio?', function () { TT.Scenes.go('title'); }); } },
        { label: 'Salir', fn: function () {
          return ask('Salir', 'Se conserva el progreso. ¿Salir del juego?', function () {
            TT.Scenes.go('title'); try { window.close(); } catch (e) {}
            setTimeout(function () { TT.Menu.show({ title: 'Hasta pronto', html: 'Ya puedes cerrar esta pestaña o la aplicación.' }); }, 350);
          });
        } },
        { label: 'Cerrar' }] });
    }
    $('cfgBtn').addEventListener('click', function () { TT.Audio.play('ui_select'); if (TT.Menu.open) TT.Menu.close(); else gear(); });
    var A = TT.Audio; A.init();
    var sb = $('snd');
    function sndLook() { sb.style.opacity = A.enabled ? 1 : 0.4; sb.textContent = (A.enabled ? '\u266A ' : '\u2715 ') + 'Sonido'; }
    sndLook();
    sb.addEventListener('click', function () { A.unlock(); A.toggle(); sndLook(); if (A.enabled) A.play('ui_select'); });
    document.addEventListener('pointerdown', function first() { A.unlock(); document.removeEventListener('pointerdown', first); });
    var qb = $('qual');
    qb.textContent = 'Calidad: ' + R.q.name;
    qb.addEventListener('click', function () {
      var o = TT.Quality.order, k = o[(o.indexOf(qKey) + 1) % o.length];
      TT.Quality.save(k); location.reload();
    });

    var pb = $('pix'), pv = TT.Quality.pix();
    pb.textContent = 'Pixelado: ' + TT.Quality.pixLevels[pv].name;
    if (TT.LP) pb.style.display = 'none';   // el pixelado no aplica al modo low poly
    pb.addEventListener('click', function () { TT.Quality.savePix((pv + 1) % TT.Quality.pixLevels.length); location.reload(); });

    // Bucle con delta time (limitado para no dar saltos tras una pausa).
    var last = performance.now();
    function frameLoop(now) {
      requestAnimationFrame(frameLoop);
      var raw = Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now;
      if (TT.paused) { last = now; if (TT.Scenes.is3d()) R.render(); return; }   // pausa: congela la lógica y las animaciones
      TT.Scenes.update(raw, now);
      if (TT.Scenes.is3d()) R.render();
    }
    requestAnimationFrame(frameLoop);

    var retry = false;                                        // "Jugar de nuevo" salta el título
    try { retry = sessionStorage.getItem('tt_retry') === '1'; sessionStorage.removeItem('tt_retry'); } catch (e) {}
    TT.VN.init(); TT.Save.load(); TT.Party.load();
    TT.Pack.load(function () { TT.Scenes.go(retry ? 'battle' : 'title', null, true); });
  }

  window.addEventListener('load', start);
})();
// FIN DE ARCHIVO
