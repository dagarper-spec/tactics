// Ejército orco (enemigos del usuario, código original): CHAMÁN ORCO y CAPITÁN ORCO (señor de la guerra). Se registran como TT.LPModels.orcshaman / orccaptain.
// Usa las piezas comunes de js/lpm_orcos.js (TT.LPOrc). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T;
const O = TT.LPOrc, EO = O.EO, grp0 = O.grp0, emblemaO = O.emblemaO, rasgosOrco = O.rasgosOrco, hachaO = O.hachaO, pielesO = O.pielesO, taparrabosO = O.taparrabosO, calaveraO = O.calaveraO, brazalesO = O.brazalesO;
/* ---------------- CHAMÁN ORCO: tocado de plumas, túnica de pieles, collar de huesos y tótem con calavera y orbe de fuego ---------------- */
const CFG_O_MAGO={
 col:{skin:0x5f8a50,hair:EO.pelo,shirt:0x4a3a2a,cuff:EO.cueroD,top:EO.tela,bot:EO.cuero,sock:0x3a3228,boot:0x2a2018,bootC:0x3a2a1e,belt:EO.cueroD,gold:EO.hierroC,acc:EO.hueso,dark:0x1d1510},
 kw:1.12,lw:1.05,aw:1.1,sc:1.1,hipX:.09,
 skirt:[.18,.31,.66,.62],
 poseL:[[.26,1.36,0],[.37,1.1,.04],[.37,.87,.08]],
 poseR:[[-.26,1.36,0],[-.37,1.1,.04],[-.37,.86,.09]],
 head(c){const {add,M,p}=c;rasgosOrco(c);
  const cols=[EO.pintura,0xd8902a,0x4a9a5a,EO.pintura,0xd8902a,0x4a9a5a,EO.pintura];                                                                           // tocado de plumas en abanico
  cols.forEach((col,i)=>{const a=-1.2+i*.4;add(new T.ConeGeometry(.026,.2,4),M('pluma'+i,col),Math.sin(a)*.1,1.78+Math.cos(a)*.03,-.02-Math.abs(a)*.02,p,k=>{k.rotation.z=-a*.7;k.rotation.x=-.2;});});
  add(new T.BoxGeometry(.2,.03,.03),M('banda',EO.cueroD),0,1.7,.05,p,k=>k.rotation.x=.15);
  [-1,1].forEach(s=>add(new T.IcosahedronGeometry(.018,0),M('arete',EO.hueso),s*.148,1.58,0,p));},
 body(c){const {add,limb,grp,M,rig}=c,hu=M('huesoO',EO.hueso),pi=M('piel',EO.piel);
  add(new T.CylinderGeometry(.19,.31,.66,9,1,true),M('tunica',EO.cuero),0,.62,0,undefined,k=>k.scale.z=.85);for(let i=0;i<9;i++){const a=i*Math.PI*2/9;add(new T.ConeGeometry(.05,.1+(i%3)*.04,3),M('tunica',EO.cuero),Math.sin(a)*.3,.27,Math.cos(a)*.3*.85,undefined,k=>k.rotation.x=Math.PI);}   // flecos de la túnica
  pielesO(c,1.4,1.75);add(new T.CylinderGeometry(.26,.27,.07,9),pi,0,.93,0,undefined,k=>k.scale.z=.8);
  for(let i=0;i<7;i++)add(new T.ConeGeometry(.014,.07,4),hu,-.12+i*.04,1.3-Math.abs(i-3)*.012,.135,undefined,k=>k.rotation.x=Math.PI);                          // collar de colmillos
  calaveraO(c,-.19,.92,.1,1.3);emblemaO(c,0,1.12,.15,1.1);
  const b=grp(rig.elbowR,0,-.25,.05);rig.arma=b;add(new T.CylinderGeometry(.03,.035,1.9,6),M('baston',0x3a2a1a),0,.45,0,b);                                      // tótem: calavera, plumas y orbe
  add(new T.IcosahedronGeometry(.07,0),hu,0,1.5,0,b,k=>k.scale.set(1,1.1,1.1));[-1,1].forEach(s=>add(new T.IcosahedronGeometry(.013,0),M('vacioO',0x0a0a0a),s*.026,1.52,.06,b));
  [0,1,2].forEach(i=>add(new T.ConeGeometry(.02,.22,4),M('plumaT'+i,[EO.pintura,0xd8902a,0x4a9a5a][i]),(i-1)*.07,1.33,-.04,b,k=>{k.rotation.z=(i-1)*.5;k.rotation.x=Math.PI;}));
  rig.orbe=add(new T.IcosahedronGeometry(.085,0),M('orbe',0xff8a1e,{}),0,1.66,0,b);
 }
};

