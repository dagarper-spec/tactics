global.window=global;var st={};global.localStorage={getItem:k=>st[k]||null,setItem:(k,v)=>st[k]=v,removeItem:k=>delete st[k]};global.document={getElementById:()=>({})};global.THREE={};
['palette','mapdata','balance','skills','units','party','perks','relics','relics','save','encounters','combat','actions','items','run','runmap','runnodes'].forEach(f=>{try{require(__dirname+'/../js/'+f+'.js')}catch(e){console.log('carga',f,e.message);process.exit(1)}});
var a=require('assert');TT.Save.fresh();TT.Party.load();TT.Run.start('mage');TT.Run.addGold(200);TT.Run.buyCons('potion');TT.Run.buyCons('bomb');
TT.Units.init({id:'t',run:true,heroes:[{id:'warrior',x:4,y:7},{id:'mage',x:3,y:8}],enemies:[{type:'soldier',x:4,y:5},{type:'soldier',id:'s2',x:5,y:5}]});
var A=TT.Actions,U=TT.Units,w=U.list[0],e1=U.list[2],e2=U.list[3];var pot=TT.Skills.potion,bomb=TT.Skills.bomb;
w.hp=50;a.ok(A.available(w,pot));var r=A.resolve(w,pot,{x:w.x,y:w.y},0);a.equal(w.hp,95);a.equal(TT.Run.cons('potion'),0);a.ok(!A.available(w,pot));
w.x=4;w.y=7;e1.x=4;e1.y=5;e2.x=5;e2.y=5;var h1=e1.hp,h2=e2.hp;a.ok(A.isAim(w,bomb,4,5));A.resolve(w,bomb,{x:4,y:5},0);a.ok(e1.hp<h1&&e2.hp<h2);a.equal(TT.Run.cons('bomb'),0);
// Elixir de vida: revive a un héroe caído con la mitad de su vida (solo con la casilla libre y a tiro)
var mg=U.list[1];TT.Run.addGold(400);TT.Run.buyCons('elixir');var eli=TT.Skills.elixir;a.ok(!A.available(w,eli),'sin caídos no sirve');
mg.hp=0;mg.x=3;mg.y=8;w.x=4;w.y=7;a.ok(A.available(w,eli));a.ok(A.isAim(w,eli,3,8));var pv=A.preview(w,eli,{x:3,y:8},0);a.equal(pv.length,1);a.equal(pv[0].kind,'revive');
var rv=A.resolve(w,eli,{x:3,y:8},0);a.equal(mg.hp,Math.round(mg.maxHp*0.5));a.equal(rv[0].kind,'revive');a.equal(TT.Run.cons('elixir'),0);
console.log('ITEMS OK');
