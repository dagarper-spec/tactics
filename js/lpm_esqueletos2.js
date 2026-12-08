// Ejército de esqueletos (enemigos del usuario, código original): SOLDADO, ARQUERO, MAGO (nigromante) y CAPITÁN. Se registran como TT.LPModels.skelsoldier / skelarcher / skelmage / skelcaptain.
// Todos guardan su arma en rig.arma; el arquero también rig.cuerda y rig.flecha. Usa el constructor de js/lpm_esqueleto.js (TT.LPSkel). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T;
const S = TT.LPSkel, ES = S.ES, COL = S.COL, grp0 = S.grp0, sigilo = S.sigilo, espadaOx = S.espadaOx, harapo = S.harapo;
/* ---------------- SOLDADO ESQUELETO: casco agrietado, hombrera oxidada, espada con muescas y escudo de tablones ---------------- */
const CFG_E_SOLDADO={
 col:COL,tk:1,kw:1.05,
 poseL:[[.245,1.36,0],[.36,1.15,.1],[.25,1.02,.3]],
 poseR:[[-.245,1.36,0],[-.34,1.1,.04],[-.34,.86,.09]],
 head({add,M,p}){
  const ox=M('casco',ES.oxido);
  add(new T.SphereGeometry(.125,8,5,0,Math.PI*2,0,Math.PI*.5),ox,0,1.69,0,p,k=>{k.rotation.x=-.2;k.scale.y=1.05;});
  add(new T.BoxGeometry(.016,.09,.012),ox,0,1.64,.118,p);add(new T.BoxGeometry(.012,.07,.1),M('grieta',0x1a1410),.04,1.76,0,p,k=>k.rotation.z=.5);   // protector nasal y grieta
  add(new T.BoxGeometry(.018,.07,.08),ox,.115,1.6,.02,p);                                                                                         // carrillera (la otra se perdió)
 },
 body(c){const {add,limb,grp,M,rig}=c,ox=M('oxido',ES.oxido),oxC=M('oxidoC',ES.oxidoC);
  add(new T.SphereGeometry(.115,7,4,0,Math.PI*2,0,Math.PI*.5),ox,-.25,1.38,0,undefined,k=>{k.rotation.z=.45;k.scale.set(1,.75,1.05);ox.side=T.DoubleSide;});      // una hombrera oxidada
  add(new T.BoxGeometry(.34,.07,.1),M('cinto',0x2a2018),0,.9,0);add(new T.BoxGeometry(.05,.05,.02),oxC,0,.9,.055);
  [[-.08,.55,.1],[.06,.6,.09],[.17,.5,.07]].forEach(([x,y,h])=>harapo(c,x,y+.15,.07,.08,h*3,x*.5));harapo(c,0,.56,-.07,.2,.4);                                    // taparrabos
  limb([-.1,1.35,.09],[.12,.95,.1],.012,.012,M('cuero',0x3a2a22),4);                                                                                           // correa del pecho
  rig.arma=grp(rig.elbowR,0,-.25,.05);espadaOx(c,rig.arma);
  const es=grp(rig.elbowL,-.02,-.1,.2);rig.escudo=es;add(new T.CylinderGeometry(.2,.2,.03,10),M('tablon',ES.madera),0,0,0,es,k=>k.rotation.x=Math.PI/2);                // escudo de tablones
  add(new T.TorusGeometry(.2,.016,5,10),ox,0,0,.01,es);add(new T.SphereGeometry(.05,6,3,0,Math.PI*2,0,Math.PI/2),oxC,0,0,.016,es,k=>k.rotation.x=Math.PI/2);sigilo(c,0,.09,.022,1,es);
  [-.06,.06].forEach(x=>add(new T.BoxGeometry(.008,.36,.004),M('junta',0x2a2018),x,0,.018,es));
 }
};

