global.window=global;var st={};global.localStorage={getItem:k=>st[k]||null,setItem:(k,v)=>st[k]=v,removeItem:k=>delete st[k]};global.document={getElementById:()=>({})};global.THREE={};
['palette','mapdata','balance','skills','units','party','perks','relics','relics','save','encounters','combat','actions','items','run','runmap','runnodes'].forEach(f=>require(__dirname+'/../js/'+f+'.js'));var a=require('assert');
TT.Save.fresh();TT.Party.load();var hero={side:'hero',type:'cleric',id:'cleric'},foe={side:'enemy',type:'captain',id:'captain'};
a.equal(TT.Actions.kit(hero).length,4);                       // sin run: kit completo (batalla de prueba)
TT.Run.start('cleric');a.deepEqual(TT.Actions.kit(hero).map(s=>s.id),['ray']);a.equal(TT.Actions.kit(foe).length,1);
TT.Party.addXp('cleric',40);TT.Party.levelUp('cleric');TT.Party.unlock('cleric','heal');a.deepEqual(TT.Actions.kit(hero).map(s=>s.id),['ray','heal']);
// batalla de prueba: todos los héroes con todas las habilidades (aunque haya run); enemigos sin cambios
var prev = TT.Encounters.cur; TT.Encounters.cur = { test: true }; a.equal(TT.Actions.kit(hero).length, 16); a.equal(TT.Actions.kit(hero)[0].id, 'ray'); a.equal(TT.Actions.kit(foe).length, 1); TT.Encounters.cur = prev;
// regalo de la tabernera pendiente al empezar la run
TT.Run.end(false);TT.Save.flag('potionPending',1);TT.Run.start('mage');a.equal(TT.Run.cons('potion'),1);a.equal(TT.Run.flag('potion'),1);a.equal(TT.Save.flag('potionPending'),0);
console.log('KIT OK');
