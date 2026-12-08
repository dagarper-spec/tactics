// Ejército de Malakor (enemigos del usuario, código original): paleta, piezas comunes y SOLDADO y CAPITÁN. Se registran como TT.LPModels.soldier / captain
// (las usa TT.LPChar en batalla). Todos guardan su arma en rig.arma. Las piezas comunes las comparte js/lpm_ejercito2.js mediante TT.LPArmy. Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T;
const grp0=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;};
/* =====================================================================
   EJÉRCITO DE MALAKOR — paleta común (carmesí apagado, hierro oscuro, cuero negro, hueso y ceniza)
   y símbolo común: el reloj de arena de ceniza. Cada unidad es una config de crearPersonaje().
   Todas guardan su arma en rig.arma (soporte que se anima con los canales wx / wz).
   ===================================================================== */
const EJ={pano:0x7a2a2a,panoD:0x4e1a1a,cuero:0x3a2a22,hierro:0x4a4d55,hierroC:0x7a7e88,hueso:0xcdbf9b,ropaN:0x2f2c33,ceniza:0xcfc6b4};
function emblema({add,M},x,y,z,s=1,p){                       // reloj de arena de ceniza: dos conos punta con punta y dos tapas
 const m=M('emblema',EJ.ceniza);
 add(new T.ConeGeometry(.03*s,.045*s,4),m,x,y+.025*s,z,p,k=>k.rotation.x=Math.PI);add(new T.ConeGeometry(.03*s,.045*s,4),m,x,y-.025*s,z,p);
 add(new T.BoxGeometry(.075*s,.01*s,.012),m,x,y+.052*s,z,p);add(new T.BoxGeometry(.075*s,.01*s,.012),m,x,y-.052*s,z,p);
}
function espada({add,M},p,len=.85,w=.075){                   // empuñadura en el origen, hoja hacia -y
 const st=M('acero',EJ.hierroC),gu=M('guarda',EJ.hierro),cu=M('empu',EJ.cuero);
 add(new T.BoxGeometry(w,len,.016),st,0,-len/2,0,p);add(new T.ConeGeometry(w/2,.1,4),st,0,-len-.05,0,p,k=>k.rotation.x=Math.PI);
 add(new T.BoxGeometry(.2+w,.035,.045),gu,0,0,0,p);add(new T.CylinderGeometry(.022,.022,.19,6),cu,0,.11,0,p);add(new T.IcosahedronGeometry(.032,0),gu,0,.22,0,p);
}
function pechera({add,M,mats,ico},placas=true){              // peto de tela que cierra el frente + placas de hierro remachadas con el emblema
 const fe=M('hierro',EJ.hierro),riv=M('remache',EJ.hierroC),pano=mats.top;
 add(new T.CylinderGeometry(.226,.185,.46,1,1,true,-.35,.7),pano,0,1.115,0,undefined,k=>k.scale.z=.72);
 add(new T.CylinderGeometry(.185,.215,.07,1,1,true,-.35,.7),pano,0,1.395,0,undefined,k=>k.scale.z=.72);
 const zf=y=>.1251+(y-.865)*.0556+.007;
 if(placas)[[1.26,.13,.19],[1.05,.12,.12]].forEach(([y,w,hh])=>{add(new T.BoxGeometry(w,hh,.012),fe,0,y,zf(y),undefined,k=>k.rotation.x=.056);
  [-1,1].forEach(a=>[-1,1].forEach(b=>add(ico(.011),riv,a*(w/2-.015),y+b*(hh/2-.015),zf(y)+.008)));});
 emblema({add,M},0,1.26,zf(1.26)+.012,1);
}
function hombreras({add,M},r=.115,pinchos=false){
 const fe=M('hierro',EJ.hierro);fe.side=T.DoubleSide;
 [-1,1].forEach(s=>{add(new T.SphereGeometry(r,7,4,0,Math.PI*2,0,Math.PI*.5),fe,s*.25,1.375,0,undefined,k=>{k.rotation.z=-s*.45;k.scale.set(1,.75,1.05);});
  add(new T.SphereGeometry(r*.85,7,3,0,Math.PI*2,0,Math.PI*.5),fe,s*.275,1.33,0,undefined,k=>{k.rotation.z=-s*.6;k.scale.set(1,.7,1.05);});
  if(pinchos)add(new T.ConeGeometry(.03,.11,4),fe,s*.27,1.5,0,undefined,k=>k.rotation.z=-s*.5);});
}
function protecciones({add,limb,M,rig},hL,hR,greba=true){    // brazales de cuero y grebas de hierro
 const cu=M('cuero',EJ.cuero),fe=M('hierro',EJ.hierro);
 [[rig.elbowL,hL],[rig.elbowR,hR]].forEach(([E,h])=>limb(h.map(v=>v*.2),h.map(v=>v*.72),.068,.062,cu,6,E));
 if(greba)[rig.kneeL,rig.kneeR].forEach(K=>{limb([0,-.06,0],[0,-.24,0],.079,.071,cu,6,K);limb([0,-.06,0],[0,-.09,0],.083,.081,fe,6,K);limb([0,-.21,0],[0,-.24,0],.075,.073,fe,6,K);});
}
TT.LPArmy = { EJ, grp0, emblema, espada, pechera, hombreras, protecciones, init: function () { T = THREE; } };
/* ---------------- SOLDADO: casco con protector nasal, peto, espada y escudo redondo ---------------- */
const CFG_SOLDADO={
 col:{skin:0xc99a76,hair:0x3a2a1c,shirt:0x3a3236,cuff:0x2a2428,top:EJ.pano,bot:EJ.ropaN,boot:0x2a201a,bootC:0x3a2c24,belt:EJ.cuero,gold:EJ.hierroC,acc:EJ.hueso,dark:0x1d1510},
 kw:1.12,lw:1.05,aw:1.1,sc:1.02,hipX:.095,
 poseL:[[.245,1.36,0],[.36,1.15,.1],[.25,1.02,.3]],       // brazo del escudo, flexionado
 poseR:[[-.245,1.36,0],[-.34,1.1,.04],[-.34,.86,.09]],    // brazo de la espada, relajado
 head({add,mats,M,p}){
  const fe=M('casco',EJ.hierro),h=mats.hair;
  add(new T.SphereGeometry(.14,8,5,0,Math.PI*2,0,Math.PI*.52),fe,0,1.685,0,p,k=>{k.rotation.x=-.3;k.scale.y=1.05;});
  add(new T.BoxGeometry(.018,.09,.012),fe,0,1.63,.14,p);                                                   // protector nasal
  [-1,1].forEach(s=>{add(new T.BoxGeometry(.02,.08,.1),fe,s*.128,1.58,.03,p);add(new T.BoxGeometry(.03,.07,.08),h,s*.12,1.64,0,p);});   // carrilleras y pelo
  add(new T.BoxGeometry(.03,.045,.27),M('cresta',EJ.pano),0,1.83,-.01,p);                                    // cresta carmesí
 },
 body(c){const {add,limb,M,rig,mats}=c;
  pechera(c);hombreras(c);protecciones(c,[-.11,-.13,.2],[0,-.24,.05]);
  add(new T.BoxGeometry(.3,.4,.03),mats.top,0,.68,.17,undefined,k=>k.rotation.x=-.07);add(new T.BoxGeometry(.3,.4,.03),mats.top,0,.68,-.15);   // faldones de tela
  emblema(c,0,.72,.19,1.1);
  rig.arma=grp0(rig.elbowR,0,-.25,.05);espada(c,rig.arma);                                                    // espada en la mano derecha
  const es=grp0(rig.elbowL,-.02,-.1,.2);rig.escudo=es;                                                         // escudo redondo atado al antebrazo
  add(new T.CylinderGeometry(.2,.2,.03,10),M('escudoP',EJ.pano),0,0,0,es,k=>k.rotation.x=Math.PI/2);add(new T.TorusGeometry(.2,.016,5,10),M('hierro',EJ.hierro),0,0,.01,es);
  add(new T.SphereGeometry(.05,6,3,0,Math.PI*2,0,Math.PI/2),M('hierro',EJ.hierro),0,0,.016,es,k=>k.rotation.x=Math.PI/2);emblema(c,0,.09,.022,1,es);
 }
};

