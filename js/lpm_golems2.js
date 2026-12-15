// Ejército de gólems de arena (2/2): arquero, mago y capitán. Usa TT.LPGolem de js/lpm_golem.js. Código original del usuario.
window.TT = window.TT || {};
(function () {
const T = new Proxy({}, { get: (_, k) => THREE[k] });   // THREE se resuelve al construir
const { COLG, hojaG, grp0 } = TT.LPGolem, G = TT.LPGolem;
/* ---------------- ARQUERO GÓLEM: capucha de arena, arco de roca con cuerda de arena y carcaj de dardos de piedra ---------------- */
const CFG_G_ARQUERO={
 col:COLG,kw:1.1,tk:1,sc:1.2,
 poseL:[[.3,1.36,0],[.34,1.25,.25],[.04,1.32,.5]],
 poseR:[[-.3,1.36,0],[-.34,1.18,.22],[0,1.32,.4]],
 head({add,M,p,BX,DO}){const ar=M('arena',0xe8c880,0xffc860,.4);
  [0,1,2,3].forEach(i=>add(new T.ConeGeometry(.045,.22+i%2*.08,4),ar,(i-1.5)*.07,1.52-.03*i,-.15,p,k=>k.rotation.x=2.6));                                           // pañuelo de arena al viento
  add(DO(.1),M('rocaD',0x8a6a48),0,1.76,-.02,p,k=>k.scale.set(1.3,.7,1.2));},
 body(c){const {add,viga,grp,M,rig,mats,BX,DO,ico,goteo}=c,rD=mats.rocaD,ar=mats.arena,ro=mats.roca;
  [-1,0,1].forEach(i=>add(BX(.1,.3,.04),ar,i*.13,.62,.13,undefined,k=>k.rotation.z=i*.1));
  const q=grp(rig.upper,-.2,1.05,-.2);q.rotation.set(-.3,0,.35);add(BX(.12,.36,.12),rD,0,0,0,q);for(let i=0;i<5;i++)add(new T.ConeGeometry(.018,.14,4),ro,-.03+(i%3)*.03,.26,(i>2?.02:-.02),q);   // carcaj con dardos de piedra
  const b=grp(rig.upper,0,1.32,.5);rig.arma=b;add(BX(.06,.16,.06),rD,0,0,0,b);                                                                                              // arco de roca: dos brazos de bloques curvos
  for(const s of [-1,1])for(let i=0;i<5;i++){const y0=s*(.07+i*.075),y1=s*(.07+(i+1)*.075),z0=-.1*Math.pow(i/5,2),z1=-.1*Math.pow((i+1)/5,2);viga([0,y0,z0],[0,y1,z1],.035,i%2?ro:rD,b);}
  const c1=new T.Mesh(new T.BoxGeometry(.01,1,.01),M('cuerdaA',0xe8c880,0xffc860,.7)),c2=c1.clone();b.add(c1,c2);rig.cuerda=[c1,c2];
  const fl=grp(b,0,0,-.1);rig.flecha=fl;add(new T.CylinderGeometry(.012,.012,.6,5),M('astaA',0xd8b878),0,0,.3,fl,k=>k.rotation.x=Math.PI/2);add(new T.ConeGeometry(.03,.09,4),ro,0,0,.64,fl,k=>k.rotation.x=Math.PI/2);   // dardo: asta de arena y punta de roca
  [-1,1].forEach(s=>add(new T.BoxGeometry(.006,.045,.06),ar,0,s*.02,.04,fl));
 }
};

/* ---------------- MAGO GÓLEM (invocador de tormentas): piedras que orbitan, reloj de arena gigante en el bastón y faldón de arena ---------------- */
const CFG_G_MAGO={
 col:COLG,kw:1,tk:.9,sc:1.25,
 poseL:[[.3,1.36,0],[.4,1.1,.04],[.4,.87,.08]],
 poseR:[[-.3,1.36,0],[-.4,1.1,.04],[-.4,.86,.09]],
 head({add,M,p,BX,DO}){const ro=M('rocaD',0x8a6a48),ar=M('arena',0xe8c880,0xffc860,.5);
  [-2,-1,0,1,2].forEach(i=>add(new T.ConeGeometry(.04,.2-Math.abs(i)*.03,4),ro,i*.06,1.8,0,p));                                                                             // corona de rocas
  [-1,1].forEach(s=>add(DO(.05),ar,s*.2,1.78,0,p));},
 body(c){const {add,viga,grp,M,rig,mats,BX,DO,ico,goteo}=c,ro=mats.roca,rD=mats.rocaD,ar=mats.arena;
  for(let i=0;i<10;i++){const a=i*Math.PI*2/10;add(new T.ConeGeometry(.06,.28+(i%3)*.08,4),ar,Math.sin(a)*.26,.52,Math.cos(a)*.22,undefined,k=>k.rotation.x=Math.PI);}add(new T.CylinderGeometry(.18,.28,.05,10),rD,0,.74,0,undefined,k=>k.scale.z=.85);   // faldón de arena en tiras
  const orb=grp(rig.upper,0,1.2,0);rig.orbita=orb;for(let i=0;i<5;i++){const a=i*Math.PI*2/5;add(DO(.09+.02*(i%2)),i%2?ro:rD,Math.sin(a)*.62,(i%3-1)*.14,Math.cos(a)*.62,orb);}             // piedras que orbitan
  add(new T.TorusGeometry(.62,.012,4,24),ar,0,0,0,orb,k=>k.rotation.x=Math.PI/2);
  const b=grp(rig.elbowR,0,-.25,.05);rig.arma=b;add(BX(.06,1.9,.06),rD,0,.45,0,b);                                                                                           // bastón con reloj de arena gigante
  const hg=grp(b,0,1.5,0);add(BX(.26,.03,.26),ro,0,.24,0,hg);add(BX(.26,.03,.26),ro,0,-.24,0,hg);[-1,1].forEach(s=>[-1,1].forEach(t=>add(BX(.02,.48,.02),rD,s*.11,0,t*.11,hg)));
  add(new T.ConeGeometry(.1,.22,6),M('sandHG',0xffc860,0xffc860,1.1),0,.12,0,hg,k=>k.rotation.x=Math.PI);add(new T.ConeGeometry(.1,.22,6),M('sandHG2',0xffc860,0xffc860,1.1),0,-.12,0,hg);
  rig.orbe=add(ico(.045),M('orbe',0xffe0a0,0xffc860,1.2),0,0,0,hg);
 }
};

/* ---------------- CAPITÁN GÓLEM (coloso de dunas): corona de rocas, hombros colosales, capa de arena y gran martillo de arenisca ---------------- */
const CFG_G_CAPITAN={
 col:COLG,kw:1.45,tk:1.45,sc:1.6,
 poseL:[[.45,1.36,0],[.62,1.12,-.06],[.46,.95,.07]],
 poseR:[[-.45,1.36,0],[-.62,1.1,.05],[-.6,.86,.09]],
 head({add,M,p,BX,DO}){const ro=M('rocaD',0x8a6a48);
  for(let i=-3;i<=3;i++)add(new T.ConeGeometry(.035,.2-Math.abs(i)*.03,4),ro,i*.05,1.83,0,p);add(BX(.32,.05,.28),ro,0,1.76,0,p);                                                // corona de rocas
  [-1,1].forEach(s=>add(new T.ConeGeometry(.05,.3,5),ro,s*.17,1.78,0,p,k=>k.rotation.z=-s*.9));},
 body(c){const {add,viga,grp,M,rig,mats,BX,DO,ico,goteo}=c,ro=mats.roca,rD=mats.rocaD,ar=mats.arena;
  [-1,1].forEach(s=>{add(DO(.22),ro,s*.52,1.46,0,undefined,k=>k.scale.set(1.2,.8,1.1));[-1,0,1].forEach(i=>add(new T.ConeGeometry(.045,.2,4),rD,s*.52+i*.1,1.66,i*.06,undefined,k=>k.rotation.z=-s*.4));});   // hombros colosales con púas
  add(BX(.5,.1,.34),rD,0,.8,0);[-2,-1,0,1,2].forEach(i=>add(BX(.1,.45+Math.abs(i)*.02,.04),ar,i*.12,.54,.16,undefined,k=>k.rotation.z=i*.06));                                 // faja y faldón de arena
  const capa=grp(rig.upper,0,1.45,-.24);rig.capa=capa;add(BX(.7,1.1,.05),M('capaA',0xe8c880,0xffc860,.35),0,-.55,0,capa,k=>k.rotation.x=.06);[-.25,0,.25].forEach((x,i)=>add(new T.ConeGeometry(.1,.3+i%2*.15,4),ar,x,-1.2,0,capa,k=>k.rotation.x=Math.PI));   // capa de arena
  rig.arma=grp(rig.elbowR,0,-.25,.05);const m=rig.arma;add(BX(.075,1.45,.075),rD,0,-.52,0,m);add(BX(.5,.34,.34),ro,0,-1.22,0,m);add(BX(.44,.04,.28),M('filoM',0xffc860,0xffc860,.9),0,-1.22,.19,m);   // martillo de dos manos
  [-1,1].forEach(s=>add(new T.ConeGeometry(.08,.2,5),rD,s*.3,-1.22,0,m,k=>k.rotation.z=-s*Math.PI/2));add(DO(.06),ar,0,.1,0,m);
 }
};


TT.LPModels.golemarcher = function () { return G.make(CFG_G_ARQUERO); };
TT.LPModels.golemmage = function () { return G.make(CFG_G_MAGO); };
TT.LPModels.golemcaptain = function () { return G.make(CFG_G_CAPITAN); };
})();
// FIN DE ARCHIVO
