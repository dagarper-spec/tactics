// Simulador de equilibrio (sin vista): juega batallas y runs completas con la IA en ambos bandos. Uso: node tools/sim.js [tabla|run] ...
global.window = global; var st = {}; global.localStorage = { getItem: k => k in st ? st[k] : null, setItem: (k, v) => st[k] = String(v), removeItem: k => delete st[k] };
global.document = { getElementById: () => ({ hidden: false }) }; global.TT = {};
['palette', 'mapdata', 'balance', 'skills', 'party', 'perks', 'relics', 'save', 'encounters', 'units', 'combat', 'actions', 'ai', 'turns', 'items', 'run', 'runmap', 'runnodes', 'mapdata_desert', 'mapdata_more', 'mech', 'runspawn'].forEach(f => require(__dirname + '/../js/' + f + '.js'));
TT.Scenes = { go() {} }; var U = TT.Units, T = TT.Turns, A = TT.Actions, R = TT.Run, P = TT.Party;
var CLS = ['warrior', 'archer', 'mage', 'cleric'];
if (process.env.LVOFF) { var lo = process.env.LVOFF.split(',').map(Number); TT.Bal.lvOff = { forest: 0, road2: lo[0], grave: lo[1] }; }
if (process.env.PERLV) TT.Bal.perLv = +process.env.PERLV;   // prueba: fuerza extra por nivel del grupo
var NOV = +process.env.NOVICE || 0;                                 // jugador torpe: con esa probabilidad el héroe hace una jugada al azar (casilla y habilidad aleatorias)
function randomPlan(u) {
  var kit = A.kit(u).filter(s => (s.kind === 'dmg' || s.kind === 'mix') && A.available(u, s)), reach = U.reach(u), tries = 0;
  while (tries++ < 12) {
    var r = reach[Math.floor(Math.random() * reach.length)], sk = kit[Math.floor(Math.random() * kit.length)], ox = u.x, oy = u.y; if (!sk) break;
    u.x = r.x; u.y = r.y; var aims = A.needsAim(sk) ? A.aims(u, sk) : [null], aim = aims[Math.floor(Math.random() * aims.length)];
    var ok = aim !== undefined && A.preview(u, sk, aim, 0).some(e => e.kind === 'dmg'); u.x = ox; u.y = oy;
    if (ok) return { path: r.c > 0 ? U.path(reach, r.x, r.y) : null, skill: sk, aim: aim, spend: 0, face: u.face };
  }
  return TT.AI.plan(u);
}
function heroPlan(u) {
  if (NOV && Math.random() < NOV) return randomPlan(u);                                           // como la IA enemiga, pero los clérigos curan si alguien está por debajo del 55 %
  var heal = A.kit(u).filter(s => s.kind === 'heal' && A.available(u, s))[0];
  if (heal) {
    var allies = U.list.filter(t => t.hp > 0 && t.side === u.side && t.hp / t.maxHp < 0.55);
    if (allies.length) {
      var best = null, ox = u.x, oy = u.y;
      U.reach(u).forEach(r => { u.x = r.x; u.y = r.y; A.aims(u, heal).forEach(aim => { var amt = A.preview(u, heal, aim, 0).filter(e => e.kind === 'heal').reduce((s, e) => s + Math.min(e.amt, e.u.maxHp - e.u.hp), 0); if (amt > 15 && (!best || amt > best.amt)) best = { amt: amt, tile: r, aim: aim }; }); });
      u.x = ox; u.y = oy;
      if (best) return { path: best.tile.c > 0 ? U.path(U.reach(u), best.tile.x, best.tile.y) : null, skill: heal, aim: best.aim, spend: 0, face: u.face };
    }
  }
  return TT.AI.plan(u);
}
function exec(u, plan) {
  if (plan.summon || plan.blink) TT.Mech.apply(u, plan); else if (plan.path) U.move(u, plan.path);
  if (plan.skill) { A.resolve(u, plan.skill, plan.aim, plan.spend); T.attackDone(); }
  if (T.phase === 'over') return; if (T.phase === 'act') T.wait(); T.endTurn();
}
function fight(enc) {                                              // devuelve { win, rounds, hp: {id: fracción} }
  U.init(enc); T.init(); var g = 0;
  while (T.phase !== 'over' && T.round <= 40 && g++ < 2000) { var u = T.cur; exec(u, u.side === 'hero' ? heroPlan(u) : TT.AI.plan(u)); }
  var hp = {}; U.list.forEach(u => { if (u.side === 'hero') hp[u.id] = u.hp > 0 ? u.hp / u.maxHp : 0; });
  return { win: T.winner === 'hero', rounds: T.round, hp: hp };
}
function setup(ids, lv, skillsPerLv) {                              // run nueva con ese grupo y nivel (con habilidades según puntos)
  TT.Save.fresh(); P.load(); var r = R.start(ids[1] || 'archer'); r.party = ids.slice(); r.map = TT.RunMap.gen((Math.random() * 1e9) | 0); r.level = process.env.LEVEL || 'forest'; if (process.env.MALAKOR) r.flags.malakor = 'fighting'; r.hp = {};
  ids.forEach(id => { var h = P.get(id); h.level = lv; h.xp = 0; h.skills = TT.Kit[id].slice(1, 1 + Math.min(3, Math.max(0, lv - 1))); });
  return r;
}
var NODES = { 'b2': { floor: 2, type: 'battle' }, 'b4': { floor: 4, type: 'battle' }, 'b5': { floor: 5, type: 'battle' }, 'e5': { floor: 5, type: 'elite' }, 'e6': { floor: 6, type: 'elite' }, 'b7': { floor: 7, type: 'battle' }, 'boss': { floor: 8, type: 'boss' } };
function tabla(reps, hp0) {
  var combos = { '2 héroes': ['warrior', 'archer'], '3 héroes': ['warrior', 'archer', 'mage'], '3 (con clér.)': ['warrior', 'archer', 'cleric'], '4 héroes': CLS };
  console.log('Victoria % / vida perdida % del grupo (vida inicial ' + Math.round(hp0 * 100) + ' %, ' + reps + ' combates)\n');
  Object.keys(combos).forEach(name => {
    console.log(name); console.log('  nivel  ' + Object.keys(NODES).map(k => k.padStart(8)).join(''));
    [1, 2, 3, 4, 5, 6, 7, 8].forEach(lv => {
      var row = Object.keys(NODES).map(k => { var w = 0, loss = 0; for (var i = 0; i < reps; i++) { var r = setup(combos[name], lv); combos[name].forEach(id => r.hp[id] = hp0); var n = Object.assign({ id: k, next: [] }, NODES[k]); r.pending = null; var f = fight(R.makeEnc(n)); if (f.win) w++; var fr = combos[name].map(id => (f.hp[id] || 0) / hp0); loss += 1 - Math.min(1, fr.reduce((a, b) => a + b, 0) / fr.length); } return (Math.round(100 * w / reps) + '/' + Math.round(100 * loss / reps)).padStart(8); });
      console.log('  ' + String(lv).padStart(4) + '   ' + row.join(''));
    });
  });
}
// Run completa: política = ir siempre al camino más fácil (batalla > élite), subir de nivel en hogueras/inicio y aprender habilidades; sin equipo ni consumibles.
function pick(run, avail) { var o = { battle: 0, shop: 1, camp: -1, inn: 1, elite: 2, boss: 0 }; return avail.slice().sort((a, b) => o[a.type] - o[b.type])[0]; }
function levelAll(ids) { ids.forEach(id => { while (P.canLevel(id)) { P.levelUp(id); } var h = P.get(id); while (h.sp > 0 && P.locked(id).length) P.unlock(id, P.locked(id)[0]); }); }
function runComplete(ids, opt) {
  TT.Save.fresh(); P.load(); var r = R.start(ids[1] || 'archer'); r.party = ids.slice(); r.map = TT.RunMap.gen((Math.random() * 1e9) | 0); r.level = 'forest'; r.hp = {};
  if (opt.lv) ids.forEach(id => P.get(id).level = opt.lv); levelAll(ids); var log = [];
  for (var f = 1; f <= 8; f++) {
    var av = TT.RunMap.avail(r); var n = pick(r, av); TT.RunMap.choose(r, n.id);
    if (n.type === 'camp') { ids.forEach(id => r.hp[id] = 1); levelAll(ids); log.push(f + ':camp'); continue; }
    if (n.type === 'shop' || n.type === 'inn') { log.push(f + ':' + n.type); continue; }
    r.pending = n.id; var enc = R.makeEnc(n); var res = fight(enc);
    ids.forEach(id => { var fr = res.hp[id]; r.hp[id] = res.win ? Math.min(1, Math.max(0.4, fr + 0.4)) : fr; });
    log.push(f + ':' + n.type[0] + (res.win ? '+' : '-') + ids.map(id => P.get(id).level).join(''));
    if (!res.win) return { win: false, floor: f, log: log, lv: ids.map(id => P.get(id).level) };
    var xp = R.xpFor(n); ids.forEach(id => P.addXp(id, xp));
    if (opt.levelEach) levelAll(ids);
  }
  return { win: true, floor: 8, log: log, lv: ids.map(id => P.get(id).level) };
}
// Campaña: varias runs seguidas con el progreso permanente (nivel y habilidades se conservan). Política: subir de nivel al salir del pueblo y en las hogueras.
function campaign(ids, runs) {
  TT.Save.fresh(); P.load(); var out = [];
  for (var k = 0; k < runs; k++) {
    var r = R.start(ids[1]); r.party = ids.slice(); r.map = TT.RunMap.gen((Math.random() * 1e9) | 0); r.level = 'forest'; r.hp = {}; levelAll(ids); var lvStart = P.get(ids[0]).level, res = null;
    for (var f = 1; f <= 8 && !res; f++) {
      var n = pick(r, TT.RunMap.avail(r)); TT.RunMap.choose(r, n.id);
      if (n.type === 'camp') { ids.forEach(id => r.hp[id] = 1); levelAll(ids); continue; } if (n.type !== 'battle' && n.type !== 'elite' && n.type !== 'boss') continue;
      var rr = fight(R.makeEnc(n)); ids.forEach(id => { var fr = rr.hp[id]; r.hp[id] = rr.win ? Math.min(1, Math.max(0.4, fr + 0.4)) : fr; });
      if (!rr.win) { res = 'muere en piso ' + f; break; } ids.forEach(id => P.addXp(id, R.xpFor(n)));
      if (f === 8) res = 'GANA';
    }
    out.push({ lvStart: lvStart, lvEnd: P.get(ids[0]).level + (P.canLevel(ids[0]) ? 1 : 0), res: res });
    if (res === 'GANA') R.end(true); else R.end(false); levelAll(ids);
  }
  return out;
}
// Viaje completo: camino → bosque → cementerio en la misma run, con progreso permanente entre runs.
function journey(ids, runs) {
  TT.Save.fresh(); P.load(); var out = [];
  for (var k = 0; k < runs; k++) {
    var r = R.start(ids[1]); r.party = ids.slice(); r.level = 'forest'; r.hp = {}; levelAll(ids); var res = null, lvStart = P.get(ids[0]).level, lvAt = [];
    for (var L = 0; L < 3 && !res; L++) {
      r.map = TT.RunMap.gen((Math.random() * 1e9) | 0, r.level); r.floor = 0; r.node = null; r.hp = {}; lvAt.push(P.get(ids[0]).level);
      for (var f = 1; f <= 8 && !res; f++) {
        var n = pick(r, TT.RunMap.avail(r)); TT.RunMap.choose(r, n.id);
        if (n.type === 'camp') { ids.forEach(id => r.hp[id] = 1); levelAll(ids); continue; } if (n.type !== 'battle' && n.type !== 'elite' && n.type !== 'boss') continue;
        var rr = fight(R.makeEnc(n)); ids.forEach(id => { var fr = rr.hp[id]; r.hp[id] = rr.win ? Math.min(1, Math.max(0.4, fr + 0.4)) : fr; });
        if (!rr.win) { res = 'muere ' + (L + 1) + '-' + f; break; } ids.forEach(id => P.addXp(id, R.xpFor(n)));
        if (f === 8) { if (!R.nextLevel(r)) res = 'GANA'; }
      }
    }
    out.push({ lvStart: lvStart, lvAt: lvAt, res: res, lvEnd: P.get(ids[0]).level });
    R.end(res === 'GANA'); levelAll(ids);
  }
  return out;
}
// Viaje de 5 niveles con las reglas actuales: los caídos siguen caídos hasta la hoguera; si todos caen se repite el nivel desde el piso 0 (cuenta de muertes). Env DIFF=easy|normal|hard, SKIP (turnos torpes: NOVICE).
function journey2(ids, runs) {
  TT.Save.fresh(); P.load(); var out = []; var DF = process.env.DIFF || 'normal';
  for (var k = 0; k < runs; k++) {
    var r = R.start(ids[1]); r.party = ids.slice(); r.level = 'forest'; r.hp = {}; R.setDiff(DF); levelAll(ids); var deaths = [0, 0, 0, 0, 0], done = 0, giveUp = false, lvAt = [];
    for (var L = 0; L < 5 && !giveUp; L++) {
      r.map = TT.RunMap.gen((Math.random() * 1e9) | 0, r.level); r.floor = 0; r.node = null; r.hp = {}; lvAt.push(P.get(ids[0]).level);
      for (var f = 1; f <= (L === 4 ? 7 : 8) && !giveUp; f++) {
        var n = pick(r, TT.RunMap.avail(r)); TT.RunMap.choose(r, n.id);
        if (n.type === 'camp') { ids.forEach(id => r.hp[id] = 1); levelAll(ids); continue; } if (n.type !== 'battle' && n.type !== 'elite' && n.type !== 'boss') continue;
        var rr = fight(R.makeEnc(n));
        if (!rr.win) { deaths[L]++; if (deaths[L] >= 8) { giveUp = true; break; } r.floor = 0; r.node = null; r.hp = {}; f = 0; continue; }
        ids.forEach(id => { var fr = rr.hp[id]; r.hp[id] = fr <= 0 ? 0 : Math.min(1, Math.max(0.4, fr + 0.4)); });
        var xp = Math.round(R.xpFor(n) * TT.Bal.diffRew[DF]); ids.forEach(id => P.addXp(id, xp));
        if (f === (L === 4 ? 7 : 8)) { done++; if (L < 4) { R.nextLevel(r); levelAll(ids); } }
      }
    }
    out.push({ deaths: deaths, done: done, lvAt: lvAt, lvEnd: P.get(ids[0]).level }); R.end(done === 5); levelAll(ids);
  }
  return out;
}
var cmd = process.argv[2] || 'tabla';
if (cmd === 'jour2') { var N2 = +process.argv[3] || 20, R2 = +process.argv[4] || 3, sz2 = { 2: ['warrior', 'archer'], 3: ['warrior', 'archer', 'cleric'], 4: CLS }; Object.keys(sz2).forEach(k => { var acc = []; for (var i = 0; i < N2; i++) acc.push(journey2(sz2[k], R2)); console.log(k + ' héroes · dificultad ' + (process.env.DIFF || 'normal')); for (var j = 0; j < R2; j++) { var av = [0, 1, 2, 3, 4].map(L => (acc.reduce((t, a) => t + a[j].deaths[L], 0) / N2).toFixed(1)), w = acc.filter(a => a[j].done === 5).length; console.log('  run ' + (j + 1) + ': completa ' + Math.round(100 * w / N2) + ' % · muertes medias por nivel ' + av.join(' / ') + ' · nivel al empezar ' + (acc.reduce((t, a) => t + a[j].lvAt[0], 0) / N2).toFixed(1)); } }); return; }
if (cmd === 'jour') { var Nj = +process.argv[3] || 30, RJ = +process.argv[4] || 6, szj = { 2: ['warrior', 'archer'], 3: ['warrior', 'archer', 'cleric'] }; Object.keys(szj).forEach(k => { var acc = []; for (var i = 0; i < Nj; i++) acc.push(journey(szj[k], RJ)); console.log(k + ' héroes'); for (var j = 0; j < RJ; j++) { var w = acc.filter(a => a[j].res === 'GANA').length, d = {}; acc.forEach(a => { if (a[j].res !== 'GANA') d[a[j].res.slice(6)] = (d[a[j].res.slice(6)] || 0) + 1; }); var avg = x => (acc.reduce((s, a) => s + (x(a[j]) || 0), 0) / Nj).toFixed(1); console.log('  run ' + (j + 1) + ': nivel ' + avg(a => a.lvStart) + ' · gana ' + Math.round(100 * w / Nj) + ' % · muertes (nivel-piso) ' + JSON.stringify(d)); } }); return; }
if (cmd === 'camp') { var Nn = +process.argv[3] || 30, RN = +process.argv[4] || 6, szs = { 2: ['warrior', 'archer'], 3: ['warrior', 'archer', 'cleric'], 4: CLS }; Object.keys(szs).forEach(k => { var acc = []; for (var i = 0; i < Nn; i++) acc.push(campaign(szs[k], RN)); console.log(k + ' héroes'); for (var j = 0; j < RN; j++) { var w = acc.filter(a => a[j].res === 'GANA').length, deaths = {}; acc.forEach(a => { if (a[j].res !== 'GANA') deaths[a[j].res.slice(-1)] = (deaths[a[j].res.slice(-1)] || 0) + 1; }); console.log('  run ' + (j + 1) + ': nivel inicio ' + (acc.reduce((s, a) => s + a[j].lvStart, 0) / Nn).toFixed(1) + ' → fin ' + (acc.reduce((s, a) => s + a[j].lvEnd, 0) / Nn).toFixed(1) + ' · gana ' + Math.round(100 * w / Nn) + ' % · muertes por piso ' + JSON.stringify(deaths)); } }); return; } if (require.main !== module) { module.exports = { fight: fight, setup: setup, NODES: NODES }; return; }
if (cmd === 'tabla') tabla(+process.argv[3] || 40, +process.argv[4] || 0.8);
if (cmd === 'run') {
  var N = +process.argv[3] || 60, sizes = { 2: ['warrior', 'archer'], 3: ['warrior', 'archer', 'cleric'], 4: CLS };
  Object.keys(sizes).forEach(k => { var w = 0, fl = {}, lvs = []; for (var i = 0; i < N; i++) { var o = runComplete(sizes[k], { levelEach: process.argv[4] === 'each' }); if (o.win) w++; else fl[o.floor] = (fl[o.floor] || 0) + 1; lvs.push(Math.max.apply(null, o.lv)); } console.log(k + ' héroes: ' + Math.round(100 * w / N) + ' % llegan a ganar; derrotas por piso ' + JSON.stringify(fl) + '; nivel máx. final medio ' + (lvs.reduce((a, b) => a + b, 0) / N).toFixed(1)); });
}
