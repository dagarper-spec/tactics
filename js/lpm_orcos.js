// Ejército orco (enemigos del usuario, código original): paleta, piezas comunes, SOLDADO ORCO y ARQUERO ORCO. Se registran como TT.LPModels.orcsoldier / orcarcher
// (las usa TT.LPChar en batalla). Todos guardan su arma en rig.arma; el arquero también rig.cuerda y rig.flecha. Las piezas comunes las comparte js/lpm_orcos2.js (TT.LPOrc). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T;
const grp0=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;};
/* =====================================================================
   EJÉRCITO ORCO — paleta común: piel verde oliva, hierro tosco y oscuro, cuero curtido, hueso, pieles y pintura de guerra roja.
   Símbolo común: dos colmillos cruzados. Constitución bruta (hombros anchos, brazos gruesos) y postura encorvada (pose base).
   Todas guardan su arma en rig.arma (soporte que se anima con los canales wx / wz).
   ===================================================================== */
const EO={verde:0x6f8f3e,verdeD:0x4f6a2a,hierro:0x3a3a3e,hierroC:0x6a6a70,cuero:0x5a3a28,cueroD:0x3a2418,hueso:0xcdbf9b,pintura:0xb23a2a,tela:0x6a2a1a,pelo:0x2a1a12,piel:0x7a5a38};
function emblemaO({add,M},x,y,z,s=1,p){                          // dos colmillos cruzados
 const m=M('colmilloE',EO.hueso);
 [-1,1].forEach(d=>add(new T.ConeGeometry(.018*s,.12*s,4),m,x,y,z,p,k=>k.rotation.z=d*.6));add(new T.BoxGeometry(.05*s,.012*s,.012),M('pinturaE',EO.pintura),x,y-.07*s,z,p);
}
function rasgosOrco({add,M,mats,p}){                            // colmillos, mandíbula prominente, orejas puntiagudas, ceño y pintura de guerra
 const hu=M('colmillo',EO.hueso),pi=mats.skin,pin=M('pintura',EO.pintura);
 add(new T.BoxGeometry(.11,.032,.05),pi,0,1.548,.113,p);add(new T.BoxGeometry(.15,.026,.04),M('ceja',0x3a4a22),0,1.668,.112,p);
 [-1,1].forEach(s=>{add(new T.ConeGeometry(.017,.075,4),hu,s*.042,1.572,.116,p,k=>k.rotation.x=-.2);add(new T.ConeGeometry(.045,.13,4),pi,s*.138,1.645,-.005,p,k=>k.rotation.z=-s*1.25);
  add(new T.BoxGeometry(.05,.03,.05),pi,s*.095,1.57,.06,p);add(new T.BoxGeometry(.045,.012,.01),pin,s*.075,1.6,.118,p,k=>k.rotation.z=s*.6);});
}
function hachaO({add,M},p,largo=1,cab=.22){                    // empuñadura en el origen, mango hacia -y; la cabeza mira hacia +z
 const mad=M('mango',0x4a3320),fe=M('hacha',EO.hierro),fi=M('filo',EO.hierroC);
 add(new T.CylinderGeometry(.026,.03,largo+.1,6),mad,0,-largo/2+.05,0,p);add(new T.BoxGeometry(.04,cab,.3*cab/.22),fe,0,-largo+.12,.1,p);add(new T.BoxGeometry(.03,cab*.9,.05),fi,0,-largo+.12,.27*cab/.22,p);
 add(new T.ConeGeometry(.04,.14,4),fe,0,-largo+.12,-.1,p,k=>k.rotation.x=-Math.PI/2);add(new T.IcosahedronGeometry(.035,0),fe,0,.07,0,p);
 [.25,.5,.75].forEach(f=>add(new T.CylinderGeometry(.032,.032,.03,6),M('cuerdaO',EO.cueroD),0,-largo*f,0,p));
}
function pielesO({add,M},y=1.38,w=1.6){add(new T.IcosahedronGeometry(.17,0),M('piel',EO.piel),0,y,-.01,undefined,k=>k.scale.set(w,.5,1.2));}   // mantón de pieles
function taparrabosO(c,ancho=.3){const {add,M}=c;add(new T.BoxGeometry(ancho,.42,.03),M('tela',EO.tela),0,.66,.17,undefined,k=>k.rotation.x=-.07);add(new T.BoxGeometry(ancho,.4,.03),M('tela',EO.tela),0,.66,-.15);emblemaO(c,0,.7,.19,1.1);
 [-.12,.05,.14].forEach((x,i)=>add(new T.ConeGeometry(.04,.07,3),M('tela',EO.tela),x,.43,.17,undefined,k=>k.rotation.x=Math.PI));}
