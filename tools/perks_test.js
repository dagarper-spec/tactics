global.window = global; global.TT = {}; try { global.localStorage = { getItem() { return null; }, setItem() {} }; } catch (e) {}
['palette','mapdata','balance','skills','units','party','perks','relics','relics','save','run'].forEach(f => require(__dirname + '/../js/' + f + '.js'));
var a = require('assert'), P = TT.Party, K = TT.Perks;
P.roster = P.defaults(); var r = P.get('warrior'), base = P.stats(r).df;
assert = a; P.addXp('warrior', 80); P.levelUp('warrior'); P.levelUp('warrior'); a.ok(r.pk >= 1);
var o = K.offer(r); a.equal(o.length, 3); a.equal(new Set(o).size, 3); a.deepEqual(K.offer(r), o);
a.equal(K.pick('warrior', 'nope'), false);
var hp0 = P.stats(r); a.ok(K.pick('warrior', o[0])); a.equal(r.offer, null);
var m = K.mods(r), s = P.stats(r); Object.keys(m).forEach(k => a.equal(s[k] - hp0[k], m[k]));
a.ok(r.perks.length === 1 && !K.offer(r).some(x => r.perks.indexOf(x) >= 0));
console.log('PERKS OK');
