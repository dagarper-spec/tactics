global.window=global;var st={};global.localStorage={getItem:k=>st[k]||null,setItem:(k,v)=>st[k]=v,removeItem:k=>delete st[k]};
global.document={getElementById:()=>({hidden:false})};
var D={hp:100,at:10,mg:10,df:10,rs:10,vl:10,mv:3};global.TT={Defs:{warrior:D,archer:D,mage:D,cleric:D,soldier:D,crossbow:D,sorcerer:D,captain:D}};
['balance','party','perks','relics','relics','save','encounters','run','items','runmap','mapdata','mapdata_desert','mapdata_more','runnodes'].forEach(f=>require(__dirname+'/../js/'+f+'.js'));var a=require('assert');
var go=[];TT.Scenes={go:function(n,x){go.push([n,x])}};
TT.Save.fresh();TT.Party.load();TT.Run.start('archer');var run=TT.Run.cur();run.map=TT.RunMap.gen(5);
// batalla del piso 1
var n=TT.RunMap.choose(run,'1.0');a.equal(TT.Run.onNode(n),null);a.deepEqual(go.pop(),['battle',{enc:'run',run:true}]);
var e=TT.Encounters.list.run;a.equal(e.heroes.length,2);a.equal(e.enemies.length,2);a.ok(e.run);
// victoria: vida guardada y oro
TT.Units={list:[{side:'hero',id:'warrior',hp:30,maxHp:120},{side:'hero',id:'archer',hp:0,maxHp:80}]};
var g0=TT.Run.gold();var rs=TT.Run.finish(true);a.ok(TT.Run.gold()>g0);a.ok(rs.xp>0);a.equal(run.hp.warrior,0.65);a.equal(run.hp.archer,0);a.equal(run.pending,null);a.ok(TT.Run.summaryHtml(rs).indexOf('Botín')>0);TT.Run.after(true);a.equal(go.pop()[0],'map');
// descanso cura, cofre da algo
TT.Run.onNode({type:'rest',floor:3});a.equal(run.hp.warrior,1);var b=TT.Run.bag().length,gg=TT.Run.gold(),rl=(run.relics||[]).length;TT.Run.onNode({type:'chest',floor:3,id:'3.0'});a.ok(TT.Run.bag().length>b||TT.Run.gold()>gg||(TT.Run.cur().relics||[]).length>rl);   // objeto, oro o reliquia
var menus=[];TT.Menu={show:function(o){menus.push(o)}};TT.HouseUI={open:function(d,o){menus.push('casa:'+o.camp)}};TT.ShopUI={open:function(d,o){menus.push('herreria:'+(o&&o.cons))}};TT.TavernUI={open:function(d,o){menus.push('cabana:'+o.inn)}};run.hp.warrior=0.2;a.ok(TT.Run.onNode({type:'camp',floor:3,id:'3.0'}).indexOf('hoguera')>0);a.equal(run.hp.warrior,1);a.deepEqual(menus,['casa:true'],'hoguera = casa');TT.Run.onNode({type:'shop',floor:4,id:'4.0'});TT.Run.onNode({type:'inn',floor:4,id:'4.1'});a.deepEqual(menus.slice(1),['herreria:undefined','cabana:true'],'carro = herrería, cabaña = taberna');var p0=TT.Run.party().length;TT.Run.recruit(TT.Run.party().indexOf('mage')<0?'mage':'cleric');a.equal(TT.Run.party().length,p0+1,'cabaña: añade al grupo');
TT.Run.cur().level='road2';var oe=TT.Run.makeEnc({type:'elite',floor:6,id:'6.0'});a.ok(oe.enemies.every(x=>/^orc/.test(x.type))&&oe.enemies.some(x=>x.type==='orccaptain'),'camino 2: orcos');TT.Run.cur().level='forest';
a.equal(TT.Run.mapFor({floor:6,id:'6.0'}),'river');a.ok(TT.Run.mapFor({floor:5,id:'5.0'})==='river');a.ok(['hills','forest'].indexOf(TT.Run.mapFor({floor:2,id:'2.1'}))>=0);TT.Run.cur().level='road2';a.equal(TT.Run.mapFor({floor:5,id:'5.0'}),'orcridge','camino 2: loma de los orcos');TT.Run.cur().level='forest';
// elite y jefe
var el=TT.Run.makeEnc({type:'elite',floor:6,id:'6.0'});a.ok(el.enemies.some(x=>x.type==='captain'));var bo=TT.Run.makeEnc({type:'boss',floor:8,id:'8.0'});a.equal(bo.enemies.length,3);
// jefe vencido termina la run; derrota también
run.pending='8.0';TT.Units={list:[]};TT.Run.finish(true);a.equal(run.pending,'8.0');TT.Run.after(true);a.ok(TT.Run.active());a.equal(TT.Run.cur().level,'road2');a.equal(go.pop()[0],'map');TT.Run.cur().level='tower';TT.Run.cur().pending='8.0';TT.Run.cur().map=TT.RunMap.gen(3,'tower');TT.Run.cur().map.nodes['8.0']=TT.Run.cur().map.nodes['8.0']||{type:'boss'};TT.Run.after(true);a.ok(TT.Run.active());a.equal(TT.Run.cur().flags.malakor,'fighting');a.equal(go.pop()[0],'battle');a.ok(TT.Encounters.list.run.enemies.some(function(e){return e.type==='malakor';}));TT.Run.after(true);a.ok(!TT.Run.active());a.equal(TT.Save.data.meta.wins,1);a.equal(go.pop()[1].id,'village');
TT.Run.start('mage');run=TT.Run.cur();run.map=TT.RunMap.gen(9);run.pending='1.0';TT.Run.finish(false);TT.Run.after(false);a.ok(TT.Run.active());a.equal(run.floor,0);a.equal(run.node,null);a.equal(TT.Save.data.meta.deaths,1);a.equal(go.pop()[0],'map');
console.log('TODO OK');
// piso 5-6 (río): la élite lleva 3 enemigos como máximo; escenario aleatorio estable fuera del río
(function(){if(!TT.Run.cur())TT.Run.start('archer');var r=TT.Run.cur();r.level='forest';var el=TT.Run.makeEnc({floor:5,id:'5.0',type:'elite',next:[]});a.equal(el.enemies.length,Math.max(2,TT.Run.party().length));var b=TT.Run.makeEnc({floor:5,id:'5.0',type:'battle',next:[]});a.equal(b.enemies.length,Math.max(2,TT.Run.party().length));var m1=TT.Run.mapFor({floor:1,id:'1.1'});a.equal(m1,TT.Run.mapFor({floor:1,id:'1.1'}));console.log('RIO OK')})();
// fin del nivel: la run continúa en el siguiente (forest → road2 → tower → fin)
(function(){var r=TT.Run.cur()||TT.Run.start('archer');r.level='forest';r.map=TT.RunMap.gen(5,'forest');r.floor=8;r.node='8.0';r.pending='8.0';var n=TT.Run.nextLevel(r);a.equal(n.id,'road2');a.equal(r.level,'road2');a.equal(r.map,null);a.equal(r.floor,0);a.equal(r.node,null);a.equal(TT.Run.nextLevel(r).id,'grave');a.equal(TT.Run.nextLevel(r).id,'cavern');a.equal(TT.Run.nextLevel(r).id,'tower');a.equal(TT.Run.nextLevel(r),null);console.log('NIVELES OK')})();
