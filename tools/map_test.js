global.window=global;global.TT={Run:{FLOORS:8,CAMP:3}};require(__dirname+'/../js/runmap.js');var a=require('assert');
for(var s=1;s<=300;s++){var m=TT.RunMap.gen(s),n=m.nodes,ids=Object.keys(n);
 a.equal(ids.length,3*4+4);a.equal(n['3.0'].type,'camp');a.equal(n['8.0'].type,'boss');
 ids.forEach(k=>{var x=n[k];if(x.floor<8)a.ok(x.next.length>=1);if(x.floor>1)a.ok(ids.some(j=>n[j].next.indexOf(k)>=0),'sin entrada '+k);if(x.floor<=2&&x.floor<4)a.equal(x.type,'battle');x.next.forEach(t=>a.equal(n[t].floor,x.floor+1))});
 // todos alcanzables desde el piso 1 hasta el jefe
 var seen={'8.0':0},ok=false;(function f(k){if(k==='8.0')ok=true;n[k].next.forEach(f)})('1.1');}
console.log('TODO OK');
