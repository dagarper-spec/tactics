// Ejército de espectros (enemigos del usuario, código original): SOLDADO, ARQUERO, MAGO (alma en pena) y CAPITÁN. Se registran como TT.LPModels.ghostsoldier / ghostarcher / ghostmage / ghostcaptain.
// Todos guardan su arma en rig.arma; el arquero también rig.cuerda y rig.flecha. Usa el constructor de js/lpm_espectro.js (TT.LPGhost). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T;
const G = TT.LPGhost, EE = G.EE, COLE = G.COLE, llamaE = G.llamaE, espadaE = G.espadaE, jironesE = G.jironesE;
/* ---------------- SOLDADO ESPECTRAL: gran yelmo abierto por delante, coraza espectral, espada de luz y escudo con la llama ---------------- */
const CFG_ES_SOLDADO={
 col:COLE,kw:1.1,
 poseL:[[.245,1.36,0],[.36,1.15,.1],[.25,1.02,.3]],
 poseR:[[-.245,1.36,0],[-.34,1.1,.04],[-.34,.86,.09]],
 head(c){const {add,M,p}=c,ar=M('armad',EE.armad,.78,0x1a3a5a,.45);
  add(new T.SphereGeometry(.135,8,5,Math.PI/2+.7,Math.PI*2-1.4,0,Math.PI*.6),ar,0,1.665,0,p,k=>{k.rotation.x=-.15;k.scale.y=1.08;});                          // yelmo con abertura frontal
  add(new T.BoxGeometry(.02,.1,.012),ar,0,1.7,.13,p);add(new T.ConeGeometry(.03,.2,5),M('penacho',EE.luz,.8,0x5affff,1),0,1.86,-.03,p,k=>k.rotation.x=-.3);},   // penacho de llama
 body(c){const {add,limb,grp,M,rig}=c,ar=M('armad',EE.armad,.78,0x1a3a5a,.45),h=M('hojaE',EE.luz,.9,0x5affff,1.1);
  add(new T.BoxGeometry(.3,.34,.05),ar,0,1.2,.13,undefined,k=>k.rotation.x=.05);llamaE(c,0,1.2,.16,1.4);add(new T.BoxGeometry(.3,.07,.1),ar,0,.95,0);              // coraza y cinto
  [-1,1].forEach(s=>{add(new T.SphereGeometry(.13,7,4,0,Math.PI*2,0,Math.PI*.5),ar,s*.26,1.38,0,undefined,k=>{k.rotation.z=-s*.45;k.scale.set(1,.75,1.05);});add(new T.ConeGeometry(.025,.12,4),h,s*.3,1.5,0,undefined,k=>k.rotation.z=-s*.5);});
  jironesE(c,.9,.2,8,.4);
  rig.arma=grp(rig.elbowR,0,-.25,.05);espadaE(c,rig.arma);
  const es=grp(rig.elbowL,-.02,-.1,.2);rig.escudo=es;add(new T.CylinderGeometry(.21,.21,.03,10),M('escudoE',EE.sombra,.85,0x1a3a5a,.5),0,0,0,es,k=>k.rotation.x=Math.PI/2);
  add(new T.TorusGeometry(.21,.016,5,10),ar,0,0,.01,es);llamaE(c,0,.02,.03,2.2,es);
 }
};

