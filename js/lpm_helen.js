// Helen con ropa de maga de batalla nivel 1 (diseño del usuario, código original del laboratorio "helen-batalla-nivel1"), SIN el sombrero de pico: túnica morada con corpiño y cordones dorados,
// mantón, hombrera con gema, brazales rúnicos, cinto con frascos y grimorio, y bastón con garra de cristal y orbe. Solo en combate (TT.LPModels.mage(true)); en el pueblo sigue el modelo de lpm_lia.js.
// rig.arma = bastón (hijo del codo derecho), rig.orbe = orbe que cambia de color según el hechizo (lo mueve js/helenanim.js). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T, V;
const CFG_HELEN_B={
 col:{skin:0xf0c8a8,hair:0xb5532a,shirt:0x3a2a4a,cuff:0xb08d3c,top:0x5a3a6a,bot:0x3a2a4a,sock:0x2a1f3a,boot:0x3a2a22,bootC:0x5a4030,belt:0x3a2a1c,gold:0xb08d3c,acc:0xb08d3c,dark:0x1d1510,lip:0xc0645e},
 kw:.98,lw:.92,aw:.97,sc:1,hipX:.08,
 skirt:[.17,.3,.74,.6],
 poseL:[[.215,1.36,0],[.31,1.1,.04],[.31,.87,.08]],
 poseR:[[-.215,1.36,0],[-.31,1.1,.04],[-.31,.86,.09]],     // sujeta el bastón
 head({add,mats,M,p}){
  const h=mats.hair,gl=M('gafas',0x4a3a20),oro=M('oro',0xb08d3c);
  add(new T.SphereGeometry(.137,7,5,0,Math.PI*2,0,Math.PI*.56),h,0,1.625,-.02,p,k=>{k.rotation.x=-.62;k.scale.y=1.08;});
  for(let i=0;i<6;i++){const a=-1.1+i*.44;add(new T.ConeGeometry(.032,.08,4),h,Math.sin(a)*.1,1.69+Math.cos(a)*.015,Math.cos(a)*.085,p,k=>k.rotation.set(Math.cos(a)*.7,0,-Math.sin(a)*.7));}
  [-1,1].forEach(s=>add(new T.ConeGeometry(.04,.14,4),h,s*.118,1.56,.02,p,k=>{k.rotation.x=Math.PI;k.rotation.z=-s*.08;}));
  for(let i=0;i<5;i++)add(new T.IcosahedronGeometry(.04-i*.004,0),h,.12+i*.004*(i%2?1:-1),1.5-i*.06,.07,p,k=>k.scale.set(1,1.3,1));add(new T.BoxGeometry(.04,.03,.04),oro,.12,1.2,.07,p);   // trenza al hombro
  [-1,1].forEach(s=>add(new T.TorusGeometry(.03,.004,4,8),gl,s*.047,1.628,.127,p));add(new T.BoxGeometry(.02,.005,.005),gl,0,1.632,.127,p);},                                         // gafas redondas
 body(c){const {add,limb,grp,M,rig,mats}=c,oro=M('oro',0xb08d3c),mor=M('manto',0x3a2a5a),E=(m,col,i=1)=>{m.emissive=new T.Color(col);m.emissiveIntensity=i;return m;},   // E: añade brillo propio a un material
   rune=E(M('runa',0x8ad8ff),0x4ab8ff,1),vid=(n,col)=>E(M(n,col),col,.4),gema=E(M('gema',0xc0392b),0x8a1a10,.6);
  add(new T.CylinderGeometry(.226,.185,.46,1,1,true,-.35,.7),mats.top,0,1.115,0,undefined,k=>k.scale.z=.72);add(new T.CylinderGeometry(.185,.215,.07,1,1,true,-.35,.7),mats.top,0,1.395,0,undefined,k=>k.scale.z=.72);   // corpiño cerrado
  [1.32,1.24,1.16,1.08].forEach((y,i)=>{add(new T.BoxGeometry(.1,.01,.01),oro,0,y,.152-(1.32-y)*.05,undefined,k=>k.rotation.z=i%2?.5:-.5);});                                                                  // cordones dorados
  add(new T.IcosahedronGeometry(.16,0),mor,0,1.38,-.01,undefined,k=>k.scale.set(1.9,.5,1.2));                                                                                                      // mantón
  add(new T.SphereGeometry(.12,7,4,0,Math.PI*2,0,Math.PI*.5),oro,.24,1.375,0,undefined,k=>{k.rotation.z=-.45;k.scale.set(1,.75,1.05);oro.side=T.DoubleSide;});add(new T.IcosahedronGeometry(.032,0),gema,.27,1.43,.04);   // hombrera con gema
  [rig.elbowL,rig.elbowR].forEach(E=>{limb([0,-.05,.01],[0,-.17,.03],.063,.057,oro,6,E);[0,1].forEach(i=>add(new T.BoxGeometry(.012,.03,.012),rune,0,-.08-i*.05,.06,E));});                                    // brazales rúnicos
  add(new T.CylinderGeometry(.3,.3,.03,10),oro,0,.325,0,undefined,k=>k.scale.z=.85);add(new T.BoxGeometry(.32,.07,.1),M('cinto',0x3a2a1c),0,.92,0);add(new T.IcosahedronGeometry(.03,0),gema,0,.92,.06);   // ribete, cinto y gema
  [[.2,0xc0392b],[.245,0x3a7ad8],[.29,0x4ab04a]].forEach(([x,col],i)=>{add(new T.CylinderGeometry(.022,.022,.08,6),vid('vial'+i,col),x-.02,.86,.1);add(new T.CylinderGeometry(.012,.012,.02,5),M('corcho',0x8a6a4a),x-.02,.91,.1);});   // frascos de poción
  add(new T.BoxGeometry(.12,.16,.04),M('grimorio',0x4a2a1a),-.2,.85,.1,undefined,k=>k.rotation.z=-.1);add(new T.BoxGeometry(.02,.05,.045),oro,-.2,.85,.12);                                                       // grimorio
  const b=grp(rig.elbowR,0,-.25,.05);rig.arma=b;add(new T.CylinderGeometry(.03,.035,1.8,6),M('baston',0x3a2418),0,.4,0,b);[.1,.5,.9].forEach(y=>add(new T.TorusGeometry(.04,.01,4,8),oro,0,y,0,b,k=>k.rotation.x=Math.PI/2));   // bastón con anillos dorados
  [0,1.57,3.14,4.71].forEach(a=>add(new T.ConeGeometry(.012,.2,4),(()=>{const g=M('garra',0xcfe8ff);g.transparent=true;g.opacity=.85;return g;})(),Math.sin(a)*.07,1.45,Math.cos(a)*.07,b,k=>{k.rotation.z=-Math.sin(a)*.35;k.rotation.x=Math.cos(a)*.35;}));   // garra de cristal
  [rune,gema].forEach(m=>m.userData.keepEi=true);mats.vial0.userData.keepEi=mats.vial1.userData.keepEi=mats.vial2.userData.keepEi=true;
  rig.orbe=add(new T.IcosahedronGeometry(.09,0),E(M('orbe',0x8ad8ff),0x4ab8ff,.8),0,1.55,0,b);rig.orbe.material.userData.keepEi=true;rig.helen=true;
 }
};

const viejo = TT.LPModels.mage;                                // Helen del pueblo: modelo de lpm_lia.js
TT.LPModels.mage = function (fight) { if (!fight) return viejo(fight); T = THREE; V = T.Vector3; return TT.LPModels.base(CFG_HELEN_B); };
})();
// FIN DE ARCHIVO
