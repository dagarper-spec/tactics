// Súper jefe final (diseño propio a partir de la escena inicial): MALAKOR, el Cronomante de Ceniza. Se registra como TT.LPModels.malakor.
// Túnica negra con capucha de vacío y ojos de ascua, halo de reloj roto a la espalda (rig.capa), fragmentos de ceniza flotando y bastón con reloj de arena (rig.arma, rig.orbe). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T;
const A = TT.LPArmy, EJ = A.EJ, grp0 = A.grp0, emblema = A.emblema;
const CFG_MALAKOR={
 col:{skin:0x2a2630,hair:0x77747a,shirt:0x2a2830,cuff:0x1a1820,top:0x3a3844,bot:0x2a2832,sock:0x1a1820,boot:0x1a1418,bootC:0x2a2024,belt:EJ.cuero,gold:0xc8a050,acc:EJ.ceniza,dark:0x100c10},
 kw:1.1,lw:.9,aw:1,sc:1.6,hipX:.08,
 skirt:[.19,.34,.8,.65],
 poseL:[[.235,1.36,0],[.34,1.1,.04],[.34,.87,.08]],
 poseR:[[-.235,1.36,0],[-.34,1.1,.04],[-.34,.86,.09]],
 head({add,mats,M,p}){
  const ca=M('capucha',0x3a3844);ca.side=T.DoubleSide;
  add(new T.SphereGeometry(.17,8,6,Math.PI/2+.5,Math.PI*2-1.0,0,Math.PI*.75),ca,0,1.64,-.02,p,k=>{k.rotation.x=-.2;k.scale.set(1,1.2,1.05);});
  add(new T.IcosahedronGeometry(.12,0),ca,0,1.58,-.14,p);add(new T.IcosahedronGeometry(.1,0),M('vacio',0x050505),0,1.6,.07,p,k=>k.scale.set(1,1.1,.6));      // rostro de vacío
  [-1,1].forEach(s=>add(new T.IcosahedronGeometry(.02,0),M('ojo',0xff7a1c,0xff5a14,1.2),s*.05,1.62,.125,p));
  for(let i=0;i<5;i++)add(new T.ConeGeometry(.03,.16+(i%2)*.06,4),M('picoC',0x77747a),(i-2)*.06,1.86-Math.abs(i-2)*.02,0,p);   // corona de esquirlas
 },
 body(c){const {add,limb,M,rig,mats}=c,cu=M('cuero',EJ.cuero),fe=M('hierro',EJ.hierro),ceniza=M('ceniza',0x77747a),brasa=M('brasa',0xff6a1c,0xff5a14,1);
  add(new T.BoxGeometry(.32,.1,.03),M('faja',EJ.cuero),0,.9,.15,undefined,k=>k.rotation.x=-.04);emblema(c,0,1.2,.15,1.4);
  [-1,1].forEach(s=>add(new T.IcosahedronGeometry(.15,0),M('manto',0x2a2832),s*.28,1.4,0,undefined,k=>k.scale.set(1.2,.7,1.2)));
  add(new T.CylinderGeometry(.32,.32,.03,10),M('dobladillo',0xc8a050),0,.31,0,undefined,k=>k.scale.z=.85);
  const capa=grp0(rig.upper,0,1.5,-.2);rig.capa=capa;add(new T.BoxGeometry(.6,1.0,.03),M('capaM',0x1a1820),0,-.5,-.02,capa,k=>k.rotation.x=.06);
  const halo=grp0(rig.upper,0,1.75,-.55);add(new T.TorusGeometry(.6,.03,4,18),brasa,0,0,0,halo);                                                          // halo: reloj roto
  for(let i=0;i<12;i++){const a=i*Math.PI/6;add(new T.BoxGeometry(.03,i%3?.07:.13,.02),brasa,Math.sin(a)*.5,Math.cos(a)*.5,0,halo,k=>k.rotation.z=-a);}
  add(new T.BoxGeometry(.025,.3,.02),brasa,0,.15,0,halo);add(new T.BoxGeometry(.02,.22,.02),brasa,.08,-.04,0,halo,k=>k.rotation.z=-1.9);
  [[-.6,2.0,.1],[.65,1.8,-.1],[-.5,2.3,0],[.45,2.35,.2],[.7,1.3,.2],[-.7,1.2,0]].forEach(([x,y,z],i)=>add(new T.IcosahedronGeometry(.07+i%3*.03,0),ceniza,x,y,z,undefined,k=>k.rotation.set(i,i*2,0)));   // ceniza flotando
  const b=grp0(rig.elbowR,0,-.25,.05);rig.arma=b;add(new T.CylinderGeometry(.03,.035,2,6),M('baston',0x3a2a1a),0,.5,0,b);
  add(new T.TorusGeometry(.07,.015,4,8),fe,0,1.4,0,b,k=>k.rotation.x=Math.PI/2);
  add(new T.ConeGeometry(.07,.12,5),ceniza,0,1.52,0,b);add(new T.ConeGeometry(.07,.12,5),ceniza,0,1.64,0,b,k=>k.rotation.x=Math.PI);                  // reloj de arena
  rig.orbe=add(new T.IcosahedronGeometry(.09,0),brasa,0,1.8,0,b);
 }
};
TT.LPModels.malakor = function () { T = THREE; A.init(); return TT.LPModels.base(CFG_MALAKOR); };
})();
// FIN DE ARCHIVO
