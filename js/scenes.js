// Gestor de escenas (título, batalla, pueblo...). Cada escena: { enter(arg) -> función update(dt, time) opcional, leave(), three: usa el render 3D }.
// La escena activa se refleja como clase "scene-<nombre>" en <body> para que el CSS muestre u oculte la interfaz.
window.TT = window.TT || {};
(function () {
  var FADE = 350;
  var Sc = TT.Scenes = { defs: {}, cur: null, name: '', upd: null, busy: false };

  Sc.add = function (name, def) { Sc.defs[name] = def; };

  // go('batalla', arg, instantaneo)
  Sc.go = function (name, arg, instant) {
    if (name === 'area' && TT.Hub && TT.Hub.handles((arg && arg.id) || 'village')) name = 'hub';   // low poly: el pueblo es el hub
    if (name === 'map' && TT.LP && Sc.defs.map3d) name = 'map3d';
    var def = Sc.defs[name];
    if (!def || Sc.busy) return false;
    var fade = document.getElementById('fade');
    function swap() {
      if (Sc.cur && Sc.cur.leave) Sc.cur.leave();
      Sc.cur = def; Sc.name = name; Sc.upd = null;
      document.body.className = 'scene-' + name;
      var r = null;
      try { r = def.enter ? def.enter(arg) : null; } catch (e) { Sc.fail(name, e); }   // si la escena falla al cargar: se avisa en pantalla (antes quedaba el fundido negro para siempre)
      Sc.upd = typeof r === 'function' ? r : null;
    }
    if (instant) { swap(); return true; }
    Sc.busy = true; fade.classList.add('on');
    setTimeout(function () {
      swap();
      setTimeout(function () { fade.classList.remove('on'); Sc.busy = false; }, 60);
    }, FADE);
    return true;
  };

  // Muestra el error de carga de una escena y libera el fundido, para poder enviar el texto del fallo.
  Sc.fail = function (name, e) {
    var d = document.getElementById('sceneErr') || document.body.appendChild(document.createElement('div')); d.id = 'sceneErr';
    d.style.cssText = 'position:fixed;left:8px;right:8px;top:8px;z-index:99999;background:#400;color:#fff;font:12px monospace;padding:8px;border-radius:6px;white-space:pre-wrap';
    d.textContent = 'Error al cargar «' + name + '»: ' + (e && (e.stack || e.message) || e).toString().slice(0, 600) + '\n(toca para cerrar)'; d.onclick = function () { d.remove(); };
    if (window.console) console.error(e); document.getElementById('fade').classList.remove('on'); Sc.busy = false;
  };
  Sc.update = function (raw, now) { if (Sc.upd) Sc.upd(raw, now); };
  Sc.is3d = function () { return !!(Sc.cur && Sc.cur.three); };
})();
// FIN DE ARCHIVO
