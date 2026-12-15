// Ejército de gólems de arena (enemigos del usuario, código original): constructor de gólems y paleta/piezas comunes + soldado. Archero, mago y capitán en js/lpm_golems2.js.
// crearGolem(cfg) -> { group, rig, mats }; mismo rig que el resto (upper, head, arm*, elbow*, hand*, leg*, knee*, ankle*) + rig.arma. Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T, V;
function crearGolem(cfg){
 const mats={},c=cfg.col,kw=cfg.kw||1,tk=cfg.tk||1;
 const M=(n,col,em,ei)=>{const m=new T.MeshStandardMaterial({color:col,flatShading:true,roughness:.95,metalness:0});if(em){m.emissive=new T.Color(em);m.emissiveIntensity=ei||.5;}return mats[n]=m;};
 const roca=M('roca',c.roca),rocaD=M('rocaD',c.rocaD),arena=M('arena',c.arena,c.veta,.55),vetaM=M('veta',c.veta,c.veta,1.1);
 const hero=new T.Group(),upper=new T.Group();hero.add(upper);
 const rig={upper,sc0:cfg.sc||1};
 const add=(g,m,x,y,z,p,o)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);k.castShadow=k.receiveShadow=true;(p||upper).add(k);if(o)o(k);return k;};
 const viga=(a,b,w,m,p,d)=>{a=new V(...a);b=new V(...b);const dv=b.clone().sub(a),len=dv.length();const k=new T.Mesh(new T.BoxGeometry(w,len,d||w),m);   // bloque orientado entre dos puntos
  k.position.copy(a).addScaledVector(dv,.5);k.quaternion.setFromUnitVectors(new V(0,1,0),dv.normalize());k.castShadow=k.receiveShadow=true;(p||upper).add(k);return k;};
 const ico=r=>new T.IcosahedronGeometry(r,0),BX=(w,h,d)=>new T.BoxGeometry(w,h,d),DO=r=>new T.DodecahedronGeometry(r,0);
 const grp=(parent,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;};
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,s)=>a.map(v=>v*s);
 const goteo=(p,x,y,z,n=3)=>{for(let i=0;i<n;i++)add(new T.ConeGeometry(.014,.07+i*.03,4),arena,x+(i-1)*.03,y-.04-i*.02,z+(i%2?.02:-.02),p,k=>k.rotation.x=Math.PI);};   // hilillos de arena que cuelgan de las junturas

 // piernas: muslo → rodilla de arena → espinilla → tobillo → pie con tres dedos
 [['L',1],['R',-1]].forEach(([n,s])=>{
  const H=grp(hero,s*.1,.86,0);add(ico(.075*tk),arena,0,0,0,H);add(BX(.18*tk,.27,.18*tk),roca,0,-.17,0,H);add(DO(.06),rocaD,s*.05,-.08,.07,H);
  const K=grp(H,0,-.3,0);add(ico(.068*tk),arena,0,0,0,K);add(BX(.17*tk,.26,.17*tk),rocaD,0,-.17,0,K);add(DO(.085),roca,0,-.04,.09,K);goteo(K,0,-.02,.05);                                // rótula de roca delante
  const A=grp(K,0,-.32,0);A.rotation.y=s*.15;add(ico(.055),arena,0,0,0,A);add(BX(.22*tk,.1,.3),roca,0,-.19,.05,A);[-1,0,1].forEach(d=>add(BX(.06,.06,.08),rocaD,d*.07,-.2,.22,A));goteo(A,0,-.1,.05,2);
  rig['leg'+n]=H;rig['knee'+n]=K;rig['ankle'+n]=A;
 });
 // pelvis y tronco: bloque de pecho con ventana que deja ver un reloj de arena brillante, espinazo de rocas
 add(BX(.36*kw,.16,.22),rocaD,0,.9,0);add(ico(.08),arena,0,.98,0,upper,k=>k.scale.set(2,.5,1.4));
 add(BX(.5*kw,.46,.3),roca,0,1.17,0);add(BX(.34*kw,.2,.24),rocaD,0,.95,.02);
 add(BX(.22,.3,.04),rocaD,0,1.18,.16);add(BX(.18,.26,.02),vetaM,0,1.18,.178);[-1,1].forEach(s=>{add(new T.ConeGeometry(.06,.11,5),vetaM,0,1.18+s*.065,.192,upper,k=>{k.rotation.x=s>0?Math.PI:0;});});   // reloj de arena en el pecho
 [1.3,1.2,1.1].forEach((y,i)=>[-1,1].forEach(s=>add(DO(.04),rocaD,s*(.2+i*.01),y,-.16,upper)));add(BX(.28*kw,.3,.06),rocaD,0,1.2,-.18);                                              // placas del omóplato
 for(let i=0;i<4;i++)add(ico(.05-i*.006),i%2?roca:rocaD,0,1.38-i*.13,-.22,upper,k=>k.scale.set(1,1.2,.8));                                                                              // espinazo
 add(new T.CylinderGeometry(.07,.09,.1,6),arena,0,1.46,0);goteo(upper,0,1.42,.05,3);
 // cabeza: bloque cincelado, ceño marcado, mandíbula, ojos de brasa, grietas
 const head=new T.Group();
 add(BX(.26,.25,.24),roca,0,1.62,0,head);add(BX(.28,.06,.1),rocaD,0,1.7,.09,head);add(BX(.22,.08,.2),rocaD,0,1.5,.02,head);
 [-1,1].forEach(s=>{add(BX(.07,.025,.02),vetaM,s*.065,1.645,.122,head);add(DO(.045),roca,s*.14,1.6,.02,head);add(BX(.01,.1,.01),rocaD,s*.09,1.58,.121,head,k=>k.rotation.z=s*.4);});
 add(BX(.1,.015,.02),rocaD,0,1.545,.118,head);add(BX(.012,.12,.01),rocaD,-.04,1.7,.125,head,k=>k.rotation.z=.4);
 const ctx={add,viga,grp,ico,DO,BX,M,mats,upper,head,hero,rig,goteo};
 if(cfg.head)cfg.head(Object.assign({p:head},ctx));
 head.children.forEach(k=>k.position.y-=1.43);head.position.set(0,1.43,0);upper.add(head);rig.head=head;
 // puño: bloque con nudillos y hendiduras de dedos
 function hand(p,h,side){const g=grp(p,...h),Y=new V(...h).normalize(),Zr=new V(0,0,1).addScaledVector(Y,-Y.z).normalize(),X=new V().crossVectors(Y,Zr);
  g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Zr));g.scale.setScalar(tk);
  add(BX(.15,.13,.15),roca,0,.07,0,g);[-.045,0,.045].forEach(x=>add(DO(.03),rocaD,x,.14,.02,g));add(BX(.05,.1,.06),rocaD,-side*.1,.05,.03,g,k=>k.rotation.z=side*.5);add(ico(.045),arena,0,0,0,g);goteo(g,0,.05,0,2);
  rig['hand'+(side>0?'L':'R')]=g;}
 // brazos: hombro de roca flotante → húmero → codo de arena → antebrazo grueso → puño
 function arm(n,[sh,el,ha]){const A=grp(upper,...sh),e=sub(el,sh),h=sub(ha,el);
  add(ico(.07),arena,0,0,0,A);add(DO(.14*tk),roca,(n==='L'?1:-1)*.07,.05,0,A,k=>k.scale.set(1.1,.8,1));viga([0,0,0],mul(e,.92),.13*tk,rocaD,A);
  const E=grp(A,...e);add(ico(.062),arena,0,0,0,E);viga([0,0,0],h,.15*tk,roca,E,.15*tk);goteo(E,0,-.05,0,3);hand(E,h,n==='L'?1:-1);rig['arm'+n]=A;rig['elbow'+n]=E;}
 arm('L',cfg.poseL);arm('R',cfg.poseR);
 if(cfg.body)cfg.body(ctx);
 hero.scale.setScalar(cfg.sc||1);
 return {group:hero,rig,mats};
}

