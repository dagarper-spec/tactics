// Joseph, el herrero (diseño del usuario, código original). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T, V;
const CFG_HERRERO={
 col:{skin:0xb9825e,hair:0x2a1b12,shirt:0xa89f88,cuff:0x8a8068,top:0x5a4636,bot:0x4a4a50,boot:0x2e2018,bootC:0x44301f,belt:0x2d1d12,gold:0x6f7378,acc:0x3b1a14,dark:0x1d1510},
 kw:1.2,lw:1.12,aw:1.28,sc:1.08,hipX:.105,
 poseL:[[.29,1.36,0],[.44,1.12,-.06],[.31,.95,.07]],    // mano en la cadera
 poseR:[[-.29,1.36,0],[-.42,1.1,.05],[-.4,.86,.09]],    // brazo relajado con el martillo
 head({add,ico,mats,p}){
  const h=mats.hair;
  [-1,1].forEach(s=>add(new T.BoxGeometry(.035,.09,.1),h,s*.12,1.64,-.01,p));   // pelo a los lados, coronilla despejada
  add(new T.BoxGeometry(.2,.07,.04),h,0,1.62,-.115,p);
  add(new T.CylinderGeometry(.128,.132,.03,8,1,true),mats.acc,0,1.69,0,p,k=>k.rotation.x=-.08);   // cinta de sudor
  add(ico(.075),h,0,1.51,.07,p,k=>k.scale.set(1.35,.85,1));   // barba
  [-1,1].forEach(s=>add(ico(.055),h,s*.095,1.55,.07,p,k=>k.scale.set(.8,1.2,1)));
  add(new T.ConeGeometry(.045,.1,5),h,0,1.465,.1,p,k=>k.rotation.x=Math.PI);
  add(new T.BoxGeometry(.1,.02,.02),h,0,1.583,.123,p);   // bigote
  [-1,1].forEach(s=>add(new T.BoxGeometry(.03,.018,.02),h,s*.06,1.575,.12,p,k=>k.rotation.z=-s*.35));
 },
 body({add,limb,M,rig}){
  const lea=M('leather',0x4a3320),ap=M('apron',0x5a3a22),iron=M('iron',0x474a50),wood=M('wood',0x7a5230);
  add(new T.BoxGeometry(.34,.58,.03),ap,0,.98,.175,undefined,k=>k.rotation.x=-.07);   // delantal de cuero
  add(new T.BoxGeometry(.18,.1,.02),lea,0,.86,.2);
  [-1,1].forEach(s=>limb([s*.11,1.26,.16],[s*.16,1.42,.02],.014,.014,lea,4));
  // protecciones de antebrazo (cuero)
  [[rig.elbowL,[-.13,-.17,.13]],[rig.elbowR,[.02,-.24,.04]]].forEach(([E,h])=>limb(h.map(v=>v*.2),h.map(v=>v*.72),.072,.066,lea,6,E));
  // martillo de herrero en la mano derecha
  const E=rig.elbowR,hh=[.02,-.24,.04];
  add(new T.BoxGeometry(.036,.44,.036),wood,hh[0],hh[1]-.16,hh[2],E);
  add(new T.BoxGeometry(.17,.085,.085),iron,hh[0],hh[1]-.4,hh[2],E);
  // tenazas colgadas del cinturón
  add(new T.BoxGeometry(.04,.03,.04),lea,-.22,.92,.06);
  [0,.03].forEach(d=>limb([-.23+d,.92,.06],[-.24+d,.5,.09],.013,.01,iron,4));
 }
};
TT.LPModels.herrero = function (fight) { T = THREE; V = T.Vector3; return TT.LPModels.base(CFG_HERRERO); };
})();
// FIN DE ARCHIVO
