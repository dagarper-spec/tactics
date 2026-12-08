// Ejército de Malakor (enemigos del usuario, código original): BALLESTERO y HECHICERO (el «mago» del laboratorio). Se registran como TT.LPModels.crossbow / sorcerer.
// Usa las piezas comunes de js/lpm_ejercito.js (TT.LPArmy). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T;
const A = TT.LPArmy, EJ = A.EJ, grp0 = A.grp0, emblema = A.emblema, espada = A.espada, pechera = A.pechera, hombreras = A.hombreras, protecciones = A.protecciones;
/* ---------------- BALLESTERO: capucha de cuero con pluma, ballesta, carcaj y bufanda carmesí ---------------- */
const CFG_BALLESTERO={
 col:{skin:0xd8ae8a,hair:0x8a6a3a,shirt:0x3a3236,cuff:0x2a2428,top:EJ.cuero,bot:EJ.ropaN,boot:0x2a201a,bootC:0x3a2c24,belt:0x2a1c14,gold:EJ.hierroC,acc:EJ.pano,dark:0x1d1510},
 kw:1.02,lw:.98,aw:1,sc:1,hipX:.088,
 poseL:[[.235,1.36,0],[.3,1.2,.2],[.06,1.32,.42]],         // sujeta la parte delantera de la ballesta
 poseR:[[-.235,1.36,0],[-.3,1.12,.1],[-.05,1.28,.2]],      // mano en el gatillo
 head({add,mats,M,p}){
  const cu=M('capucha',EJ.cuero),h=mats.hair,rojo=mats.acc;
  add(new T.SphereGeometry(.146,8,5,0,Math.PI*2,0,Math.PI*.62),cu,0,1.64,-.01,p,k=>{k.rotation.x=-.4;k.scale.y=1.05;});
  add(new T.ConeGeometry(.1,.22,6),cu,0,1.56,-.15,p,k=>k.rotation.x=2.7);                                 // cola de la capucha
  [-1,1].forEach(s=>add(new T.BoxGeometry(.03,.07,.08),h,s*.122,1.6,.01,p));
  add(new T.IcosahedronGeometry(.03,0),rojo,.12,1.77,-.03,p,k=>{k.scale.set(.5,3,1);k.rotation.z=-.5;});     // pluma roja
  add(new T.CylinderGeometry(.08,.085,.05,7),rojo,0,1.46,0,p);                                             // bufanda
 },
 body(c){const {add,limb,M,rig,mats,ico}=c;
  const cu=M('cuero',EJ.cuero),fe=M('hierro',EJ.hierro),mad=M('madera',0x6a4a2e);
  add(new T.CylinderGeometry(.226,.185,.46,1,1,true,-.35,.7),mats.top,0,1.115,0,undefined,k=>k.scale.z=.72);add(new T.CylinderGeometry(.185,.215,.07,1,1,true,-.35,.7),mats.top,0,1.395,0,undefined,k=>k.scale.z=.72);
  add(new T.BoxGeometry(.045,.3,.02),mats.acc,.07,1.2,.152,undefined,k=>k.rotation.z=.08);emblema(c,-.05,1.2,.15,.9);                                       // faja carmesí y emblema
  add(new T.BoxGeometry(.045,.22,.02),mats.acc,.09,.99,.162);
  [[rig.elbowL,[-.24,.12,.22]],[rig.elbowR,[.25,.16,.12]]].forEach(([E,h])=>limb(h.map(v=>v*.2),h.map(v=>v*.72),.065,.06,cu,6,E));   // brazales
  [rig.kneeL,rig.kneeR].forEach(K=>limb([0,-.06,0],[0,-.24,0],.075,.068,cu,6,K));
  add(new T.SphereGeometry(.11,7,4,0,Math.PI*2,0,Math.PI*.5),fe,-.25,1.375,0,undefined,k=>{k.rotation.z=.45;k.scale.set(1,.7,1.05);fe.side=T.DoubleSide;});   // una hombrera de hierro
  // carcaj con virotes en la cadera trasera
  const q=grp0(rig.upper,.17,1.0,-.15);q.rotation.set(-.3,0,-.4);add(new T.CylinderGeometry(.055,.05,.34,7),cu,0,0,0,q);
  for(let i=0;i<5;i++)add(new T.ConeGeometry(.012,.07,4),M('virote',EJ.hierroC),-.025+(i%3)*.025,.2,(i>2?.02:-.015),q);
  add(new T.IcosahedronGeometry(.07,0),cu,-.2,.85,.07,undefined,k=>k.scale.y=.8);                                                                       // bolsa
  // ballesta: culata, arco de acero, cuerda y virote montado (rig.arma; la boca está en z≈.45)
  const ar=grp0(rig.upper,0,1.3,.22);ar.userData.z0=.22;rig.arma=ar;
  add(new T.BoxGeometry(.05,.07,.58),mad,0,0,.15,ar);add(new T.BoxGeometry(.04,.05,.1),mad,0,-.03,-.16,ar,k=>k.rotation.x=.3);
  add(new T.BoxGeometry(.62,.03,.045),M('arco',EJ.hierro),0,.02,.43,ar);[-1,1].forEach(s=>add(new T.BoxGeometry(.18,.03,.04),M('arco',EJ.hierro),s*.36,.02,.38,ar,k=>k.rotation.y=-s*.4));
  add(new T.BoxGeometry(.6,.008,.008),M('cuerda',EJ.hueso),0,.03,.3,ar);add(new T.BoxGeometry(.016,.016,.4),M('virote',EJ.hierroC),0,.045,.22,ar);add(new T.ConeGeometry(.014,.05,4),M('virote',EJ.hierroC),0,.045,.45,ar,k=>k.rotation.x=Math.PI/2);
  add(new T.BoxGeometry(.03,.05,.03),M('gatillo',EJ.hierro),0,-.05,.05,ar);
 }
};

