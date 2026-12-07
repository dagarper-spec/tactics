// Ventana emergente genérica (pergamino sobre fondo oscuro): título, HTML y botones. Solo DOM.
window.TT = window.TT || {};
(function () {
  var M = TT.Menu = { open: false };
  function $(id) { return document.getElementById(id); }
  // show({ title, html, cls, buttons: [{ label, fn, main }] }); cls = clase extra del marco (p. ej. 'wide').: cada botón cierra la ventana salvo que fn devuelva false.
  M.show = function (o) {
    var el = $('menu'), b = $('menuBtns'); $('menuBox').className = 'panel' + (o.cls ? ' ' + o.cls : ''); $('menuTitle').textContent = o.title || ''; $('menuBody').innerHTML = o.html || '';
    b.innerHTML = '';
    (o.buttons || [{ label: 'Cerrar' }]).forEach(function (d) {
      var x = document.createElement('button'); x.className = 'plank' + (d.main ? ' main' : ''); x.textContent = d.label;
      x.onclick = function () { TT.Audio.play('ui_select'); if (!d.fn || d.fn() !== false) M.close(); }; b.appendChild(x);
    });
    el.hidden = false; M.open = true; if (o.after) o.after($('menuBody'));
  };
  M.close = function () { $('menu').hidden = true; M.open = false; };
  // Ficha de un héroe: nombre, nivel y estadísticas.
  M.card = function (id) {
    var r = TT.Party.get(id), s = TT.Party.stats(r);
    return '<b>' + r.name + '</b> · nivel ' + r.level + '<br><span class="dim">PV ' + s.hp + ' · Ataque ' + s.at + ' · Magia ' + s.mg + ' · Defensa ' + s.df + ' · Resist. ' + s.rs + ' · Vel. ' + s.vl + ' · Mov. ' + s.mv + '</span>';
  };
})();
// FIN DE ARCHIVO
