// Bruno (arquero) y Nerea (clériga) (diseño del usuario, código original). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T, V;
const CFG_AMIGO={
 col:{skin:0xc98f68,hair:0xb5532a,shirt:0xd8d2bc,cuff:0xc4bc9f,top:0xb98a3a,bot:0x5b5547,boot:0x35261b,bootC:0x4d3a2a,belt:0x6b5535,gold:0x8a8a8a,acc:0xb04a32,dark:0x1d1510},
 kw:1.12,lw:1.1,aw:1.1,sc:1.03,hipX:.1,
 poseL:[[.265,1.36,0],[.42,1.12,-.06],[.3,.95,.06]],   // manos en las caderas
 poseR:[[-.265,1.36,0],[-.42,1.12,-.06],[-.3,.95,.06]],
 head({add,M,mats,p}){
  const h=mats.hair,cap=M('cap',0x7a5230),band=M('hatband',0x3f2a18),feather=M('feather',0xc8442e);
  add(new T.ConeGeometry(.14,.17,8),cap,0,1.745,-.02,p,k=>k.rotation.x=-.25);   // copa del gorro de arquero
  add(new T.CylinderGeometry(.143,.147,.025,8),band,0,1.672,0,p);
  add(new T.CylinderGeometry(.165,.165,.012,8),cap,0,1.662,0,p,k=>k.rotation.x=-.08);   // ala estrecha
  add(new T.ConeGeometry(.05,.1,4),cap,0,1.668,.165,p,k=>k.rotation.x=Math.PI/2);   // punta delantera
  add(new T.IcosahedronGeometry(.03,0),feather,.125,1.77,-.05,p,k=>{k.scale.set(.4,2.6,1);k.rotation.z=-.5;});   // pluma
  add(new T.IcosahedronGeometry(.024,0),feather,.15,1.74,-.07,p,k=>{k.scale.set(.4,2.2,1);k.rotation.z=-.9;});
  
  [-1,1].forEach(s=>add(new T.BoxGeometry(.03,.07,.06),h,s*.122,1.625,0,p));
  [-.07,0,.07].forEach(x=>add(new T.ConeGeometry(.04,.1,4),h,x,1.6,-.115,p,k=>k.rotation.x=Math.PI-.3));
  add(new T.CylinderGeometry(.078,.084,.055,7),mats.acc,0,1.46,0,p);   // bufanda
 },
 body({add,M,mats}){
  add(new T.BoxGeometry(.045,.15,.015),mats.acc,.05,1.37,.15,undefined,k=>k.rotation.z=.12);   // cola de la bufanda
  const wood=M('wood',0x7a5230);
  add(new T.CylinderGeometry(.035,.04,.12,6),wood,.25,.83,.04,undefined,k=>k.rotation.z=.12);   // cantimplora
  add(new T.CylinderGeometry(.015,.015,.03,5),mats.belt,.255,.9,.04);
 }
};
const CFG_AMIGA={
 col:{skin:0xf0c8a4,hair:0xd2a24c,shirt:0xf0e8d2,cuff:0xdccfae,top:0x5d7488,bot:0xc0903d,sock:0xcdbb98,boot:0x5a3a28,bootC:0x7a5238,belt:0x4a3320,gold:0xb08d3c,acc:0xb23a2e,dark:0x1d1510,lip:0xc0645e},
 kw:.95,lw:.92,aw:.93,sc:.97,hipX:.08,
 skirt:[.17,.27,.58,.61],
 poseL:[[.22,1.36,0],[.31,1.1,.04],[.31,.87,.08]],   // brazo relajado con cesta
 poseR:[[-.22,1.36,0],[-.31,1.1,.04],[-.3,.87,.08]],
 ribbon:'R',
 head({add,limb,mats,p}){
  const h=mats.hair,acc=mats.acc;
  add(new T.SphereGeometry(.137,7,5,0,Math.PI*2,0,Math.PI*.56),h,0,1.625,-.015,p,k=>{k.rotation.x=-.62;k.scale.y=1.08;});
  for(let i=0;i<7;i++){const a=-1.3+i*.43;
   add(new T.ConeGeometry(.032,.08,4),h,Math.sin(a)*.1,1.69+Math.cos(a)*.015,Math.cos(a)*.085,p,k=>k.rotation.set(Math.cos(a)*.7,0,-Math.sin(a)*.7));}
  add(new T.ConeGeometry(.04,.09,4),h,.06,1.705,.1,p,k=>k.rotation.x=1.9);
  add(new T.ConeGeometry(.035,.08,4),h,-.05,1.71,.1,p,k=>k.rotation.x=1.7);
  [-1,1].forEach(s=>add(new T.ConeGeometry(.04,.14,4),h,s*.118,1.56,.02,p,k=>{k.rotation.x=Math.PI;k.rotation.z=-s*.08;}));
  add(new T.CylinderGeometry(.139,.143,.03,8,1,true),acc,0,1.7,-.01,p,k=>k.rotation.x=-.25);   // pañuelo
  add(new T.BoxGeometry(.05,.04,.03),acc,.07,1.68,-.14,p,k=>k.rotation.z=.5);
  [-1,1].forEach(s=>{limb([s*.105,1.585,-.1],[s*.15,1.42,-.12],.045,.02,h,5,p);add(new T.IcosahedronGeometry(.035,0),acc,s*.105,1.585,-.095,p);});   // coletas
 },
 body({add,M,rig}){
  add(new T.CylinderGeometry(.272,.276,.03,10),M('hem',0x8f6a2a),0,.325,0,undefined,k=>k.scale.z=.85);   // ribete de la falda
  const E=rig.elbowL;   // cesta colgada de la mano izquierda
  add(new T.CylinderGeometry(.08,.058,.075,7),M('basket',0x9a6b3c),0,-.41,.05,E);
  add(new T.TorusGeometry(.062,.009,4,8,Math.PI),M('basketH',0x7e5230),0,-.365,.05,E);
 }
};
const RELAX={poseL:[[.265,1.36,0],[.37,1.1,.04],[.37,.87,.08]],poseR:[[-.265,1.36,0],[-.37,1.1,.04],[-.37,.87,.08]]};
TT.LPModels.archer = function (fight) { T = THREE; V = T.Vector3; return TT.LPModels.base(fight ? Object.assign({}, CFG_AMIGO, RELAX) : CFG_AMIGO); };
TT.LPModels.cleric = function (fight) { T = THREE; V = T.Vector3; return TT.LPModels.base(CFG_AMIGA); };
})();
// FIN DE ARCHIVO
