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
  // Icono del kit (hoja 16 px, ampliada x2): [columna, fila].
  function ic(c, r, cls) { return '<span class="kic k' + c + '-' + r + ' ' + (cls || '') + '" style="background-position:-' + c * 32 + 'px -' + r * 32 + 'px"></span>'; }
  function skIcon(id) { var k = TT.Skills[id] || {}; return k.kind === 'taunt' || id === 'shield' ? [1, 8] : k.heal || k.kind === 'heal' ? [4, 7] : k.type === 'pierce' ? [3, 8] : k.stat === 'mag' || k.type === 'fire' || k.type === 'ice' ? [4, 8] : [0, 8]; }
  var SEL = null;
  // Menú Equipo: pestañas por héroe, ranuras de arma/armadura y árbol de habilidades (nodos del kit: oscuro = activa, claro = disponible, candado = sin puntos).
  E.open = function (done) {
    var r = TT.Run.cur(); if (!r) return;
    if (!SEL || r.party.indexOf(SEL) < 0) SEL = r.party[0];
    var id = SEL, q = TT.Party.get(id), n = q.sp || 0;
    var tabs = '<div class="eqtabs">' + r.party.map(function (h) { var x = TT.Party.get(h); return '<button class="mini' + (h === id ? ' on' : '') + '" data-hr="' + h + '">' + x.name + (((x.sp || 0) + (x.pk || 0)) ? ' ★' + ((x.sp || 0) + (x.pk || 0)) : '') + '</button>'; }).join('') + '</div>';
    var slots = '<div class="eqslots">' + ['weapon', 'armor'].map(function (sl) {
      return '<button class="eqslot" data-sl="' + id + ':' + sl + '">' + (sl === 'weapon' ? ic(0, 8) : ic(5, 6)) + '<b>' + SL[sl] + '</b><span class="dim">' + nm(q.equip[sl]) + '</span></button>';
    }).join('') + '</div>';
    var act = q.skills || [], lk = TT.Party.locked(id), all = act.map(function (k) { return [k, 1]; }).concat(lk.map(function (k) { return [k, 0]; }));
    var tree = '<div class="sktree">' + all.map(function (o, i) {
      var can = !o[1] && n > 0, st = o[1] ? 'on' : can ? 'can' : 'lock', nd = '<button class="node ' + st + '"' + (can ? ' data-sk="' + id + ':' + o[0] + '"' : '') + '>' + ic(skIcon(o[0])[0], skIcon(o[0])[1]) + (st === 'lock' ? '<span class="klock"></span>' : '') + '</button>';
      return (i ? '<i class="link' + (o[1] ? ' on' : '') + '"></i>' : '') + '<div class="nw">' + nd + '<small>' + TT.Skills[o[0]].name + '</small></div>';
    }).join('') + '</div>';
    var pk = q.pk || 0, PD = TT.Perks.pool, rl = (r.relics || []).length ? '<p class="dim">Reliquias: ' + r.relics.map(function (x) { return TT.Relics.defs[x].name; }).join(', ') + '</p>' : '';
    var gift = pk > 0 ? '<div class="skp">✦ Don de nivel: elige 1 de 3</div>' + TT.Perks.offer(q).map(function (pid) { return '<button class="perk" data-pk="' + id + ':' + pid + '"><b>' + PD[pid].name + '</b><span class="dim">' + PD[pid].desc + '</span></button>'; }).join('') : '';
    var own = (q.perks || []).length ? '<p class="dim">Dones: ' + q.perks.map(function (pid) { return PD[pid].name; }).join(', ') + '</p>' : '';
    TT.Menu.show({ title: 'Equipo', html: gift + own + rl + (TT.Save.flag('amulet') ? '<p class="dim">Amuleto del renacer: si el grupo cae, despertáis en el pueblo.</p>' : '') + '<p class="dim">Mochila: ' + (r.bag.length ? r.bag.map(nm).join(', ') : 'vacía') + '</p>' + tabs + '<div class="eqh">' + TT.Menu.card(id) + '</div>' + slots +
      '<div class="skp">' + (n > 0 ? '★ ' + n + ' punto' + (n > 1 ? 's' : '') + ' de habilidad: toca un nodo claro' : 'Puntos de habilidad: 0 (1 por nivel)') + '</div>' + tree,
      buttons: [{ label: 'Cerrar', fn: function () { if (done) done(); } }],
      after: function (el) { wire(el, { hr: function (v) { SEL = v; E.open(done); }, sl: function (v) { E.slot(v.split(':')[0], v.split(':')[1], done); }, pk: function (v) { TT.Perks.pick(v.split(':')[0], v.split(':')[1]); E.open(done); }, sk: function (v) { TT.Party.unlock(v.split(':')[0], v.split(':')[1]); E.open(done); } }); } });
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
      return '<div class="shr">' + (it.slot === 'armor' ? ic(5, 6) : ic(0, 8)) + '<span>' + it.name + '<br><span class="dim">' + mods(it.mod) + '</span></span>' + btn('buy', id, TT.Run.price(it.price) + ' ◎', r.gold >= TT.Run.price(it.price)) + '</div>';
    }).join('');
    var cons = Object.keys(TT.Cons).map(function (id) { var c = TT.Cons[id]; return '<div class="shr">' + (id === 'potion' ? ic(4, 7) : ic(0, 9)) + '<span>' + c.name + ' ×' + TT.Run.cons(id) + '<br><span class="dim">' + c.desc + '</span></span>' + btn('cb', id, TT.Run.price(c.price) + ' ◎', r.gold >= TT.Run.price(c.price)) + '</div>'; }).join('');
    var own = [];
    r.party.forEach(function (id) { ['weapon', 'armor'].forEach(function (sl) { var s = TT.Party.get(id).equip[sl]; if (s) own.push([TT.Party.get(id).name + ' · ', s, id + ':' + sl]); }); });
    r.bag.forEach(function (s, i) { own.push(['Mochila · ', s, 'bag:' + i]); });
    var up = own.map(function (o) {
      var c = TT.Run.upCost(o[1]);
      return '<div class="shr">' + (TT.Item(o[1]).slot === 'armor' ? ic(5, 6) : ic(0, 8)) + '<span>' + o[0] + nm(o[1]) + '</span> ' + (c ? btn('up', o[2], 'Mejorar ' + c + ' ◎', r.gold >= c) : '<span class="dim">al máximo</span>') + '</div>';
    }).join('') || '<p class="dim">Aún no tienes objetos.</p>';
    TT.Menu.show({ title: 'Herrería · ' + r.gold + ' monedas', html: '<div class="skp">Consumibles <span class="dim">(se usan en batalla)</span></div>' + cons + '<div class="skp">Comprar equipo</div>' + buy + '<div class="skp">Mejorar</div>' + up,
      buttons: [{ label: 'Salir', fn: function () { if (done) done(); } }],
      after: function (el) {
        wire(el, { buy: function (id) { TT.Run.buy(id); S.open(done); }, cb: function (id) { TT.Run.buyCons(id); S.open(done); },
          up: function (v) { var p = v.split(':'); TT.Run.upgrade(p[0] === 'bag' ? 'bag' : p[0] + ':' + p[1], p[0] === 'bag' ? +p[1] : p[0]); S.open(done); } });
      } });
  };

  // Botón "Equipo" de la barra superior (pueblo y mapa, con run activa).
  window.addEventListener('load', function () {
    var b = document.getElementById('eqBtn'); if (!b) return;
    function badge() { var r = TT.Run.cur(), n = 0; if (r && TT.Run.active()) r.party.forEach(function (id) { n += (TT.Party.get(id).sp || 0) + (TT.Party.get(id).pk || 0); }); var t = n ? 'Equipo ★' + n : 'Equipo'; if (b.textContent !== t) b.textContent = t; b.classList.toggle('pts', n > 0); }
    setInterval(badge, 400); badge();
    b.addEventListener('click', function () { if (TT.Run.active() && !TT.Menu.open && !TT.Dialog.open) E.open(); });
  });
})();
// FIN DE ARCHIVO