function calaveraO({add,M},x,y,z,s=1){add(new T.IcosahedronGeometry(.04*s,0),M('craneo',EO.hueso),x,y,z,undefined,k=>k.scale.set(1,1.05,.9));[-1,1].forEach(d=>add(new T.IcosahedronGeometry(.011*s,0),M('vacioO',0x0a0a0a),x+d*.016*s,y+.005*s,z+.032*s));}
function brazalesO({add,limb,M,rig},hL,hR){const cu=M('cuero',EO.cueroD),fe=M('hierro',EO.hierro);
 [[rig.elbowL,hL],[rig.elbowR,hR]].forEach(([E,h])=>{limb(h.map(v=>v*.2),h.map(v=>v*.72),.085,.078,cu,6,E);[.3,.55].forEach(f=>add(new T.ConeGeometry(.014,.04,4),fe,h[0]*f,h[1]*f,h[2]*f+.07,E,k=>k.rotation.x=Math.PI/2));});}

/* ---------------- SOLDADO ORCO: casco de hierro con púas, hombrera con pinchos, hacha y escudo de tablones con clavos ---------------- */
const CFG_O_SOLDADO={
 col:{skin:EO.verde,hair:EO.pelo,shirt:0x4a3a2a,cuff:EO.cueroD,top:EO.cuero,bot:0x3a3228,boot:0x2a2018,bootC:0x3a2a1e,belt:EO.cueroD,gold:EO.hierroC,acc:EO.hueso,dark:0x1d1510},
 kw:1.3,lw:1.25,aw:1.4,sc:1.12,hipX:.11,
 poseL:[[.3,1.36,0],[.46,1.15,.1],[.32,1.02,.3]],
 poseR:[[-.3,1.36,0],[-.44,1.1,.04],[-.44,.86,.09]],
 head(c){const {add,M,p}=c,fe=M('casco',EO.hierro);rasgosOrco(c);
  add(new T.SphereGeometry(.135,8,5,0,Math.PI*2,0,Math.PI*.5),fe,0,1.695,0,p,k=>{k.rotation.x=-.25;k.scale.y=1.05;});
  [-1,0,1].forEach(i=>add(new T.ConeGeometry(.02,.09,4),fe,i*.06,1.82-Math.abs(i)*.02,0,p));add(new T.BoxGeometry(.14,.025,.012),fe,0,1.665,.13,p);},
 body(c){const {add,limb,grp,M,rig,mats}=c,fe=M('hierro',EO.hierro),cu=M('cuero',EO.cueroD);
  limb([-.2,1.38,.1],[.2,.95,.12],.022,.022,cu,4);limb([.2,1.38,.1],[-.2,.95,.12],.022,.022,cu,4);                                                       // correas cruzadas
  add(new T.BoxGeometry(.2,.2,.03),fe,0,1.2,.158,undefined,k=>k.rotation.x=.05);emblemaO(c,0,1.2,.178,1.2);                                              // placa pectoral tosca
  add(new T.SphereGeometry(.14,7,4,0,Math.PI*2,0,Math.PI*.5),fe,-.3,1.38,0,undefined,k=>{k.rotation.z=.45;k.scale.set(1,.75,1.05);fe.side=T.DoubleSide;});
  [-.1,0,.1].forEach(i=>add(new T.ConeGeometry(.025,.1,4),fe,-.3+i*.6,1.5,i*.8,undefined,k=>k.rotation.z=.5));                                          // hombrera con pinchos
  pielesO(c,1.4,1.5);calaveraO(c,.19,.86,.1,1.2);taparrabosO(c,.34);brazalesO(c,[-.14,-.13,.2],[0,-.24,.05]);
  rig.arma=grp(rig.elbowR,0,-.25,.05);hachaO(c,rig.arma,1,.22);                                                                                           // hacha de guerra
  const es=grp(rig.elbowL,-.02,-.1,.22);rig.escudo=es;add(new T.CylinderGeometry(.24,.24,.04,8),M('tablon',0x5a4026),0,0,0,es,k=>k.rotation.x=Math.PI/2);   // escudo de tablones con clavos
  add(new T.TorusGeometry(.24,.02,5,8),fe,0,0,.015,es);[0,1,2,3,4,5].forEach(i=>add(new T.ConeGeometry(.02,.06,4),fe,Math.sin(i*1.05)*.15,Math.cos(i*1.05)*.15,.04,es,k=>k.rotation.x=Math.PI/2));emblemaO(c,0,.02,.03,1.3,es);
 }
};