const grp0=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;};
/* =====================================================================
   EJÉRCITO DE GÓLEMS DE ARENA — paleta común: arenisca dorada, roca de duna oscura, arena brillante en las junturas y vetas de brasa.
   Símbolo común: el reloj de arena que late en el pecho de cada gólem. Todos sueltan arena al moverse y se deshacen en un montón al morir.
   Todas guardan su arma en rig.arma (soporte que se anima con los canales wx / wz).
   ===================================================================== */
const COLG={roca:0xb89868,rocaD:0x8a6a48,arena:0xe8c880,veta:0xffc860};
function hojaG({add,M},p,len=1,w=.1,largo=.9){                  // espada de arenisca con filo de arena; empuñadura en el origen, hoja hacia -y
 const ro=M('hojaR',0xb89868),fi=M('filoA',0xe8c880,0xffc860,.8),gu=M('guardaR',0x8a6a48);
 add(new T.BoxGeometry(w,len,.04),ro,0,-len/2,0,p);add(new T.BoxGeometry(.02,len*.96,.045),fi,0,-len/2,0,p);add(new T.ConeGeometry(w/2,.12,4),ro,0,-len-.06,0,p,k=>k.rotation.x=Math.PI);
 add(new T.BoxGeometry(.3,.07,.09),gu,0,0,0,p);add(new T.BoxGeometry(.06,.22,.06),gu,0,.14,0,p);add(new T.DodecahedronGeometry(.05,0),ro,0,.28,0,p);
}

