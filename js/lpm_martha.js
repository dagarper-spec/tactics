// Martha con ropa de batalla (diseño del usuario, laboratorio "martha-batalla-nivel1"), versión v1206w: más guerrera y sin adornos dorados ni toca; pelo canoso al aire, jubón apagado, peto y hombreras de acero, tabardo liso.
// Solo en combate (TT.LPModels.cleric(true)); en el pueblo sigue el modelo de lpm_amigos.js.
// rig.arma = bastón (hijo del codo derecho), rig.orbe = orbe que cambia de color según el hechizo (lo mueve js/marthaanim.js). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T, V;
const CFG_MARTHA_B={
 col:{skin:0xdcb08a,hair:0xb8b4ac,shirt:0x8a8470,cuff:0x6a6a70,top:0x8e8878,bot:0x7a7462,sock:0x6a6050,boot:0x4a3624,bootC:0x6a5038,belt:0x5a4028,gold:0x6a6a72,acc:0x6a6a72,dark:0x1d1510,lip:0xa8605a},
 kw:1.08,lw:1,aw:1,sc:.98,hipX:.085,
 skirt:[.17,.3,.74,.6],
 poseL:[[.235,1.36,0],[.34,1.1,.04],[.34,.87,.08]],
 poseR:[[-.235,1.36,0],[-.34,1.1,.04],[-.34,.86,.09]],
 head({add,mats,p}){
  const h=mats.hair;
  add(new T.SphereGeometry(.14,7,5,0,Math.PI*2,0,Math.PI*.46),h,0,1.645,-.005,p,k=>{k.rotation.x=.08;k.scale.z=1.03;});                                        // pelo canoso: casquete que cubre la frente (sin toca ni capucha)
  add(new T.SphereGeometry(.142,7,5,Math.PI,Math.PI,0,Math.PI*.64),h,0,1.6,-.01,p,k=>k.scale.set(1.02,1.05,1.02));                                           // melena por detrás
  [-1,1].forEach(s=>add(new T.BoxGeometry(.03,.09,.06),h,s*.118,1.6,.02,p,k=>k.rotation.z=s*.1));                                                            // mechones junto a las sienes
  add(new T.IcosahedronGeometry(.045,0),h,.115,1.5,-.05,p,k=>k.scale.set(1,1.8,1));                                                                          // trenza corta al hombro
 },
 body(c){const {add,limb,grp,M,rig,mats}=c,ac=M('acero',0x8a9098),cu=M('cuero',0x5a4028),tab=M('tabardo',0x9c9684),E=(m,col,i=1)=>{m.emissive=new T.Color(col);m.emissiveIntensity=i;return m;};
  add(new T.CylinderGeometry(.226,.185,.46,1,1,true,-.35,.7),mats.top,0,1.115,0,undefined,k=>k.scale.z=.72);add(new T.CylinderGeometry(.185,.215,.07,1,1,true,-.35,.7),mats.top,0,1.395,0,undefined,k=>k.scale.z=.72);   // jubón cerrado
  add(new T.BoxGeometry(.24,.28,.03),ac,0,1.18,.155,undefined,k=>k.rotation.x=.05);add(new T.BoxGeometry(.25,.025,.035),cu,0,1.32,.158,undefined,k=>k.rotation.x=.05);add(new T.BoxGeometry(.25,.025,.035),cu,0,1.04,.152);   // peto de acero con correas de cuero
  add(new T.BoxGeometry(.3,.6,.03),tab,0,.62,.2,undefined,k=>k.rotation.x=-.12);add(new T.BoxGeometry(.3,.025,.034),cu,0,.33,.215,undefined,k=>k.rotation.x=-.12);                  // tabardo largo liso, sin adornos
  add(new T.TorusGeometry(.14,.02,5,12),M('malla',0x7a8088),0,1.4,0,undefined,k=>{k.rotation.x=Math.PI/2;k.scale.set(1,.8,1);});                                                  // cuello de malla
  [-1,1].forEach(s=>{add(new T.SphereGeometry(.14,7,4,0,Math.PI*2,0,Math.PI*.5),ac,s*.27,1.38,0,undefined,k=>{k.rotation.z=-s*.45;k.scale.set(1,.75,1.05);ac.side=T.DoubleSide;});});   // hombreras de acero
  [rig.elbowL,rig.elbowR].forEach(Ee=>limb([0,-.05,.01],[0,-.17,.03],.065,.059,cu,6,Ee));                                                                                        // brazales de cuero
  add(new T.BoxGeometry(.34,.08,.11),cu,0,.92,0);add(new T.BoxGeometry(.05,.05,.04),ac,0,.92,.06);                                                                                  // cinto con hebilla de acero
  add(new T.BoxGeometry(.13,.17,.045),M('tomo',0x5a4030),-.21,.84,.09,undefined,k=>k.rotation.z=-.1);add(new T.BoxGeometry(.02,.17,.05),ac,-.265,.84,.09,undefined,k=>k.rotation.z=-.1);   // tomo de cuero
  const b=grp(rig.elbowR,0,-.25,.05);rig.arma=b;add(new T.CylinderGeometry(.03,.035,1.8,6),M('baston',0x6a5236),0,.4,0,b);[.15,.55].forEach(y=>add(new T.TorusGeometry(.04,.01,4,8),ac,0,y,0,b,k=>k.rotation.x=Math.PI/2));   // bastón de madera con anillos de acero
  [0,2.09,4.19].forEach(a=>add(new T.ConeGeometry(.02,.16,4),ac,Math.sin(a)*.1,1.5,Math.cos(a)*.1,b,k=>{k.rotation.z=-Math.sin(a)*.4;k.rotation.x=Math.cos(a)*.4;}));   // garra de acero que sujeta el orbe
  rig.orbe=add(new T.IcosahedronGeometry(.085,0),E(M('orbe',0xffe08a),0xffc830,.8),0,1.55,.02,b);
 }
};



const viejo = TT.LPModels.cleric;                              // Martha del pueblo: modelo de lpm_amigos.js
TT.LPModels.cleric = function (fight) {
  if (!fight) return viejo(fight); T = THREE; V = T.Vector3;
  const m = TT.LPModels.base(CFG_MARTHA_B); m.rig.orbe.material.userData.keepEi = true; m.rig.martha = true; return m;
};
})();
// FIN DE ARCHIVO