/* ---------------- ARQUERO ESPECTRAL: capucha de sombra, bufanda de niebla, carcaj de luz y arco de luz con cuerda ---------------- */
const CFG_ES_ARQUERO={
 col:COLE,kw:1,
 poseL:[[.235,1.36,0],[.3,1.25,.25],[.02,1.32,.5]],
 poseR:[[-.235,1.36,0],[-.3,1.18,.22],[0,1.32,.4]],
 head(c){const {add,M,p}=c,so=M('capucha',EE.sombra,.9,0x0a1020,.2);
  add(new T.SphereGeometry(.14,8,6,Math.PI/2+.55,Math.PI*2-1.1,0,Math.PI*.7),so,0,1.655,-.015,p,k=>{k.rotation.x=-.2;k.scale.set(1,1.1,1.05);});add(new T.IcosahedronGeometry(.09,0),so,0,1.58,-.12,p);
  [0,1,2].forEach(i=>add(new T.ConeGeometry(.04,.3+i*.08,4),M('nieblaC',EE.niebla,.8,0x3a8aa8,.8),(i-1)*.06,1.45-i*.04,-.15,p,k=>{k.rotation.x=2.6;}));},      // bufanda de niebla
 body(c){const {add,limb,grp,M,rig}=c,luz=M('luzE',EE.luz,.9,0x5affff,1.1),ar=M('armad',EE.armad,.7,0x1a3a5a,.4);
  jironesE(c,.9,.22,9,.45);llamaE(c,0,1.22,.13,1.2);limb([.14,1.37,.07],[-.14,.98,.1],.014,.014,ar,4);
  const q=grp(rig.upper,-.16,1.05,-.15);q.rotation.set(-.3,0,.35);add(new T.CylinderGeometry(.055,.05,.4,7),ar,0,0,0,q);                                           // carcaj con flechas de luz
  for(let i=0;i<6;i++){const a=i*1.05;add(new T.CylinderGeometry(.006,.006,.2,4),luz,Math.sin(a)*.025,.27,Math.cos(a)*.025,q);}
  const b=grp(rig.upper,0,1.32,.5);rig.arma=b;add(new T.CylinderGeometry(.02,.02,.14,6),ar,0,0,0,b);                                                               // arco de luz
  for(const s of [-1,1])for(let i=0;i<5;i++){const y0=s*(.07+i*.075),y1=s*(.07+(i+1)*.075),z0=-.1*Math.pow(i/5,2),z1=-.1*Math.pow((i+1)/5,2);limb([0,y0,z0],[0,y1,z1],.014,.012,luz,5,b);}
  const c1=new T.Mesh(new T.BoxGeometry(.006,1,.006),luz),c2=c1.clone();c1.userData.keep=c2.userData.keep=true;b.add(c1,c2);rig.cuerda=[c1,c2];
  const fl=grp(b,0,0,-.1);rig.flecha=fl;add(new T.CylinderGeometry(.007,.007,.6,5),luz,0,0,.3,fl,k=>k.rotation.x=Math.PI/2);add(new T.ConeGeometry(.016,.05,4),luz,0,0,.62,fl,k=>k.rotation.x=Math.PI/2);
 }
};

/* ---------------- MAGO ESPECTRAL (alma en pena): melena de niebla, boca abierta en un grito, corona de llamas y bastón con farol ---------------- */
const CFG_ES_MAGO={
 col:COLE,kw:1,
 poseL:[[.235,1.36,0],[.34,1.1,.04],[.34,.87,.08]],
 poseR:[[-.235,1.36,0],[-.34,1.1,.04],[-.34,.86,.09]],
 head(c){const {add,M,p}=c,hu=M('nieblaC',EE.niebla,.8,0x3a8aa8,.8),so=M('capucha',EE.sombra,.9,0x0a1020,.2);
  add(new T.IcosahedronGeometry(.03,0),M('vacio',0x05070f,.95,0,0),0,1.585,.1,p,k=>k.scale.set(1.2,2,.5));                                                              // boca abierta
  for(let i=0;i<9;i++){const a=-1.3+i*.33;add(new T.ConeGeometry(.04,.45+(i%3)*.15,4),hu,Math.sin(a)*.11,1.55-Math.abs(a)*.05,-.07-Math.cos(a)*.02,p,k=>{k.rotation.x=2.4;k.rotation.z=-a*.35;});}   // melena de niebla
  for(let i=0;i<5;i++){const a=-.8+i*.4;add(new T.ConeGeometry(.02,.1,4),M('llamaC',EE.luz,.9,0x5affff,1),Math.sin(a)*.1,1.8+Math.cos(a)*.01,0,p);}                       // corona de llamas
  add(new T.TorusGeometry(.125,.012,4,10),so,0,1.74,0,p,k=>k.rotation.x=Math.PI/2);},
 body(c){const {add,limb,grp,M,rig}=c,hu=M('nieblaC',EE.niebla,.8,0x3a8aa8,.8),luz=M('luzE',EE.luz,.9,0x5affff,1.1);
  jironesE(c,.9,.24,11,.55);add(new T.IcosahedronGeometry(.16,0),M('manto',EE.sombra,.85,0x0a1020,.2),0,1.38,-.01,undefined,k=>k.scale.set(1.9,.5,1.2));llamaE(c,0,1.2,.14,1.3);
  [-1,1].forEach(s=>[0,1,2].forEach(i=>add(new T.ConeGeometry(.04,.35+i*.1,4),hu,s*(.3+i*.03),1.2-i*.1,-.02,undefined,k=>{k.rotation.x=Math.PI;k.rotation.z=s*.15;})));                    // mangas anchas con jirones
  const b=grp(rig.elbowR,0,-.25,.05);rig.arma=b;add(new T.CylinderGeometry(.025,.03,1.9,6),M('baston',EE.sombra,.9,0x0a1020,.2),0,.45,0,b);                               // bastón con farol espectral
  add(new T.OctahedronGeometry(.1,0),M('farol',EE.armad,.4,0x2a5a7a,.5),0,1.55,0,b);
  [0,2.1,4.2].forEach(a=>add(new T.ConeGeometry(.012,.14,4),M('guardaE',EE.armad,.8,0x2a5a7a,.6),Math.sin(a)*.06,1.42,Math.cos(a)*.06,b,k=>{k.rotation.z=-Math.sin(a)*.4;k.rotation.x=Math.cos(a)*.4;}));
  rig.orbe=add(new T.ConeGeometry(.06,.18,5),luz,0,1.55,0,b);
 }
};