/* ---------------- SOLDADO GÓLEM: yelmo de roca con cresta, faldón de arena, espada de arenisca y escudo de losa ---------------- */
const CFG_G_SOLDADO={
 col:COLG,kw:1.25,tk:1.2,sc:1.3,
 poseL:[[.34,1.36,0],[.5,1.15,.1],[.36,1.02,.3]],
 poseR:[[-.34,1.36,0],[-.5,1.1,.04],[-.5,.86,.09]],
 head({add,M,p,BX,DO}){const ro=M('rocaD',0x8a6a48);
  add(BX(.3,.09,.28),ro,0,1.76,0,p);add(BX(.05,.12,.3),ro,0,1.84,0,p);[-1,1].forEach(s=>{add(new T.ConeGeometry(.04,.16,5),ro,s*.16,1.74,0,p,k=>k.rotation.z=-s*.7);add(BX(.03,.1,.14),ro,s*.15,1.6,.02,p);});},   // yelmo con cresta y carrilleras
 body(c){const {add,viga,grp,M,rig,mats,BX,DO,ico,goteo}=c,ro=mats.roca,rD=mats.rocaD,ar=mats.arena;
  [-1,0,1].forEach(i=>add(BX(.12,.34,.04),ar,i*.15,.58,.14,undefined,k=>k.rotation.z=i*.08));add(BX(.5,.07,.3),rD,0,.78,0);                                                // faldón de tiras de arena
  [-1,1].forEach(s=>[0,1,2].forEach(i=>add(new T.ConeGeometry(.035,.14,4),rD,s*.42,1.5+i*.0,(i-1)*.08,undefined,k=>k.rotation.z=-s*.6)));                            // púas en los hombros
  rig.arma=grp(rig.elbowR,0,-.25,.05);hojaG(c,rig.arma,1,.11);
  const es=grp(rig.elbowL,-.04,-.1,.24);rig.escudo=es;add(BX(.42,.52,.07),ro,0,0,0,es);add(BX(.34,.44,.03),rD,0,0,.05,es);add(ico(.07),ar,0,0,.08,es);                  // escudo de losa con núcleo de arena
  [-1,1].forEach(s=>[-1,1].forEach(t=>add(DO(.03),rD,s*.17,t*.22,.06,es)));
 }
};

TT.LPGolem = { COLG, hojaG, grp0, make: function (cfg) { T = THREE; V = T.Vector3; const m = crearGolem(cfg); Object.keys(m.mats).forEach(n => { m.mats[n].userData.keepEi = true; m.mats[n].emissiveIntensity = (m.mats[n].emissiveIntensity || 1) * 0.28; });  return m; } };   // brillo de arena/veta/emblema muy rebajado; keepEi: las juntas conservan su brillo   // keepEi: las juntas de arena conservan su brillo
const G = TT.LPGolem;
TT.LPModels.golemsoldier = function () { return G.make(CFG_G_SOLDADO); };
})();
// FIN DE ARCHIVO
