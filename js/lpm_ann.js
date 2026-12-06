// Ann, la tabernera (diseño del usuario, código original). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T, V;
const CFG_TABERNERA={
 col:{skin:0xe8bb98,hair:0x6b3a22,shirt:0xf0e8d2,cuff:0xdccfae,top:0x7a3438,bot:0x5b4a3a,sock:0x9a8668,boot:0x4a3022,bootC:0x6a4a35,belt:0x3a2616,gold:0xb08d3c,acc:0xd9cdb0,dark:0x1d1510,lip:0xb85a58},
 kw:1.04,lw:.95,aw:1,sc:1,hipX:.085,
 skirt:[.17,.28,.6,.6],
 poseL:[[.235,1.36,0],[.4,1.12,-.05],[.28,.95,.06]],    // mano en la cadera
 poseR:[[-.235,1.36,0],[-.36,1.1,.1],[-.2,1.0,.24]],    // mano delante, sujetando una jarra
 head({add,ico,mats,p}){
  const h=mats.hair;
  add(new T.SphereGeometry(.137,7,5,0,Math.PI*2,0,Math.PI*.56),h,0,1.625,-.02,p,k=>{k.rotation.x=-.62;k.scale.y=1.08;});
  for(let i=0;i<5;i++){const a=-.9+i*.45;
   add(new T.ConeGeometry(.032,.08,4),h,Math.sin(a)*.1,1.69+Math.cos(a)*.015,Math.cos(a)*.085,p,k=>k.rotation.set(Math.cos(a)*.7,0,-Math.sin(a)*.7));}
  [-1,1].forEach(s=>add(new T.ConeGeometry(.038,.13,4),h,s*.118,1.57,.02,p,k=>{k.rotation.x=Math.PI;k.rotation.z=-s*.08;}));   // mechones laterales
  add(ico(.075),h,0,1.73,-.1,p);add(ico(.04),h,.05,1.7,-.13,p);   // moño
  add(new T.CylinderGeometry(.139,.143,.035,8,1,true),mats.acc,0,1.685,-.01,p,k=>k.rotation.x=-.25);   // pañuelo
  add(new T.BoxGeometry(.06,.04,.03),mats.acc,-.07,1.68,-.14,p,k=>k.rotation.z=-.5);
 },
 body({add,limb,M,mats,rig}){
  const apr=M('apron',0xe6dcc3),jar=M('jar',0x7a5230),met=M('metal',0x6f7378),hem=M('hem',0x3a2f26);
  add(new T.CylinderGeometry(.282,.286,.03,10),hem,0,.325,0,undefined,k=>k.scale.z=.85);   // ribete de la falda
  add(new T.BoxGeometry(.3,.42,.025),apr,0,.69,.19,undefined,k=>k.rotation.x=-.17);   // delantal
  [-1,1].forEach(s=>add(new T.BoxGeometry(.07,.035,.015),apr,s*.04,.9,-.125,undefined,k=>k.rotation.z=s*.5));   // lazo a la espalda
  add(new T.BoxGeometry(.03,.03,.02),apr,0,.9,-.125);
  // trapo al hombro
  add(new T.BoxGeometry(.12,.03,.16),apr,-.225,1.44,0,undefined,k=>k.rotation.z=.2);
  add(new T.BoxGeometry(.1,.2,.02),apr,-.25,1.32,.1);
  // llavero en la cadera trasera
  add(new T.TorusGeometry(.03,.006,4,8),met,.21,.84,-.06,undefined,k=>k.rotation.y=1.2);
  [-.015,0,.015].forEach((d,i)=>add(new T.BoxGeometry(.012,.06+i*.01,.008),met,.215,.78-i*.005,-.06+d*2));
  // jarra en la mano derecha
  const E=rig.elbowR,hv=[.16,-.08,.14].map(v=>v*1.3);
  add(new T.CylinderGeometry(.05,.045,.11,8),jar,hv[0],hv[1],hv[2],E);
  add(new T.CylinderGeometry(.052,.052,.012,8),met,hv[0],hv[1]+.055,hv[2],E);
  add(new T.TorusGeometry(.03,.007,4,6,Math.PI),jar,hv[0]-.055,hv[1],hv[2],E,k=>k.rotation.z=Math.PI/2);
 }
};
TT.LPModels.posadera = function (fight) { T = THREE; V = T.Vector3; return TT.LPModels.base(CFG_TABERNERA); };
})();
// FIN DE ARCHIVO