/* ---------------- ARQUERO ESQUELETO: capucha rasgada, carcaj lleno de flechas y arco de hueso con cuerda ---------------- */
const CFG_E_ARQUERO={
 col:COL,tk:.92,kw:1,
 poseL:[[.235,1.36,0],[.3,1.25,.25],[.02,1.32,.5]],       // brazo del arco, extendido
 poseR:[[-.235,1.36,0],[-.3,1.18,.22],[0,1.32,.4]],       // mano en la cuerda
 head({add,M,p}){
  const tr=M('capucha',ES.trapo);tr.side=T.DoubleSide;
  add(new T.SphereGeometry(.128,8,6,Math.PI/2+.6,Math.PI*2-1.2,0,Math.PI*.7),tr,0,1.655,-.015,p,k=>{k.rotation.x=-.2;k.scale.set(1,1.1,1.05);});               // capucha abierta por delante
  add(new T.ConeGeometry(.04,.14,4),tr,0,1.52,-.12,p,k=>k.rotation.x=2.9);add(new T.IcosahedronGeometry(.07,0),tr,0,1.58,-.1,p);
 },
 body(c){const {add,limb,grp,M,rig}=c,cu=M('cuero',0x3a2a22),mad=M('madera',ES.madera),vir=M('flecha',0x8a7a5a);
  harapo(c,0,.5,.07,.28,.4);harapo(c,-.1,.55,-.06,.12,.35,.1);limb([.14,1.37,.07],[-.14,.98,.09],.014,.014,cu,4);                                          // taparrabos y bandolera
  const q=grp(rig.upper,-.16,1.05,-.15);q.rotation.set(-.3,0,.35);add(new T.CylinderGeometry(.055,.05,.4,7),cu,0,0,0,q);                                     // carcaj con flechas
  for(let i=0;i<6;i++){const a=i*1.05;add(new T.CylinderGeometry(.006,.006,.2,4),vir,Math.sin(a)*.025,.27,Math.cos(a)*.025,q);add(new T.BoxGeometry(.03,.05,.004),M('pluma',ES.verde),Math.sin(a)*.025,.36,Math.cos(a)*.025,q);}
  // arco de hueso: dos brazos curvos hechos con segmentos, empuñadura central y cuerda (se tensa con la animación)
  const b=grp(rig.upper,0,1.32,.5);rig.arma=b;add(new T.CylinderGeometry(.02,.02,.14,6),cu,0,0,0,b);
  for(const s of [-1,1])for(let i=0;i<5;i++){const y0=s*(.07+i*.075),y1=s*(.07+(i+1)*.075),z0=-.1*Math.pow((i)/5,2),z1=-.1*Math.pow((i+1)/5,2);limb([0,y0,z0],[0,y1,z1],.014,.012,M('arco',ES.hueso),5,b);}
  const cu1=new T.Mesh(new T.BoxGeometry(.006,1,.006),M('cuerda',0xe8e0c8)),cu2=cu1.clone();cu1.userData.keep=cu2.userData.keep=true;b.add(cu1,cu2);rig.cuerda=[cu1,cu2];
  const fl=grp(b,0,0,-.1);rig.flecha=fl;add(new T.CylinderGeometry(.007,.007,.6,5),vir,0,0,.3,fl,k=>k.rotation.x=Math.PI/2);add(new T.ConeGeometry(.016,.05,4),M('punta',ES.oxidoC),0,0,.62,fl,k=>k.rotation.x=Math.PI/2);
  [-1,1].forEach(s=>add(new T.BoxGeometry(.004,.035,.05),M('pluma',ES.verde),0,s*.012,.05,fl));
 }
};

/* ---------------- MAGO ESQUELETO (nigromante): túnica hecha jirones, capucha, collar de huesos y bastón con calavera ---------------- */
const CFG_E_MAGO={
 col:COL,tk:.9,kw:1,
 poseL:[[.235,1.36,0],[.34,1.1,.04],[.34,.87,.08]],
 poseR:[[-.235,1.36,0],[-.34,1.1,.04],[-.34,.86,.09]],
 head({add,M,mats,p}){
  const tr=M('capucha',ES.trapoD);tr.side=T.DoubleSide;
  add(new T.SphereGeometry(.14,8,6,Math.PI/2+.55,Math.PI*2-1.1,0,Math.PI*.72),tr,0,1.655,-.015,p,k=>{k.rotation.x=-.2;k.scale.set(1,1.1,1.05);});
  add(new T.IcosahedronGeometry(.1,0),tr,0,1.58,-.12,p);add(new T.CylinderGeometry(.085,.11,.1,8),tr,0,1.46,0,p);
  [-1,1].forEach(s=>add(new T.ConeGeometry(.018,.1,4),M('cuerno',ES.hueso),s*.1,1.76,.0,p,k=>k.rotation.z=-s*.5));                                          // pequeños cuernos
 },
 body(c){const {add,limb,grp,M,rig}=c,tr=M('tunica',ES.trapo),trD=M('mantoD',ES.trapoD),hu=M('hueso2',ES.hueso);tr.side=T.DoubleSide;
  add(new T.CylinderGeometry(.17,.3,.74,9,1,true),tr,0,.6,0,undefined,k=>k.scale.z=.85);                                                                  // túnica (abierta, se ven los huesos por dentro)
  for(let i=0;i<9;i++){const a=i*Math.PI*2/9;add(new T.ConeGeometry(.045,.1+(i%3)*.04,3),tr,Math.sin(a)*.29,.2,Math.cos(a)*.29*.85,undefined,k=>k.rotation.x=Math.PI);}   // bajo rasgado
  add(new T.IcosahedronGeometry(.16,0),trD,0,1.38,-.01,undefined,k=>k.scale.set(1.8,.5,1.2));                                                              // manto sobre los hombros
  add(new T.BoxGeometry(.3,.08,.1),M('cinto',0x2a2018),0,.92,0);for(let i=0;i<5;i++)add(new T.IcosahedronGeometry(.02,0),hu,-.1+i*.05,1.34,.1);          // cinto y collar de huesecillos
  sigilo(c,0,1.24,.09,1.1);
  const b=grp(rig.elbowR,0,-.25,.05);rig.arma=b;add(new T.CylinderGeometry(.025,.03,1.9,6),M('baston',0x2a2018),0,.45,0,b);                                // bastón con calavera y llama espectral
  add(new T.IcosahedronGeometry(.065,0),hu,0,1.5,0,b,k=>k.scale.set(1,1.05,1.1));[-1,1].forEach(s=>add(new T.IcosahedronGeometry(.013,0),c.mats.ojo,s*.026,1.51,.05,b));
  [0,2.1,4.2].forEach(a=>add(new T.ConeGeometry(.012,.14,4),M('hierro',ES.oxido),Math.sin(a)*.055,1.42,Math.cos(a)*.055,b,k=>{k.rotation.z=-Math.sin(a)*.4;k.rotation.x=Math.cos(a)*.4;}));
  rig.orbe=add(new T.ConeGeometry(.05,.16,5),M('llama',ES.verde,{emissive:0x2affb0,emissiveIntensity:1}),0,1.62,0,b);                    // llama verde sobre la calavera
 }
};

