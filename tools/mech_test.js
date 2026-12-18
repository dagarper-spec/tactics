// Mecánicas de enemigos: carga del Orco, invocación del Nigromante, rearme del Gólem, desvanecimiento del Espectro, héroes caídos y dificultad.
global.window=global;var st={};global.localStorage={getItem:k=>st[k]||null,setItem:(k,v)=>st[k]=v,removeItem:k=>delete st[k]};global.document={getElementById:()=>({})};global.THREE={};
['palette','mapdata','mapdata_desert','mapdata_more','balance','skills','units','party','perks','relics','save','encounters','combat','mech','actions','turns','ai','items','run','runmap','runnodes','runspawn'].forEach(f=>require(__dirname+'/../js/'+f+'.js'));var a=require('assert');
TT.Save.fresh();TT.Party.load();
function setup(enemies){TT.Encounters.cur=null;TT.Units.init({id:'t',map:'river',heroes:[{id:'warrior',x:4,y:7},{id:'archer',x:6,y:7}],enemies:enemies});TT.Turns.init&&TT.Turns.init();}
// Orco: carga solo si corre 3+ casillas
setup([{type:'orcsoldier',x:4,y:3}]);var o=TT.Units.list[2],h=TT.Units.list[0],sk=TT.Combat.skill(o);o.charged=false;var n0=TT.Combat.calc(o,h,sk).dmg;o.charged=true;var c=TT.Combat.calc(o,h,sk);a.ok(c.charge&&c.dmg>n0);
// Gólem: se rearma 2 veces y a la tercera cae
setup([{type:'golemsoldier',x:4,y:3}]);var g=TT.Units.list[2],ar=TT.Units.list[1];g.hp=1;var r=TT.Combat.apply(ar,g,TT.Combat.skill(ar));a.ok(!r.kill&&r.rearm===1&&g.hp===Math.round(g.maxHp*0.5));
g.hp=1;r=TT.Combat.apply(ar,g,TT.Combat.skill(ar));a.ok(r.rearm===2&&g.hp>0);g.hp=1;r=TT.Combat.apply(ar,g,TT.Combat.skill(ar));a.ok(r.kill&&g.hp===0);
// Nigromante: alza un esqueleto (máx. 2) con recarga
setup([{type:'skelmage',x:4,y:2}]);var nm=TT.Units.list[2],p=TT.AI.plan(nm);a.ok(p.summon&&p.summon.type==='skelsoldier');var len=TT.Units.list.length,nu=TT.Mech.apply(nm,p);a.equal(TT.Units.list.length,len+1);a.ok(nu.hp>0&&nu.side==='enemy'&&TT.Turns.order.indexOf(nu)>=0);a.ok(!TT.AI.plan(nm).summon);nm.cd.mech=0;nm.summons=2;a.ok(!TT.AI.plan(nm).summon);
// Espectro: reaparece a la espalda de un héroe
setup([{type:'ghostsoldier',x:4,y:1}]);var gs=TT.Units.list[2];p=TT.AI.plan(gs);a.ok(p.blink&&p.skill&&p.aim);TT.Mech.apply(gs,p);a.ok(Math.abs(gs.x-p.aim.x)+Math.abs(gs.y-p.aim.y)===1);a.ok(gs.cd.mech>0);
// Gorthak: llama refuerzos al bajar del 65 % y del 35 % (máx. 2)
setup([{type:'orcboss',x:4,y:2}]);var gk=TT.Units.list[2];a.ok(!TT.Mech.plan(gk));gk.hp=Math.floor(gk.maxHp*0.6);p=TT.Mech.plan(gk);a.ok(p&&p.summon&&p.summon.type==='orcsoldier');TT.Mech.apply(gk,p);a.ok(!TT.Mech.plan(gk));gk.cd.mech=0;a.ok(!TT.Mech.plan(gk));gk.hp=Math.floor(gk.maxHp*0.3);p=TT.Mech.plan(gk);a.ok(p&&p.summon);TT.Mech.apply(gk,p);gk.cd.mech=0;gk.hp=1;a.ok(!TT.Mech.plan(gk));
// Valdrek: alza esqueletos al 60 % y 35 %, y se reagrupa una vez al 30 %
setup([{type:'skelboss',x:4,y:2}]);var vk=TT.Units.list[2];a.ok(!TT.Mech.plan(vk));vk.hp=Math.floor(vk.maxHp*0.55);p=TT.Mech.plan(vk);a.ok(p&&p.summon&&p.summon.type==='skelsoldier');TT.Mech.apply(vk,p);vk.cd.mech=0;vk.hp=Math.floor(vk.maxHp*0.3);p=TT.Mech.plan(vk);a.ok(p&&p.summon);TT.Mech.apply(vk,p);
setup([{type:'ghostboss',x:4,y:2}]);var vg=TT.Units.list[2];vg.hp=Math.floor(vg.maxHp*0.5);p=TT.Mech.plan(vg);a.ok(p&&p.summon&&p.summon.type==='ghostsoldier','ghostboss invoca');TT.Mech.apply(vg,p);
setup([{type:'golemboss',x:4,y:2}]);var vz=TT.Units.list[2];vz.hp=Math.floor(vz.maxHp*0.55);p=TT.Mech.plan(vz);a.ok(p&&p.summon&&p.summon.type==='golemsoldier','golemboss invoca');TT.Mech.apply(vz,p);
setup([{type:'malakor',x:4,y:2}]);var vm=TT.Units.list[2];vm.hp=Math.floor(vm.maxHp*0.65);p=TT.Mech.plan(vm);a.ok(p&&p.summon&&p.summon.type==='soldier','malakor invoca');TT.Mech.apply(vm,p);
setup([{type:'banditboss',x:4,y:2}]);var vb=TT.Units.list[2];vb.hp=Math.floor(vb.maxHp*0.5);p=TT.Mech.plan(vb);a.ok(p&&p.summon,'bandido invoca');TT.Mech.apply(vb,p);
vk.hp=1;r=TT.Combat.apply(TT.Units.list[1],vk,TT.Combat.skill(TT.Units.list[1]));a.ok(!r.kill&&r.rearm===1&&vk.hp===Math.round(vk.maxHp*0.3));vk.hp=1;r=TT.Combat.apply(TT.Units.list[1],vk,TT.Combat.skill(TT.Units.list[1]));a.ok(r.kill);
// Héroe caído de una batalla anterior: empieza con 0 de vida
TT.Run.start('archer');var run=TT.Run.cur();run.hp.warrior=0;var e=TT.Encounters.cur=null;TT.Units.init({id:'t2',run:true,map:'river',heroes:[{id:'warrior',x:4,y:7},{id:'archer',x:6,y:7}],enemies:[{type:'soldier',x:4,y:3}]});a.equal(TT.Units.list[0].hp,0);a.ok(TT.Units.list[1].hp>0);
// Dificultad
a.equal(TT.Run.diff(),'normal');a.ok(TT.Run.setDiff('hard'));a.equal(TT.Run.diff(),'hard');a.ok(!TT.Run.setDiff('x'));TT.Run.setDiff('normal');
console.log('MECH OK');
