// Menús de comercio del pueblo: HERRERÍA (Joseph: comprar y mejorar armas y armaduras con monedas) y TABERNA (Ann: elegir compañero y comprar consumibles).
// Las monedas son permanentes (TT.Run.gold). Solo DOM; la lógica está en TT.Run.
window.TT = window.TT || {};
(function () {
  var K = TT.EqKit, S = TT.ShopUI = {}, T = TT.TavernUI = {}, TAB = 'buy', MSG = '';
  function gold() { return '<div class="hh-gold">' + '<span class="hh-coin">◎</span>' + '<b>' + TT.Run.gold() + '</b> monedas</div>'; }
  function msg() { var m = MSG; MSG = ''; return m ? '<div class="hh-msg">' + m + '</div>' : ''; }

  // HERRERÍA. opts.cons = también vende consumibles (el mercader ambulante del mapa).
  function owned(id) { var n = 0, base = function (x) { return String(x).split(':')[0]; }; TT.Run.bag().forEach(function (x) { if (base(x) === id) n++; }); ['warrior', 'archer', 'mage', 'cleric'].forEach(function (h) { var q = TT.Party.get(h); if (q) ['weapon', 'armor'].forEach(function (sl) { if (q.equip[sl] && base(q.equip[sl]) === id) n++; }); }); return n; }   // copias en mochila + equipadas
  S.open = function (done, opts) {
    opts = opts || {}; var g = TT.Run.gold(), tabs = '<div class="hh-tabs two"><button class="hh-tab' + (TAB === 'buy' ? ' on' : '') + '" data-tab="buy"><b>Comprar</b></button><button class="hh-tab' + (TAB === 'up' ? ' on' : '') + '" data-tab="up"><b>Mejorar</b></button></div>', body;
    if (TAB === 'buy') {
      body = Object.keys(TT.Items).map(function (id) {
        var it = TT.Item(id), p = TT.Run.price(it.price);
        return '<div class="hh-row">' + K.slotIc(it) + '<span><b>' + it.name + '</b><small>' + K.mods(it.mod) + ' · Tienes: <b>' + owned(id) + '</b></small></span>' + K.btn('buy', id, p + ' ◎', g >= p, 'go') + '</div>';
      }).join('');
      if (opts.cons) body += '<div class="hh-sec">Consumibles</div>' + Object.keys(TT.Cons).map(function (id) { var c = TT.Cons[id], p = TT.Run.price(c.price); return '<div class="hh-row">' + (id === 'bomb' ? K.ic(0, 9) : id === 'elixir' ? K.ic(6, 7) : K.ic(4, 7)) + '<span><b>' + c.name + '</b><small>Tienes: <b>' + TT.Run.cons(id) + '</b> · ' + c.desc + '</small></span>' + K.btn('cb', id, p + ' ◎', g >= p, 'go') + '</div>'; }).join('');
    } else {
      var own = []; ['warrior', 'archer', 'mage', 'cleric'].forEach(function (id) { ['weapon', 'armor'].forEach(function (sl) { var s = TT.Party.get(id).equip[sl]; if (s) own.push([TT.Party.get(id).name + ' · ', s, id + ':' + sl]); }); });
      TT.Run.bag().forEach(function (s, i) { own.push(['Mochila · ', s, 'bag:' + i]); });
      body = own.map(function (o) {
        var c = TT.Run.upCost(o[1]), it = TT.Item(o[1]);
        return '<div class="hh-row">' + K.slotIc(it) + '<span><small>' + o[0].replace(' · ', '') + '</small><b>' + it.name + '</b><small>' + K.mods(it.mod) + '</small></span>' + (c ? K.btn('up', o[2], 'Mejorar ' + c + ' ◎', g >= c, 'go') : '<span class="hh-tag ok">Al máximo</span>') + '</div>';
      }).join('') || '<p class="dim">Aún no tienes objetos que mejorar. Cada mejora (+1 a +3) sube un 30 % sus bonos.</p>';
    }
    TT.Menu.show({ title: opts.cart ? 'Carro del herrero' : 'Herrería de Joseph', cls: 'wide', html: msg() + gold() + tabs + body, buttons: [{ label: 'Salir', fn: function () { if (done) done(); } }],
      after: function (el) {
        K.wire(el, { tab: function (v) { TAB = v; S.open(done, opts); }, buy: function (id) { if (TT.Run.buy(id)) MSG = 'Comprado: ' + TT.Item(id).name + ' (está en tu mochila; equípalo en la casa).'; S.open(done, opts); },
          cb: function (id) { TT.Run.buyCons(id); S.open(done, opts); },
          up: function (v) { var p = v.split(':'); TT.Run.upgrade(p[0] === 'bag' ? 'bag' : p[0] + ':' + p[1], p[0] === 'bag' ? +p[1] : p[0]); S.open(done, opts); } });
      } });
  };

  // TABERNA: compañero de la expedición y consumibles.
  var MATES = { archer: 'Arquero: daño a distancia y mucha velocidad.', mage: 'Maga: daño mágico en área, frágil.', cleric: 'Clériga: cura y apoyo al grupo.' };
  // opts.inn = cabaña del camino (nodo del mapa): se puede cambiar de compañero aunque la expedición ya haya empezado.
  T.open = function (done, opts) {
    opts = opts || {}; var r = TT.Run.cur(), cur = r ? r.party[1] : null, can = opts.inn || TT.Run.canPick(), g = TT.Run.gold();
    var mates = Object.keys(MATES).filter(function (id) { return opts.inn || id !== 'archer'; }).map(function (id) {
      var q = TT.Party.get(id), on = r ? r.party.indexOf(id) >= 0 : false;
      var add = opts.inn ? TT.Run.canRecruit(id) : can, full = opts.inn && !on && r && r.party.length >= TT.Run.MAXGROUP;
      return '<div class="hh-row' + (on ? ' now' : '') + '">' + K.pic(id, 52) + '<span><b>' + q.name + '</b><small>' + MATES[id] + '</small><small>Nivel ' + q.level + '</small></span>' + (on ? '<span class="hh-tag ok">Viaja contigo</span>' : full ? '<span class="hh-tag lock">Grupo completo</span>' : K.btn('mate', id, opts.inn ? 'Añadir al grupo' : 'Elegir', add, 'go')) + '</div>';
    }).join('');
    var cons = Object.keys(TT.Cons).map(function (id) { var c = TT.Cons[id], p = TT.Run.price(c.price); return '<div class="hh-row">' + (id === 'bomb' ? K.ic(0, 9) : id === 'elixir' ? K.ic(6, 7) : K.ic(4, 7)) + '<span><b>' + c.name + '</b><small>Tienes: <b>' + TT.Run.cons(id) + '</b> · ' + c.desc + '</small></span>' + K.btn('cb', id, p + ' ◎', g >= p, 'go') + '</div>'; }).join('');
    TT.Menu.show({ title: opts.inn ? 'Cabaña del camino' : 'Taberna de Ann', cls: 'wide', html: msg() + gold() + '<div class="hh-sec">' + (opts.inn ? 'Añadir al grupo <span class="dim">(máx. ' + TT.Run.MAXGROUP + ')</span>' : 'Compañero de la expedición') + '</div>' + mates + '<div class="hh-sec">Consumibles <span class="dim">(se usan en batalla)</span></div>' + cons,
      buttons: [{ label: 'Salir', fn: function () { if (done) done(); } }],
      after: function (el) { K.wire(el, { mate: function (id) { if (opts.inn) TT.Run.recruit(id); else TT.Run.begin(id); MSG = TT.Party.get(id).name + (opts.inn ? ' se une al grupo.' : ' viajará contigo.'); if (opts.inn && TT.Story && TT.Story.fourth && TT.Story.fourth(id, function () { T.open(done, opts); })) return; T.open(done, opts); }, cb: function (id) { TT.Run.buyCons(id); T.open(done, opts); } }); } });
  };
})();
// FIN DE ARCHIVO
