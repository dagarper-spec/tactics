// Jefe final de los gólems (diseño propio): ZAHAR, el Coloso eterno. Se registra como TT.LPModels.golemboss.
// Coloso de roca con corona de púas, núcleo dorado brillante en el pecho, fragmentos de roca flotando y un martillo rúnico de dos manos en rig.arma. Usa TT.LPGolem de js/lpm_golem.js. Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
const T = new Proxy({}, { get: (_, k) => THREE[k] });   // THREE se resuelve al construir
const { COLG } = TT.LPGolem, G = TT.LPGolem;
const CFG_G_JEFE={
 col:COLG,kw:1.5,tk:1.5,sc:1.65,
 poseL:[[.45,1.36,0],[.62,1.12,-.06],[.46,.95,.07]],
 poseR:[[-.45,1.36,0],[-.62,1.1,.05],[-.6,.86,.09]],
 head({add,M,p,BX,DO}){const ro=M('rocaD',0x8a6a48),oro=M('oroJ',0xffc860,0xffc860,.9);
  for(let i=-4;i<=4;i++)add(new T.ConeGeometry(.04,.3-Math.abs(i)*.03,4),ro,i*.05,1.88,0,p);add(BX(.34,.06,.3),ro,0,1.78,0,p);add(BX(.1,.04,.02),oro,0,1.78,.16,p);   // corona alta de rocas con gema
  [-1,1].forEach(s=>add(new T.ConeGeometry(.06,.4,5),ro,s*.18,1.8,0,p,k=>k.rotation.z=-s*.9));},
 body(c){const {add,grp,M,rig,mats,BX,DO}=c,ro=mats.roca,rD=mats.rocaD,ar=mats.arena,oro=M('oroJ',0xffc860,0xffc860,.9);
  [-1,1].forEach(s=>{add(DO(.25),ro,s*.56,1.48,0,undefined,k=>k.scale.set(1.2,.8,1.1));[-1,0,1].forEach(i=>add(new T.ConeGeometry(.05,.26,4),rD,s*.56+i*.11,1.7,i*.06,undefined,k=>k.rotation.z=-s*.4));});
  add(DO(.12),oro,0,1.2,.2,undefined,k=>k.scale.set(1,1,.6));add(new T.TorusGeometry(.17,.025,4,10),oro,0,1.2,.2);                                                                 // núcleo dorado
  add(BX(.55,.1,.36),rD,0,.8,0);[-2,-1,0,1,2].forEach(i=>add(BX(.1,.45+Math.abs(i)*.02,.04),ar,i*.12,.54,.17,undefined,k=>k.rotation.z=i*.06));
  const capa=grp(rig.upper,0,1.45,-.26);rig.capa=capa;add(BX(.75,1.2,.05),M('capaA',0xe8c880,0xffc860,.35),0,-.6,0,capa,k=>k.rotation.x=.06);[-.27,0,.27].forEach((x,i)=>add(new T.ConeGeometry(.11,.35+i%2*.15,4),ar,x,-1.3,0,capa,k=>k.rotation.x=Math.PI));
  [[-.75,2.05,.1],[.8,1.9,-.1],[-.55,2.35,-.1],[.55,2.3,.15]].forEach(([x,y,z],i)=>add(new T.OctahedronGeometry(.1+i%2*.04,0),rD,x,y,z,undefined,k=>k.rotation.set(i,i*2,0)));   // fragmentos de roca flotando
  rig.arma=grp(rig.elbowR,0,-.25,.05);const m=rig.arma;add(BX(.085,1.6,.085),rD,0,-.58,0,m);add(BX(.62,.42,.42),ro,0,-1.34,0,m);add(BX(.52,.05,.3),oro,0,-1.34,.22,m);   // martillo rúnico de dos manos
  [-1,1].forEach(s=>add(new T.ConeGeometry(.1,.26,5),rD,s*.38,-1.34,0,m,k=>k.rotation.z=-s*Math.PI/2));add(DO(.07),oro,0,.1,0,m);
 }
};
TT.LPModels.golemboss = function () { return G.make(CFG_G_JEFE); };
})();
// FIN DE ARCHIVO