/* ---------------- ARQUERO ORCO: capucha de cuero con cuernos, mantón de pieles, carcaj y arco de madera con puntas de hueso ---------------- */
const CFG_O_ARQUERO={
 col:{skin:0x7a9a46,hair:EO.pelo,shirt:0x4a3a2a,cuff:EO.cueroD,top:EO.cuero,bot:0x3a3228,boot:0x2a2018,bootC:0x3a2a1e,belt:EO.cueroD,gold:EO.hierroC,acc:EO.hueso,dark:0x1d1510},
 kw:1.12,lw:1.05,aw:1.15,sc:1.05,hipX:.095,
 poseL:[[.26,1.36,0],[.31,1.25,.25],[.02,1.32,.5]],
 poseR:[[-.26,1.36,0],[-.31,1.18,.22],[0,1.32,.4]],
 head(c){const {add,M,p}=c,cu=M('capucha',EO.cuero);cu.side=T.DoubleSide;rasgosOrco(c);
  add(new T.SphereGeometry(.14,8,6,Math.PI/2+.6,Math.PI*2-1.2,0,Math.PI*.68),cu,0,1.66,-.015,p,k=>{k.rotation.x=-.2;k.scale.set(1,1.1,1.05);});
  [-1,1].forEach(s=>add(new T.ConeGeometry(.025,.16,4),M('cuerno',EO.hueso),s*.1,1.78,0,p,k=>k.rotation.z=-s*.6));add(new T.IcosahedronGeometry(.075,0),cu,0,1.58,-.11,p);},
 body(c){const {add,limb,grp,M,rig}=c,cu=M('cuero',EO.cueroD),mad=M('madera',0x5a4026),vir=M('flecha',0x8a7a5a);
  pielesO(c,1.4,1.55);taparrabosO(c,.28);limb([.15,1.38,.08],[-.15,.98,.1],.016,.016,cu,4);for(let i=0;i<5;i++)add(new T.IcosahedronGeometry(.018,0),M('cuentas',EO.hueso),-.12+i*.06,1.34,.115);   // bandolera y collar
  const q=grp(rig.upper,-.17,1.05,-.16);q.rotation.set(-.3,0,.35);add(new T.CylinderGeometry(.06,.055,.4,7),cu,0,0,0,q);                                       // carcaj
  for(let i=0;i<6;i++){const a=i*1.05;add(new T.CylinderGeometry(.006,.006,.2,4),vir,Math.sin(a)*.03,.27,Math.cos(a)*.03,q);add(new T.BoxGeometry(.03,.05,.004),M('pluma',EO.pintura),Math.sin(a)*.03,.36,Math.cos(a)*.03,q);}
  brazalesO(c,[-.28,.07,.25],[.3,.14,.18]);
  const b=grp(rig.upper,0,1.32,.5);rig.arma=b;add(new T.CylinderGeometry(.022,.022,.14,6),cu,0,0,0,b);                                                         // arco de madera con puntas de hueso
  for(const s of [-1,1])for(let i=0;i<5;i++){const y0=s*(.07+i*.075),y1=s*(.07+(i+1)*.075),z0=-.1*Math.pow(i/5,2),z1=-.1*Math.pow((i+1)/5,2);limb([0,y0,z0],[0,y1,z1],.017,.014,mad,5,b);}
  [-1,1].forEach(s=>add(new T.ConeGeometry(.014,.05,4),M('punta',EO.hueso),0,s*.465,-.105,b,k=>k.rotation.x=s>0?0:Math.PI));
  const c1=new T.Mesh(new T.BoxGeometry(.006,1,.006),M('cuerda',0xd8cfae)),c2=c1.clone();c1.userData.keep=c2.userData.keep=true;b.add(c1,c2);rig.cuerda=[c1,c2];   // keep: no fusionar (se animan)
  const fl=grp(b,0,0,-.1);rig.flecha=fl;add(new T.CylinderGeometry(.008,.008,.6,5),vir,0,0,.3,fl,k=>k.rotation.x=Math.PI/2);add(new T.ConeGeometry(.018,.06,4),M('puntaF',EO.hierroC),0,0,.62,fl,k=>k.rotation.x=Math.PI/2);
  [-1,1].forEach(s=>add(new T.BoxGeometry(.004,.035,.05),M('pluma',EO.pintura),0,s*.012,.05,fl));
 }
};

TT.LPOrc = { EO, grp0, emblemaO, rasgosOrco, hachaO, pielesO, taparrabosO, calaveraO, brazalesO, init: function () { T = THREE; } };
TT.LPModels.orcsoldier = function () { T = THREE; return TT.LPModels.base(CFG_O_SOLDADO); };
TT.LPModels.orcarcher = function () { T = THREE; return TT.LPModels.base(CFG_O_ARQUERO); };
})();
// FIN DE ARCHIVO
