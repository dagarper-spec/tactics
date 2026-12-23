// Comentarios de los jugadores + registro de errores. Rellena FEEDBACK_URL con la página de itch.io (comentarios) cuando exista.
window.TT = window.TT || {};
(function () {
  var F = TT.Feedback = { URL: '', errors: [] };      // URL: p. ej. 'https://usuario.itch.io/ceniza-y-arena#comments'
  window.addEventListener('error', function (e) { F.errors.push((e.message || 'error') + ' @' + String(e.filename || '').split('/').pop() + ':' + (e.lineno || 0)); if (F.errors.length > 5) F.errors.shift(); });
  F.report = function () {
    var r = TT.Run && TT.Run.cur && TT.Run.cur(), v = document.getElementById('ver'), L = [];
    L.push('Ceniza y arena ' + (v ? v.textContent : '') + ' · ' + new Date().toISOString().slice(0, 10));
    if (r) L.push('Nivel: ' + r.level + ' · Grupo: ' + (r.party || []).join(',') + ' · Muertes: ' + (r.deaths || 0) + ' · Dificultad: ' + (TT.Run.diff ? TT.Run.diff() : ''));
    L.push('Pantalla: ' + innerWidth + 'x' + innerHeight + ' · ' + (navigator.userAgent || '').slice(0, 90));
    if (F.errors.length) L.push('Errores: ' + F.errors.join(' | '));
    return L.join('\n');
  };
  F.open = function () {
    var rep = F.report();
    TT.Menu.show({
      title: 'Enviar comentarios', cls: 'wide',
      html: '<p>¿Algo falla, es injusto o aburrido? Cuéntanoslo: es lo que más ayuda a mejorar el juego.</p><p class="dim">Pulsa «Copiar datos» y pégalos en tu comentario: así sabemos qué versión y qué partida tenías.</p><pre id="fbRep" style="white-space:pre-wrap;font-size:12px;text-align:left;opacity:.85">' + rep.replace(/</g, '&lt;') + '</pre><div id="fbMsg" class="dim"></div>',
      buttons: [
        { label: 'Copiar datos', fn: function () { var m = document.getElementById('fbMsg'); try { navigator.clipboard.writeText(rep).then(function () { m.textContent = 'Copiado.'; }, function () { m.textContent = 'No se pudo copiar: selecciona el texto.'; }); } catch (e) { m.textContent = 'No se pudo copiar: selecciona el texto.'; } return false; } },
        F.URL ? { label: 'Abrir comentarios', fn: function () { window.open(F.URL, '_blank'); return false; } } : null,
        { label: 'Cerrar' }].filter(Boolean)
    });
  };
})();
// FIN DE ARCHIVO
