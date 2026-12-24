// Atajos de teclado para PC: 1-9 = acciones del panel, Espacio/Intro = acción principal, Esc = cancelar/atrás. Q/E y +/- ya están en camera.js.
window.TT = window.TT || {};
(function () {
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine) document.documentElement.classList.add('pc');
  function blocked() {
    var m = document.getElementById('menu'), ids = ['vn', 'cine', 'intro', 'end', 'cfg'], i, e;
    if (m && !m.hidden) return true;
    for (i = 0; i < ids.length; i++) { e = document.getElementById(ids[i]); if (e && !e.hidden && e.offsetParent !== null) return true; }
    return false;
  }
  window.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) || document.body.className.indexOf('scene-battle') < 0 || blocked()) return;
    var box = document.getElementById('actions'); if (!box) return;
    var grid = [].slice.call(box.querySelectorAll('.grid button')), sys = [].slice.call(box.querySelectorAll('.sys button')), k = e.key, b = null;
    if (/^[1-9]$/.test(k)) b = grid[+k - 1];
    else if (k === ' ' || k === 'Enter') b = box.querySelector('button.main') || grid.filter(function (x) { return /^(Confirmar|Terminar turno|Quedarse|Confirm|End turn|Stay)/.test(x.textContent); })[0];
    else if (k === 'Escape' || k === 'Backspace') b = sys.filter(function (x) { return /^(Cancelar|Atrás|Deshacer|Cancel|Back|Undo)/.test(x.textContent); })[0];
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  });
})();
// FIN DE ARCHIVO
