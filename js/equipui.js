// Menús de equipo (por personaje, con mochila) y de tienda (comprar y mejorar +1..+3 con oro de la run). Solo DOM; la lógica está en TT.Run.
window.TT = window.TT || {};
(function () {
  var N = { hp: 'PV', at: 'Ataque', mg: 'Magia', df: 'Defensa', rs: 'Resist.', vl: 'Vel.', mv: 'Mov.' }, SL = { weapon: 'Arma', armor: 'Armadura' };
  function mods(m) { return Object.keys(m).map(function (k) { return N[k] + ' ' + (m[k] > 0 ? '+' : '') + m[k]; }).join(', '); }
  function nm(s) { return s ? TT.Item(s).name : '(vacío)'; }
  function btn(attr, v, label, on) { return '<button class="mini" data-' + attr + '="' + v + '"' + (on === false ? ' disabled' : '') + '>' + label + '</button>'; }
  function wire(root, map) {                                   // data-xxx → función(valor)
    Object.keys(map).forEach(function (k) {
      Array.prototype.forEach.call(root.querySelectorAll('[data-' + k + ']'), function (b) { b.onclick = function () { TT.Audio.play('ui_select'); map[k](b.getAttribute('data-' + k)); }; });
    });
  }

  var E = TT.EquipUI = {};
  // Equipo de cada héroe del grupo; "Cambiar" abre la mochila filtrada por ranura.
  E.open = function (done) {
    var r = TT.Run.cur(); if (!r) return;
    var h = r.party.map(function (id) {
      var q = TT.Party.get(id);
      var sk = (q.skills || []).map(function (s) { return TT.Skills[s].name; }).join(', ') || 'ninguna', n = q.sp || 0;
      var lk = TT.Party.locked(id).map(function (s) { return '<div class="skr">' + TT.Skills[s].name + ' ' + btn('sk', id + ':' + s, n > 0 ? 'Activar (1 punto)' : 'Sin puntos', n > 0) + '</div>'; }).join('');
      return '<div class="eqh">' + TT.Menu.card(id) + '<div>Habilidades activas: ' + sk + '</div><div class="skp">' + (n > 0 ? '★ ' + n + ' punto' + (n > 1 ? 's' : '') + ' de habilidad disponible' + (n > 1 ? 's' : '') : 'Puntos de habilidad: 0 (1 por nivel)') + '</div>' + (lk ? '<div class="dim">Por activar:</div>' + lk : '') + ['weapon', 'armor'].map(function (sl) {
        return '<div>' + SL[sl] + ': ' + nm(q.equip[sl]) + ' ' + btn('sl', id + ':' + sl, 'Cambiar') + '</div>';
      }).join('') + '</div>';
    }).join('');
    TT.Menu.show({ title: 'Equipo', html: (TT.Save.flag('amulet') ? '<p class="dim">Amuleto del renacer: si el grupo cae, despertáis en el pueblo.</p>' : '') + '<p class="dim">Mochila: ' + (r.bag.length ? r.bag.map(nm).join(', ') : 'vacía') + '</p>' + h,
      buttons: [{ label: 'Cerrar', fn: function () { if (done) done(); } }],
      after: function (el) { wire(el, { sl: function (v) { E.slot(v.split(':')[0], v.split(':')[1], done); }, sk: function (v) { TT.Party.unlock(v.split(':')[0], v.split(':')[1]); E.open(done); } }); } });
  };
  E.slot = function (hero, sl, done) {
    var r = TT.Run.cur(), q = TT.Party.get(hero), seen = {};
    var rows = r.bag.filter(function (s) { return TT.Item(s).slot === sl; }).map(function (s) {
      return '<div>' + nm(s) + ' <span class="dim">' + mods(TT.Item(s).mod) + '</span> ' + btn('eq', s, 'Equipar') + '</div>';
    }).join('') || '<p class="dim">No tienes nada para esta ranura en la mochila.</p>';
    TT.Menu.show({ title: q.name + ' · ' + SL[sl], html: '<p>Ahora: <b>' + nm(q.equip[sl]) + '</b>' + (q.equip[sl] ? ' <span class="dim">' + mods(TT.Item(q.equip[sl]).mod) + '</span> ' + btn('un', 1, 'Quitar') : '') + '</p>' + rows,
      buttons: [{ label: 'Volver', fn: function () { E.open(done); return false; } }],
      after: function (el) { wire(el, { eq: function (s) { TT.Run.equip(hero, s); E.slot(hero, sl, done); }, un: function () { TT.Run.unequip(hero, sl); E.slot(hero, sl, done); } }); } });
  };

  var S = TT.ShopUI = {};
  // Tienda del herrero: comprar objetos y mejorar los que ya tienes.
  S.open = function (done) {
    var r = TT.Run.cur(); if (!r) return;
    var buy = Object.keys(TT.Items).map(function (id) {
      var it = TT.Item(id);
      return '<div>' + it.name + ' <span class="dim">' + mods(it.mod) + '</span> ' + btn('buy', id, it.price + ' ◎', r.gold >= it.price) + '</div>';
    }).join('');
    var cons = Object.keys(TT.Cons).map(function (id) { var c = TT.Cons[id]; return '<div>' + c.name + ' ×' + TT.Run.cons(id) + ' <span class="dim">' + c.desc + '</span> ' + btn('cb', id, c.price + ' ◎', r.gold >= c.price) + '</div>'; }).join('');
    var own = [];
    r.party.forEach(function (id) { ['weapon', 'armor'].forEach(function (sl) { var s = TT.Party.get(id).equip[sl]; if (s) own.push([TT.Party.get(id).name + ' · ', s, id + ':' + sl]); }); });
    r.bag.forEach(function (s, i) { own.push(['Mochila · ', s, 'bag:' + i]); });
    var up = own.map(function (o) {
      var c = TT.Run.upCost(o[1]);
      return '<div>' + o[0] + nm(o[1]) + ' ' + (c ? btn('up', o[2], 'Mejorar ' + c + ' ◎', r.gold >= c) : '<span class="dim">al máximo</span>') + '</div>';
    }).join('') || '<p class="dim">Aún no tienes objetos.</p>';
    TT.Menu.show({ title: 'Herrería · ' + r.gold + ' monedas', html: '<b>Consumibles</b> <span class="dim">(se usan en batalla)</span>' + cons + '<br><b>Comprar equipo</b>' + buy + '<br><b>Mejorar</b>' + up,
      buttons: [{ label: 'Salir', fn: function () { if (done) done(); } }],
      after: function (el) {
        wire(el, { buy: function (id) { TT.Run.buy(id); S.open(done); }, cb: function (id) { TT.Run.buyCons(id); S.open(done); },
          up: function (v) { var p = v.split(':'); TT.Run.upgrade(p[0] === 'bag' ? 'bag' : p[0] + ':' + p[1], p[0] === 'bag' ? +p[1] : p[0]); S.open(done); } });
      } });
  };

  // Botón "Equipo" de la barra superior (pueblo y mapa, con run activa).
  window.addEventListener('load', function () {
    var b = document.getElementById('eqBtn'); if (!b) return;
    function badge() { var r = TT.Run.cur(), n = 0; if (r && TT.Run.active()) r.party.forEach(function (id) { n += TT.Party.get(id).sp || 0; }); var t = n ? 'Equipo ★' + n : 'Equipo'; if (b.textContent !== t) b.textContent = t; b.classList.toggle('pts', n > 0); }
    setInterval(badge, 400); badge();
    b.addEventListener('click', function () { if (TT.Run.active() && !TT.Menu.open && !TT.Dialog.open) E.open(); });
  });
})();
// FIN DE ARCHIVO
