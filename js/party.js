// Grupo del jugador: héroes como datos que se guardan (clase, nivel, experiencia, equipo, habilidades). Sin dependencias de vista.
window.TT = window.TT || {};
(function () {
  var KEYS = ['hp', 'at', 'mg', 'df', 'rs', 'vl', 'mv'];
  TT.MAXLV = 8;

  // Mejora por nivel de cada clase (el nivel 1 es la base de TT.Defs, ya equilibrada).
  TT.Growth = {
    warrior: { hp: 12, at: 2, mg: 1, df: 2, rs: 1, vl: 0, mv: 0 },
    archer:  { hp: 8,  at: 2, mg: 1, df: 1, rs: 1, vl: 1, mv: 0 },
    mage:    { hp: 7,  at: 1, mg: 3, df: 1, rs: 2, vl: 0, mv: 0 },
    cleric:  { hp: 8,  at: 1, mg: 2, df: 1, rs: 2, vl: 0, mv: 0 }
  };
  // Objetos de equipo: { id: { slot: 'weapon'|'armor', name, mod: { at: 2 }, price } }. Se rellena en el hito de equipo.
  TT.Items = TT.Items || {};

  var P = TT.Party = { roster: {} };

  function fresh(id, name) { return { id: id, cls: id, name: name, level: 1, xp: 0, equip: { weapon: null, armor: null }, skills: [], sp: 0, joined: true }; }
  P.defaults = function () {
    return { warrior: fresh('warrior', 'David'), archer: fresh('archer', 'Helen'), mage: fresh('mage', 'Marta'), cleric: fresh('cleric', 'Clara') };
  };

  // Carga el grupo de la partida guardada (o el inicial).
  P.load = function () {
    var s = TT.Save && TT.Save.data && TT.Save.data.party;
    P.roster = s ? JSON.parse(JSON.stringify(s)) : P.defaults();
  };
  P.commit = function () { if (TT.Save && TT.Save.data) { TT.Save.data.party = P.roster; TT.Save.commit(); } };
  P.get = function (id) { if (!P.roster[id]) P.roster = P.roster && Object.keys(P.roster).length ? P.roster : P.defaults(); return P.roster[id]; };

  // Experiencia: cuesta 30 + 10 por nivel. Devuelve los niveles ganados.
  P.need = function (lv) { return 30 + 10 * lv; };
  P.addXp = function (id, n) {
    var r = P.get(id), up = 0; if (r.level >= TT.MAXLV) return 0; r.xp += n;
    while (r.level < TT.MAXLV && r.xp >= P.need(r.level)) { r.xp -= P.need(r.level); r.level++; up++; }
    r.sp = (r.sp || 0) + up; r.pk = (r.pk || 0) + up;   // cada nivel: 1 punto de habilidad y 1 don a elegir                         // cada nivel da 1 punto para activar una habilidad
    P.commit(); return up;
  };

  // Habilidades del kit (sin la básica) y activación con puntos.
  P.locked = function (id) { var r = P.get(id), a = r.skills || []; return TT.Kit[r.cls].slice(1).filter(function (s) { return a.indexOf(s) < 0; }); };
  P.unlock = function (id, sk) { var r = P.get(id); if (!(r.sp > 0) || P.locked(id).indexOf(sk) < 0) return false; (r.skills = r.skills || []).push(sk); r.sp--; P.commit(); return true; };

  // Estadísticas = base de la clase + mejora por nivel + modificadores del equipo.
  P.stats = function (r) {
    var d = TT.Defs[r.cls], g = TT.Growth[r.cls], n = r.level - 1, s = {};
    KEYS.forEach(function (k) { s[k] = d[k] + (g[k] || 0) * n; });
    ['weapon', 'armor'].forEach(function (slot) {
      var it = r.equip[slot] && TT.Item(r.equip[slot]);
      if (it) KEYS.forEach(function (k) { s[k] += (it.mod && it.mod[k]) || 0; });
    });
    var pm = TT.Perks ? TT.Perks.mods(r) : {}, rm = TT.Relics ? TT.Relics.mods() : {}; KEYS.forEach(function (k) { s[k] += (pm[k] || 0) + (rm[k] || 0); });
    return s;
  };
})();
// FIN DE ARCHIVO
