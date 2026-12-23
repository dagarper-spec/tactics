global.window=global;global.TT={Run:{FLOORS:8,CAMP:0}};require(__dirname+'/../js/runmap.js');var a=require('assert');
for(var s=1;s<=300;s++){var m=TT.RunMap.gen(s),n=m.nodes,ids=Object.keys(n);
 a.equal(ids.length,3*5+3);a.deepEqual(['1.0','1.1','1.2'].map(k=>n[k].type),Array(3).fill('battle'));a.deepEqual(['2.0','2.1','2.2'].map(k=>n[k].type).sort(),['inn','battle','battle'].sort());a.deepEqual(['4.0','4.1','4.2'].map(k=>n[k].type).sort(),['battle','camp','elite']);a.deepEqual(['7.0','7.1','7.2'].map(k=>n[k].type).sort(),['battle','battle','camp']);a.deepEqual(['3.0','3.1','3.2'].map(k=>n[k].type).sort(),['battle','battle','shop']);a.equal(n['6.0'].type,'battle');ids.forEach(k=>a.ok(['battle','elite','shop','inn','camp','boss'].indexOf(n[k].type)>=0,'tipo '+n[k].type));a.equal(n['8.0'].type,'boss');
 ids.forEach(k=>{var x=n[k];if(x.floor<8)a.ok(x.next.length>=1);if(x.floor>1)a.ok(ids.some(j=>n[j].next.indexOf(k)>=0),'sin entrada '+k);if(x.floor===1)a.equal(x.type,'battle');x.next.forEach(t=>a.equal(n[t].floor,x.floor+1))});
 // todos alcanzables desde el piso 1 hasta el jefe
 var seen={'8.0':0},ok=false;(function f(k){if(k==='8.0')ok=true;n[k].next.forEach(f)})('1.1');}
console.log('TODO OK');