/* ---------------- CAPITÁN ESPECTRAL (caballero fantasma): corona de luz, armadura pesada, capa de jirones y mandoble de luz ---------------- */
const CFG_ES_CAPITAN={
 col:COLE,kw:1.25,sc:1.18,
 poseL:[[.3,1.36,0],[.44,1.12,-.06],[.31,.95,.07]],
 poseR:[[-.3,1.36,0],[-.42,1.1,.05],[-.4,.86,.09]],
 head(c){const {add,M,p}=c,ar=M('armad',EE.armad,.8,0x1a3a5a,.45),luz=M('luzE',EE.luz,.9,0x5affff,1.1);
  add(new T.SphereGeometry(.14,8,5,Math.PI/2+.7,Math.PI*2-1.4,0,Math.PI*.6),ar,0,1.68,0,p,k=>{k.rotation.x=-.15;k.scale.y=1.1;});
  for(let i=-3;i<=3;i++)add(new T.ConeGeometry(.02,.16-Math.abs(i)*.02,4),luz,i*.045,1.83,0,p);                                                                          // corona de luz
  [-1,1].forEach(s=>add(new T.ConeGeometry(.035,.2,5),ar,s*.13,1.82,0,p,k=>k.rotation.z=-s*.9));},
 body(c){const {add,limb,grp,M,rig}=c,ar=M('armad',EE.armad,.8,0x1a3a5a,.45),luz=M('luzE',EE.luz,.9,0x5affff,1.1),hu=M('nieblaC',EE.niebla,.8,0x3a8aa8,.8);
  [[1.28,.26,.22],[1.05,.24,.16]].forEach(([y,w,hh])=>add(new T.BoxGeometry(w,hh,.05),ar,0,y,.14,undefined,k=>k.rotation.x=.05));llamaE(c,0,1.28,.17,1.6);
  [-1,1].forEach(s=>{add(new T.SphereGeometry(.16,7,4,0,Math.PI*2,0,Math.PI*.5),ar,s*.3,1.38,0,undefined,k=>{k.rotation.z=-s*.45;k.scale.set(1,.75,1.05);});[-1,0,1].forEach(i=>add(new T.ConeGeometry(.03,.14,4),luz,s*.3+i*.07,1.5,i*.04,undefined,k=>k.rotation.z=-s*.5));});
  add(new T.BoxGeometry(.4,.09,.12),ar,0,.95,0);jironesE(c,.9,.24,11,.5);limb([-.22,1.33,.1],[.22,1.1,.13],.016,.016,luz,4);limb([.22,1.33,.1],[-.22,1.1,.13],.016,.016,luz,4);   // cadenas de luz
  const capa=grp(rig.upper,0,1.4,-.17);rig.capa=capa;add(new T.BoxGeometry(.64,1.0,.03),M('capaE',EE.sombra,.8,0x0a1020,.2),0,-.5,-.02,capa,k=>k.rotation.x=.06);
  [-.22,-.07,.07,.22].forEach((x,i)=>add(new T.ConeGeometry(.08,.3+i%2*.15,3),hu,x,-1.1,-.02,capa,k=>k.rotation.x=Math.PI));
  rig.arma=grp(rig.elbowR,0,-.25,.05);espadaE(c,rig.arma,1.15,.1);
 }
};
TT.LPModels.ghostsoldier = function () { T = THREE; return G.make(CFG_ES_SOLDADO); };
TT.LPModels.ghostarcher = function () { T = THREE; return G.make(CFG_ES_ARQUERO); };
TT.LPModels.ghostmage = function () { T = THREE; return G.make(CFG_ES_MAGO); };
TT.LPModels.ghostcaptain = function () { T = THREE; return G.make(CFG_ES_CAPITAN); };
})();
// FIN DE ARCHIVO
