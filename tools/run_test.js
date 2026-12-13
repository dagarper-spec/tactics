global.window=global;var st={};global.localStorage={getItem:k=>st[k]||null,setItem:(k,v)=>st[k]=v,removeItem:k=>delete st[k]};
global.TT={Defs:{warrior:{hp:1,at:1,mg:1,df:1,rs:1,vl:1,mv:1},archer:{hp:1,at:1,mg:1,df:1,rs:1,vl:1,mv:1},mage:{hp:1,at:1,mg:1,df:1,rs:1,vl:1,mv:1},cleric:{hp:1,at:1,mg:1,df:1,rs:1,vl:1,mv:1}}};
['balance','skills','party','save','items','run'].forEach(f=>require(__dirname+'/../js/'+f+'.js'));
var a=require('assert');
st.tt_save=JSON.stringify({v:2,flags:{x:1},battles:{},skills:{},party:null});
TT.Save.load();a.equal(TT.Save.data.v,3);a.equal(TT.Save.data.flags.x,1);a.equal(TT.Save.data.meta.deaths,0);
TT.Run.start('mage');a.deepEqual(TT.Run.party(),['warrior','mage']);
TT.Run.addGold(300);a.equal(TT.Run.gold(),300);a.ok(TT.Run.spend(100));a.ok(!TT.Run.spend(999));
a.ok(TT.Run.canRecruit('cleric'));a.ok(!TT.Run.canRecruit('mage'));TT.Run.recruit('cleric');TT.Run.recruit('archer');a.ok(!TT.Run.canRecruit('x'));a.equal(TT.Run.party().length,4);
TT.Items.sw={slot:'weapon',mod:{at:2}};TT.Items.sw2={slot:'weapon',mod:{at:3}};
TT.Run.addItem('sw');TT.Run.addItem('sw2');a.ok(TT.Run.equip('warrior','sw'));a.ok(TT.Run.equip('warrior','sw2'));a.deepEqual(TT.Run.bag(),['sw']);
a.equal(TT.Party.stats(TT.Party.get('warrior')).at,4);
var r=TT.Run.end(false);a.equal(r.memory,1);a.ok(!TT.Run.active());a.equal(TT.Party.get('warrior').equip.weapon,'sw2');a.equal(TT.Run.gold(),200);   // todo es permanente
TT.Save.load();TT.Run.start('archer');a.equal(TT.Run.gold(),200);a.deepEqual(TT.Run.bag(),['sw']);a.equal(TT.Party.get('warrior').equip.weapon,'sw2');
console.log('TODO OK');
TT.Run.end(false);TT.Save.fresh();TT.Party.load();a.equal(TT.Party.addXp('warrior',50),true);a.equal(TT.Party.get('warrior').level,1);a.ok(TT.Party.canLevel('warrior'));a.ok(TT.Party.levelUp('warrior'));a.equal(TT.Party.get('warrior').level,2);a.equal(TT.Party.get('warrior').sp,1);a.equal(TT.Party.get('warrior').pk,1);a.ok(!TT.Party.canLevel('warrior'));a.equal(TT.Party.addXp('warrior',85+120),true);a.ok(TT.Party.levelUp('warrior'));a.ok(TT.Party.levelUp('warrior'));a.equal(TT.Party.get('warrior').level,4);console.log('XP OK');
TT.Party.roster=TT.Party.defaults();TT.Save.data.party=TT.Party.roster;TT.Run.start('mage');TT.Run.addGold(500);a.ok(TT.Run.canPick());TT.Run.begin('cleric');a.deepEqual(TT.Run.party(),['warrior','cleric']);
a.ok(TT.Run.buy('sword1'));a.equal(TT.Run.gold(),460);a.ok(TT.Run.equip('warrior','sword1'));a.equal(TT.Party.stats(TT.Party.get('warrior')).at,TT.Defs.warrior.at+3);
a.equal(TT.Run.upCost('sword1'),24);a.ok(TT.Run.upgrade('warrior:weapon','warrior'));a.equal(TT.Party.get('warrior').equip.weapon,'sword1:1');a.equal(TT.Item('sword1:1').mod.at,4);a.equal(TT.Item('sword1:3').mod.at,6);a.equal(TT.Run.gold(),436);
TT.Run.upgrade('warrior:weapon','warrior');TT.Run.upgrade('warrior:weapon','warrior');a.equal(TT.Run.upCost('sword1:3'),0);a.ok(!TT.Run.upgrade('warrior:weapon','warrior'));
TT.Run.addItem('axe1');a.ok(TT.Run.upgrade('bag',0));a.equal(TT.Run.bag()[0],'axe1:1');a.ok(TT.Run.unequip('warrior','weapon'));a.equal(TT.Run.bag().length,2);
TT.Run.setNode(1,'1.0');TT.Run.begin('mage');a.deepEqual(TT.Run.party(),['warrior','cleric']);console.log('SHOP OK');
global.TT.Cons={potion:{name:'P',price:25},bomb:{name:'B',price:35}};TT.Run.addGold(100);var g=TT.Run.gold();a.ok(TT.Run.buyCons('potion'));a.equal(TT.Run.gold(),g-25);a.equal(TT.Run.cons('potion'),1);a.equal(TT.Run.consTotal(),1);a.ok(TT.Run.useCons('potion'));a.ok(!TT.Run.useCons('potion'));console.log('CONS OK');
// habilidades por nivel
TT.Save.fresh();TT.Party.load();var w=TT.Party.get('warrior');a.deepEqual(w.skills,[]);a.equal(w.sp,0);a.ok(!TT.Party.unlock('warrior','shield'));
TT.Party.addXp('warrior',40);TT.Party.levelUp('warrior');a.equal(w.sp,1);a.ok(TT.Party.unlock('warrior','shield'));a.equal(w.sp,0);a.ok(!TT.Party.unlock('warrior','shield'));a.ok(!TT.Party.unlock('warrior','slash'));a.deepEqual(TT.Party.locked('warrior'),['taunt','whirl']);console.log('SKILLS OK');
