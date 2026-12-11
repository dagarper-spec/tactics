// Jhon con ropa de batalla nivel 1 (diseño del usuario, código original del laboratorio "jhon-batalla-nivel1"): capucha de cuero con pluma, jubón reforzado con tachuelas,
// brazales, espinilleras, bandolera, carcaj, daga, pañuelo rojo y galón de rango. Se usa solo al combatir (TT.LPModels.archer(true)); en el pueblo sigue el modelo de lpm_amigos.js.
// Cambios respecto al laboratorio: reposo con los brazos caídos y el arco colgando de la mano izquierda (ya no centrado en el pecho); la flecha solo se ve al apuntar.
// rig.arma = arco (agarrado al codo izquierdo; js/johnanim.js lo orienta), rig.cuerda (2 tramos) y rig.flecha se animan con el canal de tensado. Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T, V;
const REPOSO = { e: .04, ey: -.27, hx: .015, hy: -.29, hz: .07 };          // codo y mano en reposo (brazos caídos)
const CFG_JHON={
 col:{skin:0xd2a07c,hair:0x8a7a5a,shirt:0x4a4030,cuff:0x2a2218,top:0x4a3a28,bot:0x3a3a34,boot:0x2a2018,bootC:0x3a2a1c,belt:0x2a1c14,gold:0x6a6e78,acc:0x8a3a2a,dark:0x1d1510},
 kw:1.05,lw:1,aw:1.05,sc:1.02,hipX:.09,
 poseL:[[.245,1.36,0],[.245+REPOSO.e,1.36+REPOSO.ey,0],[.245+REPOSO.e+REPOSO.hx,1.36+REPOSO.ey+REPOSO.hy,REPOSO.hz]],
 poseR:[[-.245,1.36,0],[-.245-REPOSO.e,1.36+REPOSO.ey,0],[-.245-REPOSO.e-REPOSO.hx,1.36+REPOSO.ey+REPOSO.hy,REPOSO.hz]],
 head({add,mats,M,p}){
  const cu=M('capucha',0x3a2a1e),h=mats.hair,pl=M('pluma',0x8a3a2a);cu.side=T.DoubleSide;
  add(new T.SphereGeometry(.142,8,6,Math.PI/2+.62,Math.PI*2-1.24,0,Math.PI*.66),cu,0,1.655,-.015,p,k=>{k.rotation.x=-.25;k.scale.set(1,1.1,1.05);});
  add(new T.ConeGeometry(.05,.15,5),cu,0,1.55,-.14,p,k=>k.rotation.x=2.7);add(new T.IcosahedronGeometry(.08,0),cu,0,1.585,-.11,p);
  [-1,1].forEach(s=>add(new T.BoxGeometry(.03,.07,.08),h,s*.121,1.6,.01,p));
  add(new T.SphereGeometry(.14,7,5,0,Math.PI*2,0,Math.PI*.4),h,0,1.64,-.005,p,k=>{k.rotation.x=.1;k.scale.z=1.03;});                                                                    // pelo ceniza bajo la capucha: cubre la frente sin tapar las cejas (antes se veía calvo por delante)
  add(new T.IcosahedronGeometry(.06,0),M('barba',0xb08a6a),0,1.52,.075,p,k=>k.scale.set(1.25,.7,.8));
  add(new T.IcosahedronGeometry(.028,0),pl,.125,1.76,-.03,p,k=>{k.scale.set(.5,3.2,1);k.rotation.z=-.5;});
  add(new T.CylinderGeometry(.08,.085,.05,7),M('pañuelo',0x8a3a2a),0,1.46,0,p);
  add(new T.BoxGeometry(.012,.07,.006),M('cicatriz',0x8a5a4a),-.06,1.6,.121,p,k=>k.rotation.z=-.5);},
 body(c){const {add,limb,grp,M,rig}=c,cu=M('cuero',0x2a1c14),fe=M('hierro',0x6a6e78),br=M('bronce',0xb08d3c),mad=M('madera',0x6a4a2e),vir=M('flecha',0x8a7a5a);
  // jubón reforzado: cierra el frente, con tachuelas de hierro y correas
  add(new T.CylinderGeometry(.226,.185,.46,1,1,true,-.35,.7),c.mats.top,0,1.115,0,undefined,k=>k.scale.z=.72);add(new T.CylinderGeometry(.185,.215,.07,1,1,true,-.35,.7),c.mats.top,0,1.395,0,undefined,k=>k.scale.z=.72);
  [-1,1].forEach(s=>[1.3,1.2,1.1,1.0].forEach(y=>add(new T.IcosahedronGeometry(.011,0),fe,s*.06,y,.135+(1.3-y)*.01)));
  limb([.15,1.38,.09],[-.15,.97,.12],.02,.02,cu,4);add(new T.BoxGeometry(.05,.05,.02),fe,0,1.17,.15);
  add(new T.BoxGeometry(.024,.05,.006),br,-.18,1.18,.15,undefined,k=>k.rotation.z=.6);add(new T.BoxGeometry(.024,.05,.006),br,-.18,1.12,.15,undefined,k=>k.rotation.z=.6);   // galón de nivel 1
  add(new T.SphereGeometry(.12,7,4,0,Math.PI*2,0,Math.PI*.5),cu,-.25,1.375,0,undefined,k=>{k.rotation.z=.45;k.scale.set(1,.7,1.05);cu.side=T.DoubleSide;});
  // brazales en el antebrazo (siguen la mano en reposo) y espinilleras
  [rig.elbowL,rig.elbowR].forEach((E,i)=>{const s=i?-1:1,h=[s*REPOSO.hx,REPOSO.hy,REPOSO.hz];limb(h.map(v=>v*.2),h.map(v=>v*.72),.067,.062,cu,6,E);limb(h.map(v=>v*.3),h.map(v=>v*.35),.07,.07,fe,6,E);});
  [rig.kneeL,rig.kneeR].forEach(K=>{limb([0,-.06,0],[0,-.24,0],.075,.068,cu,6,K);limb([0,-.06,0],[0,-.09,0],.08,.078,fe,6,K);});
  add(new T.BoxGeometry(.32,.07,.1),M('cinto',0x2a1c14),0,.9,0);add(new T.BoxGeometry(.055,.05,.02),fe,0,.9,.055);
  add(new T.BoxGeometry(.035,.2,.03),fe,.22,.8,.06,undefined,k=>k.rotation.z=.1);add(new T.BoxGeometry(.04,.05,.035),cu,.22,.92,.06);   // daga al cinto
  add(new T.IcosahedronGeometry(.07,0),cu,-.2,.85,.07,undefined,k=>k.scale.y=.8);                                                         // bolsa
  const q=grp(rig.upper,-.16,1.05,-.15);q.rotation.set(-.3,0,.35);add(new T.CylinderGeometry(.055,.05,.4,7),cu,0,0,0,q);                   // carcaj con flechas
  for(let i=0;i<7;i++){const a=i*.9;add(new T.CylinderGeometry(.006,.006,.2,4),vir,Math.sin(a)*.025,.27,Math.cos(a)*.025,q);add(new T.BoxGeometry(.03,.05,.004),M('plumaF',0x8a3a2a),Math.sin(a)*.025,.36,Math.cos(a)*.025,q);}
  // arco: cuelga de la mano izquierda (hijo del codo) y mira hacia delante (+Z); la cuerda va hacia atrás (-Z). Lo orienta TT.JohnAnim
  const b=grp(rig.elbowL,REPOSO.hx,REPOSO.hy,REPOSO.hz);rig.arma=b;add(new T.CylinderGeometry(.02,.02,.14,6),cu,0,0,0,b);
  for(const s of [-1,1])for(let i=0;i<5;i++){const y0=s*(.07+i*.075),y1=s*(.07+(i+1)*.075),z0=-.1*Math.pow(i/5,2),z1=-.1*Math.pow((i+1)/5,2);limb([0,y0,z0],[0,y1,z1],.016,.013,mad,5,b);}
  [-1,1].forEach(s=>add(new T.CylinderGeometry(.017,.017,.04,5),fe,0,s*.455,-.103,b));
  const c1=new T.Mesh(new T.BoxGeometry(.006,1,.006),M('cuerda',0xe8e0c8)),c2=c1.clone();c1.userData.keep=c2.userData.keep=true;b.add(c1,c2);rig.cuerda=[c1,c2];   // keep: no se fusionan (se animan por separado)
  const fl=grp(b,0,0,-.1);rig.flecha=fl;fl.visible=false;add(new T.CylinderGeometry(.007,.007,.6,5),vir,0,0,.3,fl,k=>k.rotation.x=Math.PI/2);add(new T.ConeGeometry(.016,.05,4),fe,0,0,.62,fl,k=>k.rotation.x=Math.PI/2);
  [-1,1].forEach(s=>add(new T.BoxGeometry(.004,.035,.05),M('plumaF',0x8a3a2a),0,s*.012,.05,fl));
  rig.jhon=true;
 }
};
const viejo = TT.LPModels.archer;                              // Bruno (pueblo): modelo de lpm_amigos.js
TT.LPModels.archer = function (fight) { if (!fight) return viejo(fight); T = THREE; V = T.Vector3; return TT.LPModels.base(CFG_JHON); };
})();
// FIN DE ARCHIVO
