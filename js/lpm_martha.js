// Martha con ropa de clériga de batalla nivel 1 (diseño del usuario, código original del laboratorio "martha-batalla-nivel1"): toca blanca con diadema solar, túnica marfil con tabardo y sol dorado,
// hombreras, cuello de malla, rosario, tomo sagrado, brazales dorados y bastón con sol de ocho rayos y orbe. Solo en combate (TT.LPModels.cleric(true)); en el pueblo sigue el modelo de lpm_amigos.js.
// rig.arma = bastón (hijo del codo derecho), rig.orbe = orbe que cambia de color según el hechizo (lo mueve js/marthaanim.js). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T, V;
const CFG_MARTHA_B={
 col:{skin:0xdcb08a,hair:0xb8b4ac,shirt:0xcfc6ae,cuff:0xc8a040,top:0xe8e0d0,bot:0xd8d0b8,sock:0xb8a888,boot:0x6a5038,bootC:0x8a6a48,belt:0x7a5a30,gold:0xc8a040,acc:0xc8a040,dark:0x1d1510,lip:0xa8605a},
 kw:1.08,lw:1,aw:1,sc:.98,hipX:.085,
 skirt:[.17,.3,.74,.6],
 poseL:[[.235,1.36,0],[.34,1.1,.04],[.34,.87,.08]],
 poseR:[[-.235,1.36,0],[-.34,1.1,.04],[-.34,.86,.09]],
 head({add,mats,M,p}){
  const h=mats.hair,toca=M('toca',0xf0ead8),oro=M('oro',0xc8a040);toca.side=T.DoubleSide;
  add(new T.SphereGeometry(.15,8,6,Math.PI/2+.62,Math.PI*2-1.24,0,Math.PI*.7),toca,0,1.64,-.015,p,k=>{k.rotation.x=-.18;k.scale.set(1,1.1,1.05);});            // toca blanca abierta por delante
  add(new T.IcosahedronGeometry(.11,0),toca,0,1.56,-.12,p);add(new T.ConeGeometry(.07,.32,6),toca,0,1.42,-.12,p,k=>k.rotation.x=Math.PI);                 // caída de la toca por la espalda
  [-1,1].forEach(s=>add(new T.BoxGeometry(.025,.06,.05),h,s*.1,1.64,.075,p,k=>k.rotation.z=s*.2));                                                      // mechones canosos junto a las sienes
  add(new T.TorusGeometry(.125,.011,4,12),oro,0,1.7,.0,p,k=>{k.rotation.x=Math.PI/2+.12;});add(new T.IcosahedronGeometry(.026,0),M('solFrente',0xffe08a,{}),0,1.715,.125,p);   // diadema con gema solar
 },
 body(c){const {add,limb,grp,M,rig,mats}=c,oro=M('oro',0xc8a040),bl=M('blanco',0xf0ead8),E=(m,col,i=1)=>{m.emissive=new T.Color(col);m.emissiveIntensity=i;return m;};
  add(new T.CylinderGeometry(.226,.185,.46,1,1,true,-.35,.7),mats.top,0,1.115,0,undefined,k=>k.scale.z=.72);add(new T.CylinderGeometry(.185,.215,.07,1,1,true,-.35,.7),mats.top,0,1.395,0,undefined,k=>k.scale.z=.72);   // pechera blanca cerrada
  add(new T.BoxGeometry(.24,.28,.03),bl,0,1.18,.155,undefined,k=>k.rotation.x=.05);add(new T.BoxGeometry(.25,.02,.035),oro,0,1.32,.158,undefined,k=>k.rotation.x=.05);add(new T.BoxGeometry(.25,.02,.035),oro,0,1.04,.152);   // placa pectoral con ribetes de oro
  const sol=(x,y,z,s,p)=>{add(new T.CylinderGeometry(.04*s,.04*s,.012,10),oro,x,y,z,p,k=>k.rotation.x=Math.PI/2);for(let i=0;i<8;i++){const a=i*Math.PI/4;add(new T.ConeGeometry(.012*s,.05*s,4),oro,x+Math.sin(a)*.065*s,y+Math.cos(a)*.065*s,z,p,k=>k.rotation.z=-a);}};   // símbolo solar de 8 rayos
  sol(0,1.18,.178,1.5);add(new T.BoxGeometry(.3,.6,.03),bl,0,.62,.2,undefined,k=>k.rotation.x=-.12);add(new T.BoxGeometry(.3,.02,.034),oro,0,.33,.215,undefined,k=>k.rotation.x=-.12);sol(0,.66,.222,1.2);               // tabardo largo con sol dorado
  add(new T.TorusGeometry(.14,.02,5,12),M('malla',0x9aa0a8),0,1.4,0,undefined,k=>{k.rotation.x=Math.PI/2;k.scale.set(1,.8,1);});                                                                                       // cuello de malla
  [-1,1].forEach(s=>{add(new T.SphereGeometry(.14,7,4,0,Math.PI*2,0,Math.PI*.5),bl,s*.27,1.38,0,undefined,k=>{k.rotation.z=-s*.45;k.scale.set(1,.75,1.05);bl.side=T.DoubleSide;});add(new T.TorusGeometry(.12,.012,4,10,Math.PI),oro,s*.28,1.4,0,undefined,k=>{k.rotation.z=-s*.45+Math.PI;});});   // hombreras blancas con filo dorado
  [rig.elbowL,rig.elbowR].forEach(Ee=>limb([0,-.05,.01],[0,-.17,.03],.065,.059,oro,6,Ee));                                                                                                                              // brazales dorados
  add(new T.BoxGeometry(.34,.08,.11),M('cinto',0x7a5a30),0,.92,0);add(new T.IcosahedronGeometry(.03,0),M('gemaS',0xffe08a,{}),0,.92,.06);
  for(let i=0;i<9;i++)add(new T.IcosahedronGeometry(.016,0),M('rosario',0x8a5a3a),.2+Math.sin(i*.35)*.03,.86-i*.04,.09+Math.cos(i*.35)*.02);                                                                                // rosario al cinto
  add(new T.BoxGeometry(.13,.17,.045),M('tomo',0xe8e0c8),-.21,.84,.09,undefined,k=>k.rotation.z=-.1);add(new T.BoxGeometry(.02,.1,.05),oro,-.21,.84,.115);add(new T.BoxGeometry(.07,.02,.05),oro,-.21,.86,.115);                    // tomo sagrado con cruz
  limb([0,1.43,.09],[0,1.24,.17],.007,.007,oro,4);sol(0,1.2,.175,.6);                                                                                                                                                        // colgante solar
  const b=grp(rig.elbowR,0,-.25,.05);rig.arma=b;add(new T.CylinderGeometry(.03,.035,1.8,6),M('baston',0xb89a6a),0,.4,0,b);[.15,.55].forEach(y=>add(new T.TorusGeometry(.04,.01,4,8),oro,0,y,0,b,k=>k.rotation.x=Math.PI/2));       // bastón claro con anillos dorados
  add(new T.CylinderGeometry(.16,.16,.025,12),oro,0,1.55,0,b,k=>k.rotation.x=Math.PI/2);for(let i=0;i<8;i++){const a=i*Math.PI/4;add(new T.ConeGeometry(.024,.12,4),oro,Math.sin(a)*.2,1.55+Math.cos(a)*.2,0,b,k=>k.rotation.z=-a);}   // sol de ocho rayos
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
