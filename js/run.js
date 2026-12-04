// Estado de la run roguelike: oro, grupo, piso, mochila. Datos puros (se guardan en Save.data.run); el progreso permanente va en Save.data.meta. Sin vista.
window.TT = window.TT || {};
(function () {
  var MAXGROUP = 4, SEED_PCT = 0.5, FLOORS = 8, CAMP = 4;
  var R = TT.Run = { SEED_PCT: SEED_PCT, FLOORS: FLOORS, CAMP: CAMP, MAXGROUP: MAXGROUP };

  function D() { if (!TT.Save.data) TT.Save.fresh(); return TT.Save.data; }
  function meta() { return D().meta; }
  R.cur = function () { return TT.Save.data && TT.Save.data.run; };
  R.active = function () { return !!R.cur(); };
  R.save = function () { TT.Save.commit(); };

  // Empieza una run: grupo nuevo (David + 1 compañero), nivel 1, sin equipo, oro semilla.
  R.start = function (companion) {
    var d = D(), m = meta();
    TT.Party.roster = TT.Party.defaults(); d.party = TT.Party.roster;
    d.run = { gold: m.seedGold, earned: 0, floor: 0, node: null, map: null, party: ['warrior', companion], bag: [], hp: {}, pending: null, cons: {}, flags: {}, quests: [], relics: [], relicOffer: null };
    if (d.flags.potionPending) { d.run.cons.potion = 1; d.run.flags.potion = 1; d.flags.potionPending = 0; }          // regalo de la tabernera antes de salir
    m.seedGold = 0; m.seen[companion] = true; TT.Save.commit(); return d.run;
  };
  R.gold = function () { var r = R.cur(); return r ? r.gold : 0; };
  R.addGold = function (n) { var r = R.cur(); if (!r) return; r.gold += n; r.earned += Math.max(0, n); R.save(); };
  R.spend = function (n) { var r = R.cur(); if (!r || r.gold < n) return false; r.gold -= n; R.save(); return true; };

  // Grupo de la run (ids de clase). David siempre va.
  R.party = function () { var r = R.cur(); return r ? r.party.slice() : []; };
  R.canRecruit = function (id) { var r = R.cur(); return !!r && r.party.length < MAXGROUP && r.party.indexOf(id) < 0; };
  R.recruit = function (id) { if (!R.canRecruit(id)) return false; var r = R.cur(); r.party.push(id); TT.Save.data.meta.seen[id] = true; R.save(); return true; };

  // Elegir compañero antes de salir: empieza la run o, si aún no se ha salido, cambia al compañero.
  R.canPick = function () { var r = R.cur(); return !r || (r.floor === 0 && !r.node); };
  R.begin = function (id) { var r = R.cur(); if (!r) return R.start(id); if (r.floor === 0 && !r.node) { r.party[1] = id; TT.Save.data.meta.seen[id] = true; R.save(); } return r; };
  R.unequip = function (hero, slot) { var r = R.cur(), h = TT.Party.get(hero); if (!r || !h.equip[slot]) return false; r.bag.push(h.equip[slot]); h.equip[slot] = null; TT.Party.commit(); return true; };
  // Mejora +1..+3 de un objeto (en la mochila o equipado) pagando oro de la run.
  // Precio final tras descuentos de reliquias.
  R.price = function (p) { return Math.max(1, Math.round(p * (1 - (TT.Relics ? TT.Relics.sum('disc') : 0)))); };
  R.upCost = function (s) { var it = TT.Item(s); return it.plus >= TT.MAXPLUS ? 0 : R.price(it.price * 0.6 * (it.plus + 1)); };
  R.upgrade = function (where, key) {              // where: 'bag' (key = posición) o 'hero:weapon' / 'hero:armor' (key = id del héroe)
    var r = R.cur(), s, c, t; if (!r) return false;
    s = where === 'bag' ? r.bag[key] : TT.Party.get(key).equip[where.split(':')[1]]; if (!s) return false;
    c = R.upCost(s); if (!c || r.gold < c) return false;
    t = TT.Item(s); t = t.id + ':' + (t.plus + 1); r.gold -= c;
    if (where === 'bag') r.bag[key] = t; else TT.Party.get(key).equip[where.split(':')[1]] = t;
    TT.Party.commit(); R.save(); return true;
  };
  R.buy = function (id) { var p = TT.Items[id] && R.price(TT.Items[id].price); if (!p || !R.spend(p)) return false; R.addItem(id); return true; };

  // Consumibles de la run (pociones, explosivos): cantidades por id de TT.Cons.
  R.cons = function (id) { var r = R.cur(); return r && r.cons ? r.cons[id] || 0 : 0; };
  R.consTotal = function () { return Object.keys(TT.Cons || {}).reduce(function (t, k) { return t + R.cons(k); }, 0); };
  R.giveCons = function (id) { var r = R.cur(); if (!r) return; r.cons = r.cons || {}; r.cons[id] = R.cons(id) + 1; R.save(); };
  R.useCons = function (id) { var r = R.cur(); if (!r || R.cons(id) <= 0) return false; r.cons[id]--; R.save(); return true; };
  R.buyCons = function (id) { var r = R.cur(), c = TT.Cons[id]; if (!r || !c || !R.spend(R.price(c.price))) return false; r.cons = r.cons || {}; r.cons[id] = R.cons(id) + 1; R.save(); return true; };

  // Mochila compartida (ids de TT.Items sin equipar).
  R.bag = function () { var r = R.cur(); return r ? r.bag : []; };
  R.addItem = function (id) { var r = R.cur(); if (r) { r.bag.push(id); R.save(); } };
  R.equip = function (hero, itemId) {            // equipa desde la mochila; lo que había vuelve a la mochila
    var r = R.cur(), it = TT.Item(itemId), h = TT.Party.get(hero), i = r ? r.bag.indexOf(itemId) : -1;
    if (i < 0 || !it || r.party.indexOf(hero) < 0) return false;
    r.bag.splice(i, 1); if (h.equip[it.slot]) r.bag.push(h.equip[it.slot]);
    h.equip[it.slot] = itemId; TT.Party.commit(); return true;
  };

  // Piso y nodo actual del mapa (el mapa se genera en el hito B).
  R.setNode = function (floor, node) { var r = R.cur(); if (r) { r.floor = floor; r.node = node; R.save(); } };
  R.flag = function (k, v) { var r = R.cur(); if (!r) return; if (v === undefined) return r.flags[k]; r.flags[k] = v; R.save(); };

  // Fin de la run. Muerte: oro semilla (50 % del oro ganado) y un Recuerdo nuevo. Victoria: cuenta la victoria.
  R.end = function (won) {
    var d = D(), m = meta(), r = d.run; if (!r) return null;
    var res = { won: !!won, earned: r.earned, floor: r.floor, memory: null, seed: 0 };
    if (won) m.wins++; else { m.deaths++; m.memories++; res.memory = m.memories; }
    res.seed = Math.floor(r.earned * SEED_PCT); m.seedGold = res.seed;
    d.run = null; TT.Party.roster = TT.Party.defaults(); d.party = TT.Party.roster; TT.Save.commit(); return res;
  };
})();
// FIN DE ARCHIVO
