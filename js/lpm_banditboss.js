// Jefe del primer nivel (diseño propio): BROGAN, cabecilla de los bandidos. Se registra como TT.LPModels.banditboss.
// Bandana roja, pieles sobre los hombros, cinturón de cuchillos y un hacha de doble filo en rig.arma. Usa el constructor humano (TT.LPModels.base) y piezas de js/lpm_ejercito.js. Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T;
const A = TT.LPArmy, EJ = A.EJ, grp0 = A.grp0;
const CFG_BANDIDO={
 col:{skin:0xb07a58,hair:0x1a120e,shirt:0x5a3a2a,cuff:0x2a1c16,top:0x6a4a32,bot:0x3a2c22,boot:0x2a1c14,bootC:0x3a281c,belt:0x2a1a12,gold:0xb8a058,acc:EJ.hueso,dark:0x1d1510},
 kw:1.4,lw:1.15,aw:1.3,sc:1.25,hipX:.11,
 poseL:[[.3,1.36,0],[.44,1.12,-.06],[.31,.95,.07]],
 poseR:[[-.3,1.36,0],[-.42,1.1,.05],[-.4,.86,.09]],
 head({add,mats,M,p}){
  const ro=M('bandana',0xa02828),h=mats.hair;
  add(new T.SphereGeometry(.15,8,5,0,Math.PI*2,0,Math.PI*.45),ro,0,1.66,0,p,k=>{k.rotation.x=-.15;k.scale.y=1.05;});
  add(new T.BoxGeometry(.05,.03,.2),ro,0,1.64,-.19,p,k=>k.rotation.x=.5);add(new T.BoxGeometry(.04,.03,.16),ro,.06,1.62,-.18,p,k=>{k.rotation.x=.7;k.rotation.z=.4;});   // nudo con colas
  add(new T.BoxGeometry(.16,.07,.02),h,0,1.585,.13,p);add(new T.ConeGeometry(.05,.12,4),h,0,1.53,.12,p,k=>k.rotation.x=Math.PI);       // barba
  add(new T.BoxGeometry(.01,.07,.006),M('cicatriz',0x7a3a30),-.065,1.62,.128,p,k=>k.rotation.z=-.5);
 },
 body(c){const {add,limb,M,rig,mats}=c,fe=M('hierro',EJ.hierro),cu=M('cuero',EJ.cuero),piel=M('piel',0x6a5238);
  [-1,1].forEach(s=>{add(new T.SphereGeometry(.17,7,4,0,Math.PI*2,0,Math.PI*.55),piel,s*.3,1.4,0,undefined,k=>{k.rotation.z=-s*.4;k.scale.set(1.1,.8,1.1);});});
  add(new T.BoxGeometry(.5,.08,.2),cu,0,1.42,0,undefined,k=>k.scale.y=1);
  add(new T.BoxGeometry(.34,.09,.2),cu,0,.93,0);[-.12,0,.12].forEach(x=>add(new T.BoxGeometry(.02,.1,.01),fe,x,.86,.12,undefined,k=>k.rotation.z=.3));   // cuchillos al cinto
  limb([-.2,1.38,.1],[.2,1.1,.14],.018,.018,cu,4);
  const capa=grp0(rig.upper,0,1.42,-.17);rig.capa=capa;add(new T.BoxGeometry(.7,.8,.03),M('capaB',0x4a2a22),0,-.4,-.02,capa,k=>k.rotation.x=.06);
  const b=grp0(rig.elbowR,0,-.25,.05);rig.arma=b;add(new T.CylinderGeometry(.028,.03,1.3,6),M('mango',0x3a2a1a),0,-.4,0,b);                       // hacha de doble filo
  [-1,1].forEach(s=>{add(new T.BoxGeometry(.04,.34,.3),M('acero',EJ.hierroC),0,-.98,s*.15,b);add(new T.ConeGeometry(.17,.14,4),M('acero',EJ.hierroC),0,-.98,s*.34,b,k=>k.rotation.x=s*Math.PI/2);});
  add(new T.ConeGeometry(.03,.14,4),fe,0,.3,0,b);
 }
};
TT.LPModels.banditboss = function () { T = THREE; A.init(); return TT.LPModels.base(CFG_BANDIDO); };
})();
// FIN DE ARCHIVO
