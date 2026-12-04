global.window = global; global.TT = {}; try { global.localStorage = { getItem() { return null; }, setItem() {} }; } catch (e) {}
['palette','mapdata','balance','skills','units','party','perks','relics','save','encounters','combat','actions','items','run','runmap','runnodes'].forEach(f => require(__dirname + '/../js/' + f + '.js'));
var a = require('assert'), R = TT.Run;
R.start('archer'); var run = R.cur(); a.deepEqual(run.relics, []);
var o = TT.Relics.offer(run); a.equal(o.length, 3); a.deepEqual(TT.Relics.offer(run), o);
var df0 = TT.Party.stats(TT.Party.get('warrior')).df, p0 = R.price(100);
TT.Relics.take(run, 'escudo'); TT.Relics.take(run, 'balanza'); a.equal(run.relicOffer, null);
a.equal(TT.Party.stats(TT.Party.get('warrior')).df - df0, 2); a.equal(R.price(100), 80); a.equal(p0, 100);
a.equal(TT.Relics.take(run, 'escudo'), false); a.ok(!TT.Relics.offer(run).some(x => run.relics.indexOf(x) >= 0));
TT.Relics.take(run, 'bolsa'); a.equal(TT.Relics.sum('gold'), 0.25);
console.log('RELICS OK');
