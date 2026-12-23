// Lógica de unidades (sin THREE ni DOM): datos base, posiciones, movimiento y deshacer.
window.TT = window.TT || {};
(function () {
  var M = TT.Map;
  TT.DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]];           // 0 N, 1 E, 2 S, 3 O
  TT.DIR_NAMES = ['norte', 'este', 'sur', 'oeste'];
  TT.faceOf = function (dx, dy) {
    return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0);
  };

  // Estadísticas base aprobadas. Más adelante irán a js/balance.js.
  TT.Defs = {
    warrior:  { name: 'Guerrero',   side: 'hero',  hp: 120, at: 18, mg: 6,  df: 16, rs: 8,  vl: 8,  mv: 4 },
    archer:   { name: 'Arquero',    side: 'hero',  hp: 80,  at: 20, mg: 6,  df: 8,  rs: 8,  vl: 12, mv: 4 },
    mage:     { name: 'Mago',       side: 'hero',  hp: 70,  at: 6,  mg: 22, df: 6,  rs: 14, vl: 9,  mv: 3 },
    cleric:   { name: 'Clérigo',    side: 'hero',  hp: 85,  at: 8,  mg: 18, df: 9,  rs: 16, vl: 10, mv: 4 },
    soldier:  { weak: ['pierce', 'fire', 'ice'], name: 'Soldado',    side: 'enemy', hp: 100, at: 17, mg: 4,  df: 14, rs: 6,  vl: 7,  mv: 4 },
    crossbow: { weak: ['slash', 'light'], name: 'Ballestero', side: 'enemy', hp: 70,  at: 18, mg: 4,  df: 8,  rs: 8,  vl: 11, mv: 3 },
    sorcerer: { weak: ['blunt', 'pierce'], name: 'Hechicero',  side: 'enemy', hp: 65,  at: 5,  mg: 20, df: 6,  rs: 14, vl: 9,  mv: 3 },
    captain:  { weak: ['ice', 'light', 'blunt'], name: 'Capitán',    side: 'enemy', hp: 140, at: 20, mg: 6,  df: 18, rs: 10, vl: 6,  mv: 3 },
    // Ejército orco (más bruto y menos protegido que el humano)
    orcsoldier: { trait: 'charge', weak: ['pierce', 'ice'], name: 'Orco', side: 'enemy', hp: 115, at: 19, mg: 3, df: 12, rs: 5, vl: 7, mv: 4 },
    orcarcher:  { weak: ['slash', 'light'], name: 'Arquero orco', side: 'enemy', hp: 75, at: 19, mg: 3, df: 7, rs: 7, vl: 11, mv: 3 },
    orcshaman:  { weak: ['blunt', 'ice'], name: 'Chamán orco', side: 'enemy', hp: 70, at: 5, mg: 21, df: 6, rs: 13, vl: 9, mv: 3 },
    orccaptain: { weak: ['ice', 'light', 'pierce'], name: 'Señor de la guerra', side: 'enemy', hp: 155, at: 22, mg: 4, df: 16, rs: 8, vl: 6, mv: 3 },
    skelboss:   { trait: 'boneking', weak: ['blunt', 'light', 'fire'], name: 'Valdrek', side: 'enemy', hp: 125, at: 19, mg: 8, df: 18, rs: 14, vl: 6, mv: 3 },
    orcboss:    { trait: 'warlord', weak: ['ice', 'light', 'pierce'], name: 'Gorthak', side: 'enemy', hp: 250, at: 24, mg: 6, df: 20, rs: 12, vl: 6, mv: 3 },
    // Ejército de esqueletos (frágiles ante lo contundente y la luz, resistentes a lo punzante)
    skelsoldier: { weak: ['blunt', 'light', 'fire'], name: 'Esqueleto', side: 'enemy', hp: 85, at: 17, mg: 3, df: 10, rs: 8, vl: 8, mv: 4 },
    skelarcher:  { weak: ['blunt', 'light', 'fire'], name: 'Arquero esqueleto', side: 'enemy', hp: 60, at: 18, mg: 3, df: 6, rs: 8, vl: 11, mv: 3 },
    skelmage:    { trait: 'summon', weak: ['blunt', 'light', 'fire'], name: 'Nigromante', side: 'enemy', hp: 60, at: 5, mg: 20, df: 5, rs: 14, vl: 9, mv: 3 },
    // Ejército espectral (flotan; débiles a la luz y al fuego, resistentes a lo físico)
    ghostsoldier:  { trait: 'blink', weak: ['light', 'fire'], name: 'Espectro', side: 'enemy', hp: 70, at: 16, mg: 4, df: 6, rs: 14, vl: 9, mv: 4 },
    ghostarcher:   { weak: ['light', 'fire'], name: 'Arquero espectral', side: 'enemy', hp: 55, at: 17, mg: 4, df: 4, rs: 12, vl: 11, mv: 3 },
    ghostmage:     { weak: ['light', 'fire'], name: 'Alma en pena', side: 'enemy', hp: 55, at: 5, mg: 22, df: 4, rs: 16, vl: 9, mv: 3 },
    golemsoldier:  { trait: 'rearm', weak: ['blunt', 'ice'], name: 'Gólem de arena', side: 'enemy', hp: 92, at: 20, mg: 3, df: 15, rs: 6, vl: 7, mv: 3 },
    golemarcher:   { weak: ['blunt', 'ice'], name: 'Gólem arquero', side: 'enemy', hp: 85, at: 21, mg: 3, df: 9, rs: 7, vl: 9, mv: 3 },
    golemmage:     { weak: ['blunt', 'pierce'], name: 'Gólem invocador', side: 'enemy', hp: 80, at: 5, mg: 23, df: 8, rs: 13, vl: 8, mv: 3 },
    banditboss:    { trait: 'raider', weak: ['pierce', 'ice'], name: 'Brogan, rey de los bandidos', side: 'enemy', hp: 120, at: 18, mg: 4, df: 12, rs: 8, vl: 7, mv: 3 },
    malakor:       { trait: 'chrono', weak: ['light', 'blunt'], name: 'Malakor, Cronomante de Ceniza', side: 'enemy', hp: 190, at: 8, mg: 26, df: 12, rs: 22, vl: 7, mv: 3 },
    golemboss:     { trait: 'titan', weak: ['blunt', 'ice'], name: 'Zahar, Coloso eterno', side: 'enemy', hp: 135, at: 21, mg: 6, df: 16, rs: 10, vl: 6, mv: 3 },
    golemcaptain:  { weak: ['blunt', 'ice'], name: 'Coloso de dunas', side: 'enemy', hp: 175, at: 24, mg: 5, df: 20, rs: 9, vl: 6, mv: 3 },
    ghostboss:     { trait: 'wraithlord', weak: ['light', 'fire'], name: 'Señor de los espectros', side: 'enemy', hp: 130, at: 16, mg: 24, df: 8, rs: 20, vl: 7, mv: 3 },
    ghostcaptain:  { weak: ['light', 'fire'], name: 'Caballero fantasma', side: 'enemy', hp: 110, at: 20, mg: 5, df: 9, rs: 15, vl: 7, mv: 3 },
    skelcaptain: { weak: ['blunt', 'light', 'fire'], name: 'Capitán esqueleto', side: 'enemy', hp: 130, at: 21, mg: 5, df: 14, rs: 12, vl: 6, mv: 3 }
  };

  var U = TT.Units = { list: [] };

  var KEYS = ['at', 'mg', 'df', 'rs', 'vl', 'mv'];
  function make(id, type, name, side, s, weak, x, y, face, lv) {
    return {
      id: id, type: type, name: name, side: side, lv: lv, hp: s.hp, maxHp: s.hp,
      st: { at: s.at, mg: s.mg, df: s.df, rs: s.rs, vl: s.vl, mv: s.mv },
      x: x, y: y, face: face, moved: false, undo: null,
      weak: weak.slice(), shield: weak.length, shieldMax: weak.length,
      known: {}, broken: false, boost: 0, cd: {}, taunt: 0, slow: 0
    };
  }

  // Crea las unidades de una batalla: héroes desde el grupo guardado, enemigos desde TT.Defs.
  U.init = function (enc) {
    enc = enc || TT.Encounters.get(); TT.Encounters.cur = enc; U.list = []; TT.Map.use(enc.map);
    enc.heroes.forEach(function (h) {
      var r = TT.Party.get(h.id);
      if (h.lv) r = { id: r.id, cls: r.cls, name: r.name, level: h.lv, equip: { weapon: null, armor: null }, skills: [], perks: [] };      // módulo de pruebas: nivel fijado, sin equipo
      var u = make(r.id, r.cls, r.name, 'hero', TT.Party.stats(r), [], h.x, h.y, enc.objective && enc.objective.type === 'hold' ? 2 : 0, r.level);
      if (enc.run) { var fr = TT.Run.hpFrac(r.id); u.hp = fr <= 0 ? 0 : Math.max(1, Math.round(u.maxHp * fr)); }   // 0 = caído en una batalla anterior: no combate hasta la hoguera       // en la run la vida pasa de una batalla a otra
      U.list.push(u);
    });
    enc.enemies.forEach(function (e) {
      var d = TT.Defs[e.type], m = e.mod || {}, s = { hp: Math.round(d.hp * (m.hp || 1)) };
      KEYS.forEach(function (k) { s[k] = Math.round(d[k] * (m[k] || 1)); });
      var eu = make(e.id || e.type, e.type, d.name, 'enemy', s, d.weak || [], e.x, e.y, enc.objective && enc.objective.type === 'hold' ? 0 : 2, e.lv || 1); eu.trait = d.trait || ''; U.list.push(eu);
    });
  };
  // Invoca una unidad enemiga (Nigromante): mismas proporciones de fuerza que quien la alza. Devuelve la unidad nueva.
  U.spawn = function (type, x, y, from) {
    var d = TT.Defs[type], k = from.maxHp / TT.Defs[from.type].hp, s = { hp: Math.max(1, Math.round(d.hp * k)) }, n = 1; KEYS.forEach(function (q) { s[q] = Math.round(d[q] * (from.st[q] / TT.Defs[from.type][q] || 1)); });
    U.list.forEach(function (o) { if (o.type === type) n++; });
    var u = make(type + '_c' + n + '_' + U.list.length, type, d.name, 'enemy', s, d.weak || [], x, y, from.face, from.lv); u.trait = d.trait || ''; U.list.push(u); return u;
  };
  // Teletransporte (Espectro): sin recorrido; no se puede deshacer.
  U.teleport = function (u, x, y, face) { u.undo = null; u.x = x; u.y = y; u.face = face; u.moved = true; };

  U.at = function (x, y) {
    for (var i = 0; i < U.list.length; i++) {
      var u = U.list[i];
      if (u.hp > 0 && u.x === x && u.y === y) return u;
    }
    return null;
  };

  // Casillas donde puede terminar: pasa por aliados, no por enemigos, y no acaba sobre nadie.
  U.reach = function (u, mv) {
    var raw = M.reach(u.x, u.y, mv === undefined ? u.st.mv : mv, function (x, y) {
      var o = U.at(x, y);
      return o && o.side !== u.side;
    });
    return raw.filter(function (c) { var o = U.at(c.x, c.y); return !o || o === u; });
  };

  // Camino (sin la casilla inicial) hasta x,y dentro de una lista de U.reach; null si no se puede.
  U.path = function (reach, x, y) {
    var t = null;
    for (var i = 0; i < reach.length; i++) if (reach[i].x === x && reach[i].y === y) t = reach[i];
    if (!t || t.c === 0) return null;
    var p = [];
    while (t && t.p) { p.unshift({ x: t.x, y: t.y }); t = t.p; }
    return p;
  };

  U.move = function (u, path) {
    var last = path[path.length - 1];
    var prev = path.length > 1 ? path[path.length - 2] : { x: u.x, y: u.y };
    u.undo = { x: u.x, y: u.y, face: u.face };
    u.face = TT.faceOf(last.x - prev.x, last.y - prev.y);
    u.x = last.x; u.y = last.y; u.moved = true; u.charged = u.trait === 'charge' && path.length >= 3;   // Orco: carga si corre 3+ casillas
  };

  U.undoMove = function (u) {
    if (!u.moved || !u.undo) return false;
    u.x = u.undo.x; u.y = u.undo.y; u.face = u.undo.face;
    u.moved = false; u.undo = null;
    return true;
  };

  U.resetRound = function () {
    U.list.forEach(function (u) { u.moved = false; u.undo = null; });
  };
})();
// FIN DE ARCHIVO
