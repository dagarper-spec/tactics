// Estado de la run roguelike: oro, grupo, piso, mochila. Datos puros (se guardan en Save.data.run); el progreso permanente va en Save.data.meta. Sin vista.
window.TT = window.TT || {};
(function () {
  var MAXGROUP = 4, SEED_PCT = 0.2, SEED_MAX = 100, FLOORS = 8, CAMP = 4;
  var R = TT.Run = { FLOORS: FLOORS, CAMP: CAMP, MAXGROUP: MAXGROUP };

  function D() { if (!TT.Save.data) TT.Save.fresh(); return TT.Save.data; }
  function meta() { return D().meta; }
  R.cur = function () { return TT.Save.data && TT.Save.data.run; };
  R.active = function () { return !!R.cur(); };
  R.save = function () { TT.Save.commit(); };

  // Empieza una run: grupo nuevo (David + 1 compañero), nivel 1, sin equipo, oro semilla.
  R.start = function (companion) {
    var d = D(), m = meta();
    TT.Party.roster = TT.Party.defaults(); d.party = TT.Party.roster;
    d.run = { gold: m.seedGold, earned: 0, floor: 0, node: null, map: null, party: ['warrior', companion], bag: [], hp: {}, pending: null, flags: {}, quests: [] };
    m.seedGold = 0; m.seen[companion] = true; TT.Save.commit(); return d.run;
  };
  R.gold = function () { var r = R.cur(); return r ? r.gold : 0; };
  R.addGold = function (n) { var r = R.cur(); if (!r) return; r.gold += n; r.earned += Math.max(0, n); R.save(); };
  R.spend = function (n) { var r = R.cur(); if (!r || r.gold < n) return false; r.gold -= n; R.save(); return true; };

  // Grupo de la run (ids de clase). David siempre va.
  R.party = function () { var r = R.cur(); return r ? r.party.slice() : []; };
  R.canRecruit = function (id) { var r = R.cur(); return !!r && r.party.length < MAXGROUP && r.party.indexOf(id) < 0; };
  R.recruit = function (id) { if (!R.canRecruit(id)) return false; var r = R.cur(); r.party.push(id); TT.Save.data.meta.seen[id] = true; R.save(); return true; };

  // Mochila compartida (ids de TT.Items sin equipar).
  R.bag = function () { var r = R.cur(); return r ? r.bag : []; };
  R.addItem = function (id) { var r = R.cur(); if (r) { r.bag.push(id); R.save(); } };
  R.equip = function (hero, itemId) {            // equipa desde la mochila; lo que había vuelve a la mochila
    var r = R.cur(), it = TT.Items[itemId], h = TT.Party.get(hero), i = r ? r.bag.indexOf(itemId) : -1;
    if (i < 0 || !it || r.party.indexOf(hero) < 0) return false;
    r.bag.splice(i, 1); if (h.equip[it.slot]) r.bag.push(h.equip[it.slot]);
    h.equip[it.slot] = itemId; TT.Party.commit(); return true;
  };

  // Piso y nodo actual del mapa (el mapa se genera en el hito B).
  R.setNode = function (floor, node) { var r = R.cur(); if (r) { r.floor = floor; r.node = node; R.save(); } };
  R.flag = function (k, v) { var r = R.cur(); if (!r) return; if (v === undefined) return r.flags[k]; r.flags[k] = v; R.save(); };

  // Fin de la run. Muerte: oro semilla (20 %, máx. 100) y un Recuerdo nuevo. Victoria: cuenta la victoria.
  R.end = function (won) {
    var d = D(), m = meta(), r = d.run; if (!r) return null;
    var res = { won: !!won, earned: r.earned, floor: r.floor, memory: null, seed: 0 };
    if (won) m.wins++; else { m.deaths++; m.memories++; res.memory = m.memories; }
    res.seed = Math.min(SEED_MAX, Math.floor(r.earned * SEED_PCT)); m.seedGold = res.seed;
    d.run = null; TT.Party.roster = TT.Party.defaults(); d.party = TT.Party.roster; TT.Save.commit(); return res;
  };
})();
// FIN DE ARCHIVO