/* ---------------- CAPITÁN: yelmo con cresta alta, coraza y hombreras con pinchos, capa y mandoble ---------------- */
const CFG_CAPITAN={
 col:{skin:0xb98462,hair:0x2a1a12,shirt:0x2e2a30,cuff:0x221e24,top:EJ.hierro,bot:EJ.ropaN,boot:0x241a15,bootC:0x34261f,belt:EJ.cuero,gold:EJ.hierroC,acc:EJ.hueso,dark:0x1d1510},
 kw:1.25,lw:1.1,aw:1.2,sc:1.12,hipX:.105,
 poseL:[[.3,1.36,0],[.44,1.12,-.06],[.31,.95,.07]],        // mano en la cadera, mando
 poseR:[[-.3,1.36,0],[-.42,1.1,.05],[-.4,.86,.09]],
 head({add,mats,M,p}){
  const fe=M('casco',EJ.hierro),h=mats.hair,rojo=M('cresta',EJ.pano);
  add(new T.SphereGeometry(.145,8,5,0,Math.PI*2,0,Math.PI*.54),fe,0,1.685,0,p,k=>{k.rotation.x=-.3;k.scale.y=1.08;});
  add(new T.BoxGeometry(.02,.1,.012),fe,0,1.63,.145,p);
  [-1,1].forEach(s=>{add(new T.BoxGeometry(.025,.1,.11),fe,s*.13,1.57,.03,p);add(new T.BoxGeometry(.03,.07,.08),h,s*.12,1.64,0,p);});
  add(new T.BoxGeometry(.04,.17,.34),rojo,0,1.88,-.02,p);add(new T.BoxGeometry(.04,.22,.1),rojo,0,1.78,-.18,p,k=>k.rotation.x=.35);   // cresta alta con crin
  add(new T.BoxGeometry(.1,.02,.02),h,0,1.583,.123,p);[-1,1].forEach(s=>add(new T.BoxGeometry(.035,.018,.02),h,s*.065,1.572,.118,p,k=>k.rotation.z=-s*.4));   // bigote
  add(new T.BoxGeometry(.01,.06,.006),M('cicatriz',0x7a3a30),.065,1.6,.122,p,k=>k.rotation.z=.5);                                               // cicatriz
 },
 body(c){const {add,limb,M,rig,mats}=c;
  pechera(c,false);hombreras(c,.14,true);protecciones(c,[-.13,-.17,.13],[.02,-.24,.04]);
  const fe=M('hierro',EJ.hierro);
  [[1.28,.22,.22],[1.04,.2,.16]].forEach(([y,w,hh])=>add(new T.BoxGeometry(w,hh,.014),fe,0,y,.158-(1.28-y)*.05,undefined,k=>k.rotation.x=.056));   // peto de placas anchas
  add(new T.BoxGeometry(.3,.78,.03),M('tabardo',EJ.pano),0,.88,.19,undefined,k=>k.rotation.x=-.05);emblema(c,0,.98,.208,1.3);                 // tabardo largo con el emblema
  const capa=grp0(rig.upper,0,1.4,-.17);rig.capa=capa;add(new T.BoxGeometry(.6,1.05,.03),M('capa',EJ.pano),0,-.52,-.02,capa,k=>k.rotation.x=.06);   // capa
  add(new T.BoxGeometry(.64,.12,.05),M('capaD',EJ.panoD),0,-.03,0,capa);[-1,1].forEach(s=>add(new T.IcosahedronGeometry(.035,0),M('broche',EJ.hierroC),s*.2,1.4,-.12));
  rig.arma=grp0(rig.elbowR,0,-.25,.05);espada(c,rig.arma,1.15,.1);                                                                                  // mandoble
 }
};


TT.LPModels.soldier = function () { T = THREE; return TT.LPModels.base(CFG_SOLDADO); };
TT.LPModels.captain = function () { T = THREE; return TT.LPModels.base(CFG_CAPITAN); };
})();
// FIN DE ARCHIVO
