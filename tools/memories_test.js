global.window=global;var st={};global.localStorage={getItem:k=>st[k]||null,setItem:(k,v)=>st[k]=v,removeItem:k=>delete st[k]};global.document={getElementById:()=>({})};
var a=require('assert');global.TT={};['save','memories'].forEach(f=>require(__dirname+'/../js/'+f+'.js'));
var played=[];TT.Cine={play:(f,d)=>{played.push(f);d&&d()}};var said=[];TT.Dialog={play:(l,d)=>{said.push(l);d&&d()}};
TT.Save.fresh();var d=TT.Save.data;
// cada muerte desbloquea su recuerdo (1..6) y luego solo la escena de caída
for(var i=1;i<=8;i++){TT.Memories.wake({floor:3,seed:40,memory:i},()=>{});var fr=played.pop();a.equal(fr.length,i<=6?3:1);fr.forEach(x=>{a.ok(x.s&&x.bg&&x.bg.split(',').length===2);if(x.who)x.who.forEach(t=>a.ok(typeof t==='string'))});}
a.equal(TT.Memories.count,6);
// final
TT.Memories.finale(()=>{});a.equal(played.pop().length,4);
// reacciones: una vez por umbral
d.meta.memories=1;a.ok(!TT.Memories.react({id:'herrero'},()=>{}));
d.meta.memories=2;a.ok(TT.Memories.react({id:'herrero'},()=>{}));a.ok(!TT.Memories.react({id:'herrero'},()=>{}));
d.meta.memories=5;a.ok(TT.Memories.react({id:'herrero'},()=>{}));a.equal(said.pop()[0].s.indexOf('Ya no tengo dudas'),0);
d.meta.memories=6;a.ok(TT.Memories.react({id:'tabernera'},()=>{}));a.equal(said.pop()[0].s.indexOf('Si es cierto'),0);a.ok(!TT.Memories.react({id:'otro'},()=>{}));
console.log('MEMORIAS OK');