/* ---------------- CAPITÁN ESQUELETO: yelmo con cuernos, coraza abierta, hombreras con pinchos, capa y mandoble rúnico ---------------- */
const CFG_E_CAPITAN={
 col:COL,tk:1.2,kw:1.2,sc:1.14,
 poseL:[[.3,1.36,0],[.44,1.12,-.06],[.31,.95,.07]],        // mano en la cadera
 poseR:[[-.3,1.36,0],[-.42,1.1,.05],[-.4,.86,.09]],
 head({add,M,p}){
  const ox=M('casco',ES.oxido),hu=M('cuerno',ES.hueso);
  add(new T.SphereGeometry(.13,8,5,0,Math.PI*2,0,Math.PI*.52),ox,0,1.7,0,p,k=>{k.rotation.x=-.25;k.scale.y=1.08;});add(new T.BoxGeometry(.016,.1,.012),ox,0,1.64,.12,p);
  [-1,1].forEach(s=>{add(new T.ConeGeometry(.04,.26,5),hu,s*.13,1.8,0,p,k=>k.rotation.z=-s*.9);add(new T.ConeGeometry(.03,.14,5),hu,s*.25,1.93,0,p,k=>k.rotation.z=-s*.25);add(new T.BoxGeometry(.02,.09,.09),ox,s*.115,1.6,.02,p);});   // cuernos y carrilleras
  for(let i=-2;i<=2;i++)add(new T.ConeGeometry(.018,.07,4),ox,i*.04,1.84-Math.abs(i)*.012,.0,p);                                                              // corona de púas
 },
 body(c){const {add,limb,grp,M,rig}=c,ox=M('oxido',ES.oxido),oxC=M('oxidoC',ES.oxidoC);ox.side=T.DoubleSide;
  add(new T.BoxGeometry(.2,.3,.03),ox,0,1.18,.1,undefined,k=>k.rotation.x=.05);sigilo(c,0,1.2,.12,1.3);                                                     // placa pectoral sobre el esternón (las costillas quedan a la vista)
  [-1,1].forEach(s=>{add(new T.SphereGeometry(.14,7,4,0,Math.PI*2,0,Math.PI*.5),ox,s*.27,1.38,0,undefined,k=>{k.rotation.z=-s*.45;k.scale.set(1,.75,1.05);});
   add(new T.SphereGeometry(.12,7,3,0,Math.PI*2,0,Math.PI*.5),ox,s*.3,1.33,0,undefined,k=>{k.rotation.z=-s*.6;k.scale.set(1,.7,1.05);});add(new T.ConeGeometry(.03,.12,4),oxC,s*.29,1.52,0,undefined,k=>k.rotation.z=-s*.5);});
  add(new T.BoxGeometry(.36,.09,.11),M('cinto',0x2a2018),0,.92,0);add(new T.BoxGeometry(.07,.07,.02),oxC,0,.92,.06);harapo(c,0,.62,.08,.26,.5);harapo(c,0,.6,-.07,.24,.45);
  const capa=grp(rig.upper,0,1.4,-.17);rig.capa=capa;const tr=M('capa',ES.trapo);tr.side=T.DoubleSide;add(new T.BoxGeometry(.62,1.05,.03),tr,0,-.52,-.02,capa,k=>k.rotation.x=.06);   // capa rasgada
  [-.2,0,.2].forEach((x,i)=>add(new T.ConeGeometry(.1,.14+i%2*.08,3),tr,x,-1.1,-.02,capa,k=>k.rotation.x=Math.PI));
  rig.arma=grp(rig.elbowR,0,-.25,.05);espadaOx(c,rig.arma,1.15,.1);                                                                                         // mandoble con runas verdes
  [.25,.5,.75].forEach(f=>add(new T.BoxGeometry(.012,.07,.02),M('runa',ES.verde,{emissive:0x2affb0,emissiveIntensity:1}),0,-1.15*f,.01,rig.arma));
 }
};


TT.LPModels.skelsoldier = function () { T = THREE; return S.make(CFG_E_SOLDADO); };
TT.LPModels.skelarcher = function () { T = THREE; return S.make(CFG_E_ARQUERO); };
TT.LPModels.skelmage = function () { T = THREE; return S.make(CFG_E_MAGO); };
TT.LPModels.skelcaptain = function () { T = THREE; return S.make(CFG_E_CAPITAN); };
})();
// FIN DE ARCHIVO
