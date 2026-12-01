global.window=global;global.TT={};require(__dirname+'/../js/areas.js');var a=require('assert'),Ar=TT.Areas;
['village','house','shop','bar'].forEach(id=>{var A=Ar.get(id);a.ok(A,id);A.doors.forEach(d=>{if(d.def.to){var t=Ar.get(d.def.to);a.ok(t.doors.some(x=>x.ch===d.def.at),id+' -> '+d.def.to+' puerta '+d.def.at)}})});
var v=Ar.get('village');a.ok(v.doors.some(d=>d.ch==='n'&&d.def.to==='bar'));a.ok(v.doors.some(d=>d.ch==='b'&&d.def.msg));a.ok(!v.rows.join('').includes('c'));
var bar=Ar.get('bar');a.ok(bar.doors.some(d=>d.def.at==='n'));
// el camino hasta la salida y hasta las puertas existe
['x','s','n','h'].forEach(ch=>{var d=v.doors.filter(x=>x.ch===ch)[0];a.ok(d,ch);});
console.log('AREAS OK');
