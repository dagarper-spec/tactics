// Partidas guardadas con nombre (como en otros juegos): lista, guardar, cargar y borrar. Lógica + ventanas (TT.Menu). La partida activa sigue en TT.Save ('tt_save').
window.TT = window.TT || {};
(function () {
  var IDX = 'tt_slots', MAX = 20, Sl = TT.Slots = {};
  function rd(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function wr(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(id) { return document.getElementById(id); }

  // Datos: lista [{id, name, t, info}] en 'tt_slots'; cada partida en 'tt_slot_<id>'.
  Sl.list = function () { var l = []; try { l = JSON.parse(rd(IDX) || '[]'); } catch (e) { l = []; } return l.sort(function (a, b) { return b.t - a.t; }); };
  Sl.info = function (d) {
    if (!d) return '';
    var r = d.run, m = d.meta || {}, n = r && r.party ? r.party.length : 0;
    return (r ? 'Expedición: piso ' + (r.floor || 0) + ' · ' + n + ' héroes' : 'En el pueblo') + ' · ' + (m.gold || 0) + ' monedas';
  };
  Sl.save = function (name) {                                    // guarda la partida actual con ese nombre (misma nombre = sobrescribe)
    var S = TT.Save; if (!S.data) return false; name = String(name || '').replace(/\s+/g, ' ').trim().slice(0, 24); if (!name) return false;
    S.data.slotName = name; S.commit(); var l = Sl.list(), e = null, i;
    for (i = 0; i < l.length; i++) if (l[i].name.toLowerCase() === name.toLowerCase()) e = l[i];
    if (!e) { if (l.length >= MAX) return false; e = { id: 's' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36) }; l.push(e); }
    e.name = name; e.t = Date.now(); e.info = Sl.info(S.data);
    return wr('tt_slot_' + e.id, JSON.stringify(S.data)) && wr(IDX, JSON.stringify(l));
  };
  Sl.exists = function (name) { return Sl.list().some(function (e) { return e.name.toLowerCase() === String(name).trim().toLowerCase(); }); };
  Sl.load = function (id) {                                      // la deja como partida activa
    var t = rd('tt_slot_' + id); if (!t) return false;
    if (!wr('tt_save', t)) return false; TT.Save.load(); if (!TT.Save.data) return false; TT.Party.load(); return true;
  };
  Sl.del = function (id) { try { localStorage.removeItem('tt_slot_' + id); } catch (e) {} wr(IDX, JSON.stringify(Sl.list().filter(function (e) { return e.id !== id; }))); };
  function when(t) { var d = new Date(t), p = function (n) { return (n < 10 ? '0' : '') + n; }; return p(d.getDate()) + '/' + p(d.getMonth() + 1) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); }

  // Ventana «Guardar partida»: nombre + lista de partidas existentes (tocar una rellena el nombre; guardar con un nombre existente pide confirmar).
  Sl.openSave = function () {
    var S = TT.Save; if (!S.data) return TT.Menu.show({ title: 'Guardar partida', html: 'No hay partida en curso.' });
    var l = Sl.list(), armed = '', inp = null;
    var html = '<input id="slName" type="text" maxlength="24" autocomplete="off" placeholder="Nombre de la partida" value="' + esc(S.data.slotName || 'Partida ' + (l.length + 1)) + '"><div id="slMsg" class="dim"></div>' +
      (l.length ? '<div class="dim">Partidas guardadas (toca una para sobrescribirla):</div>' + l.map(function (e) { return '<div class="slrow" data-n="' + esc(e.name) + '"><b>' + esc(e.name) + '</b><br><span class="dim">' + when(e.t) + ' · ' + esc(e.info) + '</span></div>'; }).join('') : '');
    TT.Menu.show({
      title: 'Guardar partida', html: html, cls: 'slots',
      after: function (body) { inp = body.querySelector('#slName'); Array.prototype.forEach.call(body.querySelectorAll('.slrow'), function (r) { r.onclick = function () { inp.value = r.getAttribute('data-n'); armed = ''; body.querySelector('#slMsg').textContent = ''; }; }); },
      buttons: [{
        label: 'Guardar', main: true, fn: function () {
          var n = inp.value.trim(), msg = document.getElementById('slMsg'); if (!n) { msg.textContent = 'Escribe un nombre.'; return false; }
          if (Sl.exists(n) && armed !== n.toLowerCase()) { armed = n.toLowerCase(); msg.textContent = 'Ya existe «' + n + '». Pulsa Guardar otra vez para sobrescribirla.'; return false; }
          if (!Sl.save(n)) { msg.textContent = 'No se pudo guardar (¿sin espacio o más de 20 partidas?).'; return false; }
          TT.Audio.play('ui_confirm'); setTimeout(function () { TT.Menu.show({ title: 'Partida guardada', html: '«' + esc(n) + '»' }); }, 0); return true;
        }
      }, { label: 'Cancelar' }]
    });
  };

  // Ventana «Cargar partida»: cada fila con Cargar y Borrar (borrar pide pulsar dos veces). done() se llama tras cargar.
  Sl.openLoad = function (done) {
    var l = Sl.list();
    var html = l.length ? l.map(function (e) { return '<div class="slrow"><b>' + esc(e.name) + '</b><br><span class="dim">' + when(e.t) + ' · ' + esc(e.info) + '</span><br><button class="mini" data-a="l" data-i="' + e.id + '">Cargar</button><button class="mini" data-a="d" data-i="' + e.id + '">Borrar</button></div>'; }).join('') : '<span class="dim">No hay partidas guardadas.</span>';
    TT.Menu.show({
      title: 'Cargar partida', html: html, cls: 'slots', buttons: [{ label: 'Cerrar' }],
      after: function (body) {
        var armed = '';
        Array.prototype.forEach.call(body.querySelectorAll('button'), function (b) {
          b.onclick = function () {
            var id = b.getAttribute('data-i'), a = b.getAttribute('data-a');
            if (a === 'l') { if (Sl.load(id)) { TT.Audio.play('ui_confirm'); TT.Menu.close(); if (done) done(); } else b.textContent = 'Error'; return; }
            if (armed !== id) { armed = id; b.textContent = '¿Seguro?'; return; }
            Sl.del(id); Sl.openLoad(done);
          };
        });
      }
    });
  };
})();
// FIN DE ARCHIVO
