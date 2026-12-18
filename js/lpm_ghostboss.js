// Jefe final espectral (diseño propio): EL SEÑOR DE LOS ESPECTROS, rey fantasma coronado con un cetro de orbe. Se registra como TT.LPModels.ghostboss.
// Sin armas de proyectil: su arma (rig.arma) es un cetro con un orbe (rig.orbe) del que sale su magia de área. Usa el constructor de js/lpm_espectro.js (TT.LPGhost). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T;
const G = TT.LPGhost, EE = G.EE, COLE = G.COLE, llamaE = G.llamaE, jironesE = G.jironesE;
const CFG_ES_JEFE={
 col:COLE,kw:1.3,sc:1.5,
 poseL:[[.3,1.36,0],[.44,1.12,-.06],[.31,.95,.07]],
 poseR:[[-.3,1.36,0],[-.42,1.1,.05],[-.4,.86,.09]],
 head(c){const {add,M,p}=c,ar=M('armad',EE.armad,.8,0x1a3a5a,.45),luz=M('luzE',EE.luz,.9,0x5affff,1.1);
  add(new T.SphereGeometry(.14,8,5,Math.PI/2+.7,Math.PI*2-1.4,0,Math.PI*.6),ar,0,1.68,0,p,k=>{k.rotation.x=-.15;k.scale.y=1.1;});
  add(new T.TorusGeometry(.15,.025,4,12),luz,0,1.8,0,p,k=>k.rotation.x=Math.PI/2);                                                          // aro de la corona
  for(let i=0;i<9;i++){const a=i*Math.PI*2/9;add(new T.ConeGeometry(.025,.2+(i%2)*.1,4),luz,Math.sin(a)*.15,1.9+(i%2)*.05,Math.cos(a)*.15,p);}   // corona de llamas
  [-1,1].forEach(s=>add(new T.ConeGeometry(.04,.26,5),ar,s*.13,1.84,0,p,k=>k.rotation.z=-s*.9));},
 body(c){const {add,limb,grp,M,rig}=c,ar=M('armad',EE.armad,.8,0x1a3a5a,.45),luz=M('luzE',EE.luz,.9,0x5affff,1.1),hu=M('nieblaC',EE.niebla,.8,0x3a8aa8,.8);
  [[1.28,.28,.22],[1.05,.26,.16]].forEach(([y,w,hh])=>add(new T.BoxGeometry(w,hh,.05),ar,0,y,.14,undefined,k=>k.rotation.x=.05));llamaE(c,0,1.28,.17,1.7);
  [-1,1].forEach(s=>{add(new T.SphereGeometry(.17,7,4,0,Math.PI*2,0,Math.PI*.5),ar,s*.31,1.38,0,undefined,k=>{k.rotation.z=-s*.45;k.scale.set(1,.75,1.05);});[-1,0,1].forEach(i=>add(new T.ConeGeometry(.03,.18,4),luz,s*.31+i*.07,1.52,i*.04,undefined,k=>k.rotation.z=-s*.5));});
  jironesE(c,.9,.26,12,.6);limb([-.22,1.33,.1],[.22,1.1,.13],.016,.016,luz,4);limb([.22,1.33,.1],[-.22,1.1,.13],.016,.016,luz,4);
  const capa=grp(rig.upper,0,1.4,-.17);rig.capa=capa;add(new T.BoxGeometry(.7,1.1,.03),M('capaE',EE.sombra,.8,0x0a1020,.2),0,-.55,-.02,capa,k=>k.rotation.x=.06);
  [-.25,-.08,.08,.25].forEach((x,i)=>add(new T.ConeGeometry(.09,.35+i%2*.18,3),hu,x,-1.25,-.02,capa,k=>k.rotation.x=Math.PI));
  const b=grp(rig.elbowR,0,-.25,.05);rig.arma=b;add(new T.CylinderGeometry(.028,.034,1.7,6),M('cetro',EE.sombra,.9,0x0a1020,.2),0,.4,0,b);        // cetro con orbe de luz
  add(new T.OctahedronGeometry(.13,0),M('farol',EE.armad,.4,0x2a5a7a,.5),0,1.35,0,b);
  [0,2.1,4.2].forEach(a=>add(new T.ConeGeometry(.014,.18,4),M('guardaE',EE.armad,.8,0x2a5a7a,.6),Math.sin(a)*.09,1.28,Math.cos(a)*.09,b,k=>{k.rotation.z=-Math.sin(a)*.4;k.rotation.x=Math.cos(a)*.4;}));
  rig.orbe=add(new T.IcosahedronGeometry(.08,0),luz,0,1.35,0,b);
 }
};
TT.LPModels.ghostboss = function () { T = THREE; return G.make(CFG_ES_JEFE); };
})();
// FIN DE ARCHIVO