/* ---------------- MAGO: capucha carmesí oscura, túnica larga, amuleto de reloj de arena y bastón con orbe ---------------- */
const CFG_MAGO={
 col:{skin:0xe0c0a8,hair:0xb8b4ac,shirt:0x3a2428,cuff:0x2a1a1c,top:EJ.pano,bot:EJ.panoD,sock:0x3a2428,boot:0x2a201a,bootC:0x3a2c24,belt:EJ.cuero,gold:EJ.hierroC,acc:EJ.hueso,dark:0x1d1510},
 kw:1,lw:.9,aw:.95,sc:1.05,hipX:.08,
 skirt:[.17,.3,.74,.6],
 poseL:[[.235,1.36,0],[.34,1.1,.04],[.34,.87,.08]],
 poseR:[[-.235,1.36,0],[-.34,1.1,.04],[-.34,.86,.09]],     // sujeta el bastón
 head({add,mats,M,p}){
  const ca=M('capucha',EJ.panoD);ca.side=T.DoubleSide;
  add(new T.SphereGeometry(.152,8,6,Math.PI/2+.55,Math.PI*2-1.1,0,Math.PI*.72),ca,0,1.63,-.015,p,k=>{k.rotation.x=-.2;k.scale.set(1,1.1,1.05);});   // capucha abierta por delante
  add(new T.IcosahedronGeometry(.11,0),ca,0,1.57,-.13,p);                                                                                      // pliegue trasero (redondeado)
  add(new T.CylinderGeometry(.085,.11,.1,8),ca,0,1.46,0,p);                                                                                    // cuello alto
  add(new T.ConeGeometry(.03,.07,4),mats.hair,0,1.5,.1,p,k=>k.rotation.x=Math.PI);                                                              // perilla gris
  [-1,1].forEach(s=>add(new T.IcosahedronGeometry(.012,0),M('ojo',0xff6a2a),s*.047,1.628,.119,p,k=>{k.material.emissive.setHex(0xff5a1a);k.material.emissiveIntensity=1;}));          // ojos de ascua
 },
 body(c){const {add,limb,M,rig,mats,ico}=c;
  const cu=M('cuero',EJ.cuero),fe=M('hierro',EJ.hierro);
  add(new T.BoxGeometry(.3,.1,.03),M('faja',EJ.cuero),0,.9,.15,undefined,k=>k.rotation.x=-.04);emblema(c,0,1.2,.145,1);                          // amuleto (reloj de arena)
  limb([0,1.43,.09],[0,1.26,.15],.008,.008,fe,4,rig.upper);
  add(new T.IcosahedronGeometry(.07,0),cu,.2,.86,.06,undefined,k=>k.scale.y=.8);add(new T.BoxGeometry(.1,.14,.04),M('libro',0x3a2a22),-.2,.86,.1,undefined,k=>k.rotation.z=.1);   // bolsa y libro
  add(new T.CylinderGeometry(.3,.3,.03,10),M('dobladillo',EJ.hueso),0,.31,0,undefined,k=>k.scale.z=.85);                                       // ribete del bajo
  // bastón con garra de hierro y orbe de ceniza ardiente
  const b=grp0(rig.elbowR,0,-.25,.05);rig.arma=b;
  add(new T.CylinderGeometry(.025,.03,1.9,6),M('baston',0x3a2a1a),0,.45,0,b);add(new T.TorusGeometry(.05,.012,4,8),fe,0,1.32,0,b,k=>k.rotation.x=Math.PI/2);
  [0,2.1,4.2].forEach(a=>add(new T.ConeGeometry(.012,.14,4),fe,Math.sin(a)*.05,1.45,Math.cos(a)*.05,b,k=>{k.rotation.z=-Math.sin(a)*.4;k.rotation.x=Math.cos(a)*.4;}));
  rig.orbe=add(new T.IcosahedronGeometry(.085,0),M('orbe',0xff5a2a),0,1.5,0,b,k=>{k.material.emissive.setHex(0xff3a14);k.material.emissiveIntensity=1;});
 }
};


/* ======================================================================
   Secciones: 1) Escena y unidades  2) Motor de poses por canales  3) Efectos y proyectiles
   4) Animaciones de cada unidad (atacar / morir / levantarse)  5) Cámara  6) Interfaz y bucle
   ====================================================================== */

TT.LPModels.crossbow = function () { T = THREE; A.init(); return TT.LPModels.base(CFG_BALLESTERO); };
TT.LPModels.sorcerer = function () { T = THREE; A.init(); return TT.LPModels.base(CFG_MAGO); };
})();
// FIN DE ARCHIVO
