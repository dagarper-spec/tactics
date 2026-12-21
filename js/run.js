// Estado de la run roguelike: oro, grupo, piso, mochila. Datos puros (se guardan en Save.data.run); el progreso permanente va en Save.data.meta. Sin vista.
window.TT = window.TT || {};
(function () {
  var MAXGROUP = 4, SEED_PCT = 0.5, FLOORS = 8, CAMP = 4;      // CAMP = piso de hoguera única y obligatoria (nadie se la salta: ahí se revive y se sube de nivel); la 2.ª hoguera (piso 7) sigue siendo opcional
  var R = TT.Run = { SEED_PCT: SEED_PCT, FLOORS: FLOORS, CAMP: CAMP, MAXGROUP: MAXGROUP };

  function D() { if (!TT.Save.data) TT.Save.fresh(); return TT.Save.data; }
  function meta() { return D().meta; }
  // Cartera, mochila y consumibles PERMANENTES (en meta): se conservan entre expediciones. Migra los datos antiguos de la run.
  function inv() {
    var m = meta(), r = D().run;
    if (m.gold === undefined) m.gold = m.seedGold || 0; m.seedGold = 0; if (!m.bag) m.bag = []; if (!m.cons) m.cons = {};
    if (r && (r.bag || r.cons || r.gold !== undefined)) {
      (r.bag || []).forEach(function (b) { m.bag.push(b); }); Object.keys(r.cons || {}).forEach(function (k) { m.cons[k] = (m.cons[k] || 0) + r.cons[k]; }); m.gold += r.gold || 0;
      delete r.bag; delete r.cons; delete r.gold;
    }
    return m;
  }
  R.inv = inv;
  R.cur = function () { return TT.Save.data && TT.Save.data.run; };
  R.active = function () { return !!R.cur(); };
  R.save = function () { TT.Save.commit(); };

  // Empieza una run: Tom + 1 compañero. Nivel, equipo, habilidades, monedas y mochila son permanentes (no se reinician).
  R.start = function (companion) {
    var d = D(), m = meta();
    inv();
    d.run = { earned: 0, floor: 0, node: null, map: null, party: ['warrior', companion], hp: {}, pending: null, flags: {}, quests: [], relics: [], relicOffer: null };
    if (d.flags.potionPending) { m.cons.potion = (m.cons.potion || 0) + 1; d.run.flags.potion = 1; d.flags.potionPending = 0; }          // regalo de la tabernera antes de salir
    m.seen[companion] = true; TT.Save.commit(); return d.run;
  };
  // Dificultad elegible (permanente): 'easy' | 'normal' | 'hard'.
  R.diff = function () { return (meta().diff) || 'normal'; };
  R.setDiff = function (d) { if (TT.Bal.diffOff[d] === undefined) return false; meta().diff = d; R.save(); return true; };
  R.gold = function () { return inv().gold; };
  R.addGold = function (n) { var r = R.cur(); inv().gold += n; if (r) r.earned += Math.max(0, n); R.save(); };
  R.spend = function (n) { var m = inv(); if (m.gold < n) return false; m.gold -= n; R.save(); return true; };

  // Grupo de la run (ids de clase). David siempre va.
  R.party = function () { var r = R.cur(); return r ? r.party.slice() : []; };
  R.canRecruit = function (id) { var r = R.cur(); return !!r && r.party.length < MAXGROUP && r.party.indexOf(id) < 0; };
  R.recruit = function (id) { if (!R.canRecruit(id)) return false; var r = R.cur(); r.party.push(id); TT.Save.data.meta.seen[id] = true; R.save(); return true; };

  // Elegir compañero antes de salir: empieza la run o, si aún no se ha salido, cambia al compañero.
  R.canPick = function () { var r = R.cur(); return !r || (r.floor === 0 && !r.node); };
  R.begin = function (id) { var r = R.cur(); if (!r) return R.start(id); if (r.floor === 0 && !r.node) { r.party[1] = id; TT.Save.data.meta.seen[id] = true; R.save(); } return r; };
  R.unequip = function (hero, slot) { var h = TT.Party.get(hero); if (!h.equip[slot]) return false; inv().bag.push(h.equip[slot]); h.equip[slot] = null; TT.Party.commit(); return true; };
  // Mejora +1..+3 de un objeto (en la mochila o equipado) pagando oro de la run.
  // Precio final tras descuentos de reliquias.
  R.price = function (p) { return Math.max(1, Math.round(p * (1 - (TT.Relics ? TT.Relics.sum('disc') : 0)))); };
  R.upCost = function (s) { var it = TT.Item(s); return it.plus >= TT.MAXPLUS ? 0 : R.price(it.price * 0.6 * (it.plus + 1)); };
  R.upgrade = function (where, key) {              // where: 'bag' (key = posición) o 'hero:weapon' / 'hero:armor' (key = id del héroe)
    var m = inv(), s, c, t;
    s = where === 'bag' ? m.bag[key] : TT.Party.get(key).equip[where.split(':')[1]]; if (!s) return false;
    c = R.upCost(s); if (!c || m.gold < c) return false;
    t = TT.Item(s); t = t.id + ':' + (t.plus + 1); m.gold -= c;
    if (where === 'bag') m.bag[key] = t; else TT.Party.get(key).equip[where.split(':')[1]] = t;
    TT.Party.commit(); R.save(); return true;
  };
  R.buy = function (id) { var p = TT.Items[id] && R.price(TT.Items[id].price); if (!p || !R.spend(p)) return false; R.addItem(id); if (TT.Audio) TT.Audio.play('coin', 0.9); return true; };

  // Consumibles de la run (pociones, explosivos): cantidades por id de TT.Cons.
  R.cons = function (id) { return inv().cons[id] || 0; };
  R.consTotal = function () { return Object.keys(TT.Cons || {}).reduce(function (t, k) { return t + R.cons(k); }, 0); };
  R.giveCons = function (id) { var c = inv().cons; c[id] = R.cons(id) + 1; R.save(); };
  R.useCons = function (id) { if (R.cons(id) <= 0) return false; inv().cons[id]--; R.save(); return true; };
  R.buyCons = function (id) { var c = TT.Cons[id]; if (!c || !R.spend(R.price(c.price))) return false; R.giveCons(id); return true; };

  // Mochila compartida (ids de TT.Items sin equipar).
  R.bag = function () { return inv().bag; };
  R.addItem = function (id) { inv().bag.push(id); R.save(); };
  R.equip = function (hero, itemId) {            // equipa desde la mochila; lo que había vuelve a la mochila
    var b = inv().bag, it = TT.Item(itemId), h = TT.Party.get(hero), i = b.indexOf(itemId);
    if (i < 0 || !it || !h) return false;
    b.splice(i, 1); if (h.equip[it.slot]) b.push(h.equip[it.slot]);
    h.equip[it.slot] = itemId; TT.Party.commit(); return true;
  };

  // Piso y nodo actual del mapa (el mapa se genera en el hito B).
  R.setNode = function (floor, node) { var r = R.cur(); if (r) { r.floor = floor; r.node = node; R.save(); } };
  R.flag = function (k, v) { var r = R.cur(); if (!r) return; if (v === undefined) return r.flags[k]; r.flags[k] = v; R.save(); };

  // Fin de la run. Muerte: un Recuerdo nuevo (nada se pierde: nivel, equipo y monedas son permanentes). Victoria: cuenta la victoria.
  R.end = function (won) {
    var d = D(), m = meta(), r = d.run; if (!r) return null;
    var res = { won: !!won, earned: r.earned, floor: r.floor, memory: null, seed: 0 };
    if (won) m.wins++; else { m.deaths++; m.memories++; res.memory = m.memories; }
    inv(); d.run = null; TT.Save.commit(); return res;
  };
})();
// FIN DE ARCHIVO
