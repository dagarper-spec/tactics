// Escenas de historia del nivel 1: John se une al empezar (escena solo la primera vez), escena antes del jefe y tras el jefe (una vez cada una).
global.window=global;var st={};global.localStorage={getItem:k=>st[k]||null,setItem:(k,v)=>st[k]=v,removeItem:k=>delete st[k]};global.document={getElementById:()=>({})};global.THREE={};
const a=require('assert');
['palette','mapdata','mapdata_desert','mapdata_more','balance','skills','units','party','perks','relics','save','encounters','combat','mech','actions','turns','ai','items','run','runmap','runnodes','runspawn','story_levels','story_camp','story'].forEach(f=>require('../js/'+f+'.js'));
TT.Save.fresh();TT.Party.load();var played=[];TT.VN={play:(id,l,done)=>{played.push(id+':'+l.length);done&&done();}};
TT.Run.start('mage');var r=TT.Run.cur();a.deepEqual(r.party,['warrior','mage']);
var d=0;TT.Story.runStart(()=>d++);a.equal(d,1);a.deepEqual(r.party,['warrior','mage','archer']);a.deepEqual(played,['forest1:14']);
TT.Story.runStart(()=>d++);a.equal(played.length,1,'no se repite');a.equal(r.party.length,3);
// segunda partida: John se une sin escena
TT.Run.start('cleric');r=TT.Run.cur();TT.Story.runStart(()=>d++);a.deepEqual(r.party,['warrior','cleric','archer']);a.equal(played.length,1);
// no en otros niveles ni a mitad de nivel
TT.Run.start('mage');r=TT.Run.cur();r.level='road2';TT.Story.runStart();a.equal(r.party.length,2);r.level='forest';r.floor=3;TT.Story.runStart();a.equal(r.party.length,2);
// jefe: escena previa y posterior una sola vez, solo en el nivel 1
var n=0;a.ok(TT.Story.bossIntro('forest',()=>n++));a.equal(n,1);a.ok(!TT.Story.bossIntro('forest',()=>n++));a.ok(TT.Story.bossIntro('road2',()=>n++));a.ok(!TT.Story.bossIntro('road2',()=>n++));
a.ok(TT.Story.afterBoss('forest',()=>n++));a.ok(!TT.Story.afterBoss('forest',()=>n++));a.ok(TT.Story.afterBoss('grave',()=>n++));var rr=TT.Run.cur();rr.flags=rr.flags||{};a.ok(TT.Story.afterBoss('tower',()=>n++));rr.flags.malakor='fighting';a.ok(TT.Story.afterBoss('tower',()=>n++));a.ok(!TT.Story.afterBoss('tower',()=>n++));
a.deepEqual(played.slice(1),['tracks:11','orcs:9','clock:12','valdrek:8','malakor1:8','ending:10']);
TT.Run.cur().party=['warrior','mage','archer'];a.ok(!TT.Story.fourth('cleric',()=>0),'con 3 no');TT.Run.cur().party=['warrior','mage','archer','cleric'];a.ok(TT.Story.fourth('cleric',()=>0));a.ok(!TT.Story.fourth('mage',()=>0),'una sola vez');
a.deepEqual(TT.Story.scenes.map(s=>s.id),['intro','tavern','forest1','tracks','clock','orcs','gorthak','graves','valdrek','cavern','ghostend','tower','malakor1','ending','fourthM','fourthC','forge','endclip','camp1','camp2','camp3','camp4','camp5']);
// Hoguera: la siguiente escena sin ver según el grupo (Tom+John → camp1; con maga camp2; con clériga camp3; camp5 solo con los cuatro)
TT.Run.start('mage');var rc=TT.Run.cur();rc.party=['warrior','archer'];played.length=0;a.equal(TT.Story.camp(()=>{}),true);a.equal(played[0].split(':')[0],'camp1');
a.equal(TT.Story.camp(()=>{}),true);a.equal(played[1].split(':')[0],'camp4');a.equal(TT.Story.camp(()=>{}),false);
rc.party=['warrior','archer','mage','cleric'];a.equal(TT.Story.camp(()=>{}),true);a.equal(played[2].split(':')[0],'camp2');TT.Story.camp(()=>{});TT.Story.camp(()=>{});a.deepEqual(played.slice(2).map(x=>x.split(':')[0]),['camp2','camp3','camp5']);a.equal(TT.Story.camp(()=>{}),false);
console.log('STORY OK');