/* ---------------- CAPITÁN ORCO (señor de la guerra): yelmo con grandes cuernos, coraza pesada, pieles, estandarte a la espalda y hacha de dos manos ---------------- */
const CFG_O_CAPITAN={
 col:{skin:0x5c7a34,hair:EO.pelo,shirt:0x4a3a2a,cuff:EO.cueroD,top:EO.hierro,bot:0x3a3228,boot:0x241a15,bootC:0x34261f,belt:EO.cueroD,gold:EO.hierroC,acc:EO.hueso,dark:0x1d1510},
 kw:1.45,lw:1.3,aw:1.6,sc:1.3,hipX:.12,
 poseL:[[.36,1.36,0],[.52,1.12,-.06],[.37,.95,.07]],        // mano en la cadera
 poseR:[[-.36,1.36,0],[-.5,1.1,.05],[-.48,.86,.09]],
 head(c){const {add,M,p}=c,fe=M('casco',EO.hierro),hu=M('cuerno',EO.hueso);rasgosOrco(c);
  add(new T.SphereGeometry(.14,8,5,0,Math.PI*2,0,Math.PI*.52),fe,0,1.7,0,p,k=>{k.rotation.x=-.25;k.scale.y=1.08;});add(new T.BoxGeometry(.15,.03,.014),fe,0,1.665,.135,p);
  [-1,1].forEach(s=>{add(new T.ConeGeometry(.05,.3,5),hu,s*.14,1.82,0,p,k=>k.rotation.z=-s*.95);add(new T.ConeGeometry(.04,.18,5),hu,s*.27,1.97,0,p,k=>k.rotation.z=-s*.3);add(new T.BoxGeometry(.02,.1,.1),fe,s*.12,1.6,.02,p);});
  add(new T.BoxGeometry(.012,.07,.006),M('cicatriz',0x3a2a1a),.06,1.6,.12,p,k=>k.rotation.z=.5);},
 body(c){const {add,limb,grp,M,rig}=c,fe=M('hierro',EO.hierro),feC=M('hierroC',EO.hierroC),cu=M('cuero',EO.cueroD);fe.side=T.DoubleSide;
  add(new T.CylinderGeometry(.226,.185,.46,1,1,true,-.35,.7),M('pecho',EO.hierro),0,1.115,0,undefined,k=>k.scale.z=.72);
  [[1.28,.26,.22],[1.05,.24,.16]].forEach(([y,w,hh])=>add(new T.BoxGeometry(w,hh,.016),fe,0,y,.17-(1.28-y)*.05,undefined,k=>k.rotation.x=.056));emblemaO(c,0,1.28,.195,1.5);   // coraza de placas
  [-1,1].forEach(s=>{add(new T.SphereGeometry(.17,7,4,0,Math.PI*2,0,Math.PI*.5),fe,s*.33,1.38,0,undefined,k=>{k.rotation.z=-s*.45;k.scale.set(1,.75,1.05);});[-1,0,1].forEach(i=>add(new T.ConeGeometry(.03,.13,4),feC,s*.33+i*.07,1.5+(1-Math.abs(i))*.02,i*.05,undefined,k=>k.rotation.z=-s*.5));});
  pielesO(c,1.42,1.9);limb([-.25,1.33,.12],[.25,1.1,.15],.02,.02,feC,4);limb([.25,1.33,.12],[-.25,1.1,.15],.02,.02,feC,4);                               // cadenas cruzadas
  add(new T.BoxGeometry(.42,.1,.12),cu,0,.93,0);calaveraO(c,.22,.9,.1,1.5);calaveraO(c,-.22,.9,.1,1.5);taparrabosO(c,.4);brazalesO(c,[-.15,-.17,.13],[.02,-.24,.04]);
  const es=grp(rig.upper,0,1.2,-.2);add(new T.CylinderGeometry(.025,.025,1.7,6),M('asta',0x3a2a1a),.1,.35,0,es);add(new T.BoxGeometry(.42,.5,.02),M('estandarte',EO.tela),.31,.78,0,es);   // estandarte a la espalda
  emblemaO(c,.31,.8,.016,2.4,es);[.1,.31,.5].forEach(x=>add(new T.ConeGeometry(.07,.12,3),M('estandarte',EO.tela),x+.0,.47,0,es,k=>k.rotation.x=Math.PI));
  const capa=grp(rig.upper,0,1.4,-.17);rig.capa=capa;add(new T.BoxGeometry(.6,.7,.03),M('piel',EO.piel),0,-.35,-.02,capa,k=>k.rotation.x=.06);                    // capa de piel
  rig.arma=grp(rig.elbowR,0,-.25,.05);hachaO(c,rig.arma,1.25,.3);                                                                                          // hacha de guerra de gran tamaño
 }
};


TT.LPModels.orcshaman = function () { T = THREE; O.init(); return TT.LPModels.base(CFG_O_MAGO); };
TT.LPModels.orccaptain = function () { T = THREE; O.init(); return TT.LPModels.base(CFG_O_CAPITAN); };
})();
// FIN DE ARCHIVO
