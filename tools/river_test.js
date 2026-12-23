global.window = global; var st = {}; global.localStorage = { getItem: k => k in st ? st[k] : null, setItem: (k, v) => st[k] = String(v), removeItem: k => delete st[k] };
global.document = { getElementById: () => ({ hidden: false }) }; global.TT = {};
['palette', 'mapdata', 'balance', 'skills', 'party', 'perks', 'relics', 'save', 'encounters', 'units', 'combat', 'actions', 'ai', 'turns', 'items', 'run', 'runmap', 'runnodes', 'mapdata_desert', 'mapdata_more', 'mech', 'runspawn'].forEach(f => require(__dirname + '/../js/' + f + '.js'));
// Prueba del río: objetivo cruzar (piso 5) / aguantar (piso 6); lógica de fin de batalla y terminación.
var U = TT.Units, T = TT.Turns, R = TT.Run, P = TT.Party, fails = 0;
function ok(c, m) { if (!c) { fails++; console.log('FALLO: ' + m); } }
function mk(floor) { TT.Save.fresh(); P.load(); var r = R.start('archer'); r.party = ['warrior', 'archer', 'mage', 'cleric']; r.map = TT.RunMap.gen(5); r.level = 'forest'; r.hp = {};
  r.party.forEach(function (id) { P.get(id).level = 3; }); var enc = R.makeEnc({ id: 'x' + floor, floor: floor, type: 'battle', next: [] }); enc.fromRun = true; return enc; }
var a = mk(5), b = mk(6), e5 = R.makeEnc({ id: 'e', floor: 5, type: 'elite', next: [] });
ok(a.map === 'river' && a.objective && a.objective.type === 'cross', 'piso 5 = cruzar');
ok(b.map === 'river' && b.objective && b.objective.type === 'hold', 'piso 6 = aguantar');
ok(!e5.objective && !mk(4).objective, 'élite/otros pisos sin objetivo');
ok(b.heroes.every(function (h) { return h.y <= 3; }) && b.enemies.every(function (x) { return x.y >= 7; }), 'B: héroes al norte, enemigos al sur');
ok(a.heroes.every(function (h) { return h.y >= 7; }), 'A: héroes al sur');
// A: cruzar = todos los vivos con y<=3
U.init(a); T.init(); ok(!T.checkOver(), 'A no termina al inicio');
U.list.filter(function (u) { return u.side === 'hero'; }).forEach(function (u) { u.y = 3; }); ok(T.checkOver() && T.winner === 'hero', 'A: victoria al cruzar todos');
U.init(a); T.init(); T.round = 6; ok(T.checkOver() && T.winner === 'enemy', 'A: derrota pasada la ronda 5');
U.init(a); T.init(); T.round = 5; ok(!T.checkOver(), 'A: aún se puede en la ronda 5');
// B: aguantar
U.init(b); T.init(); ok(!T.checkOver(), 'B no termina al inicio');
T.round = 6; ok(T.checkOver() && T.winner === 'hero', 'B: victoria al acabar la ronda 5');
U.init(b); T.init(); U.list.filter(function (u) { return u.side === 'enemy'; })[0].y = 3; ok(T.checkOver() && T.winner === 'enemy', 'B: derrota si un enemigo cruza');
// Partidas completas con IA en ambos bandos: deben terminar siempre
[a, b].forEach(function (enc, k) { var res = { hero: 0, enemy: 0 }, maxR = 0;
  for (var i = 0; i < 30; i++) { U.init(enc); T.init(); var g = 0;
    while (T.phase !== 'over' && g++ < 3000) { var u = T.cur, pl = TT.AI.plan(u); if (pl.summon || pl.blink) TT.Mech.apply(u, pl); else if (pl.path) U.move(u, pl.path); if (pl.skill) { TT.Actions.resolve(u, pl.skill, pl.aim, pl.spend); T.attackDone(); } if (T.phase === 'over') break; if (T.phase === 'act') T.wait(); T.endTurn(); }
    ok(T.phase === 'over', 'termina (' + k + ')'); res[T.winner]++; maxR = Math.max(maxR, T.round); }
  console.log((k ? 'B aguantar' : 'A cruzar') + ': ' + JSON.stringify(res) + ' ronda máx ' + maxR); });
console.log(fails ? fails + ' fallos' : 'river_test OK');
// FIN DE ARCHIVO
