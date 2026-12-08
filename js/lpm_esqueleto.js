// Ejército de esqueletos (enemigos del usuario, código original): constructor de esqueletos articulados y piezas comunes. Se usa desde js/lpm_esqueletos2.js.
// crearEsqueleto(cfg) -> { group, rig, mats } con el mismo rig que el resto de personajes; extras del rig: ojoMat (brillo de las cuencas). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T, V;
function crearEsqueleto(cfg){
 const mats={},c=cfg.col,tk=cfg.tk||1,kw=cfg.kw||1;
 const M=(n,col,o)=>mats[n]=new T.MeshStandardMaterial(Object.assign({color:col,flatShading:true,roughness:.95,metalness:0},o||{}));
 const hueso=M('hueso',c.hueso),huesoD=M('huesoD',c.huesoD),vacio=M('vacio',0x080a0a),diente=M('diente',0xece6d2);
 mats.ojo=new T.MeshBasicMaterial({color:c.ojo});
 const hero=new T.Group(),upper=new T.Group();hero.add(upper);
 const rig={upper,ojoMat:mats.ojo,ojoCol:c.ojo};
 const add=(g,m,x,y,z,p,o)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);k.castShadow=k.receiveShadow=true;(p||upper).add(k);if(o)o(k);return k;};
 const limb=(a,b,r1,r2,m,seg,p)=>{a=new V(...a);b=new V(...b);const d=b.clone().sub(a),len=d.length();
  const k=new T.Mesh(new T.CylinderGeometry(r2,r1,len,seg||6),m);k.position.copy(a).addScaledVector(d,.5);k.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());
  k.castShadow=k.receiveShadow=true;(p||upper).add(k);return k;};
 const ico=r=>new T.IcosahedronGeometry(r,0),BX=(w,h,d)=>new T.BoxGeometry(w,h,d);
 const grp=(parent,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;};
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,s)=>a.map(v=>v*s);

 // piernas: fémur → rótula y tibia con peroné → pie con talón y dedos
 [['L',1],['R',-1]].forEach(([n,s])=>{
  const H=grp(hero,s*.085,.86,0);add(ico(.052*tk),hueso,0,0,0,H);limb([0,0,0],[0,-.3,0],.036*tk,.03*tk,hueso,6,H);
  const K=grp(H,0,-.3,0);add(ico(.042*tk),hueso,0,0,0,K);add(BX(.03,.03,.02),huesoD,0,0,.04,K);
  limb([0,0,0],[0,-.32,0],.026*tk,.02*tk,hueso,6,K);limb([.016,-.02,0],[.014,-.3,0],.011,.009,huesoD,4,K);
  const A=grp(K,0,-.32,0);A.rotation.y=s*.22;add(ico(.032*tk),hueso,0,0,0,A);
  add(ico(.035),hueso,0,-.215,-.025,A);add(BX(.05,.025,.1),hueso,0,-.225,.04,A);[-1,0,1].forEach(d=>add(BX(.012,.015,.06),hueso,d*.02,-.228,.11,A));
  rig['leg'+n]=H;rig['knee'+n]=K;rig['ankle'+n]=A;
 });
 // pelvis y columna vertebral
 add(BX(.2,.09,.09),hueso,0,.9,-.01);[-1,1].forEach(s=>add(ico(.07),hueso,s*.09,.94,-.015,upper,k=>k.scale.set(.6,1,.5)));add(new T.ConeGeometry(.04,.09,4),hueso,0,.85,-.04,upper,k=>k.rotation.x=Math.PI);
 for(let i=0;i<10;i++)add(BX(.034*tk,.032,.034*tk),i%2?hueso:huesoD,0,.95+i*.043,-.03+Math.sin(i*.35)*.012);
 // caja torácica: 7 pares de costillas (medio anillo aplastado) + esternón
 [[1.0,.12],[1.055,.135],[1.11,.145],[1.165,.15],[1.22,.15],[1.275,.14],[1.33,.115]].forEach(([y,r])=>[-1,1].forEach(s=>
  add(new T.TorusGeometry(r,.0085*tk,4,9,Math.PI*.92),hueso,0,y,-.03+r*.74,upper,k=>{k.rotation.set(Math.PI/2,0,s>0?-Math.PI/2+.05:Math.PI*.58-.05);k.scale.set(1,.74,1);})));
 add(BX(.03,.22,.014),hueso,0,1.2,.08);[-1,1].forEach(s=>limb([0,1.37,.06],[s*.2*kw,1.385,0],.014,.012,hueso,4));
 // cabeza: cuello, cráneo, mandíbula con dientes, cuencas con ascuas, nariz y pómulos
 const head=new T.Group();
 [0,1,2].forEach(i=>add(BX(.034,.03,.034),i%2?hueso:huesoD,0,1.41+i*.035,-.01,head));
 add(new T.SphereGeometry(.108,7,5),hueso,0,1.65,0,head,k=>k.scale.set(1,1.02,1.06));
 add(BX(.09,.06,.08),hueso,0,1.58,.045,head);add(BX(.11,.035,.09),huesoD,0,1.535,.03,head);[-1,1].forEach(s=>add(BX(.018,.06,.05),huesoD,s*.055,1.56,.0,head));
 for(let i=-3;i<=3;i++){add(BX(.011,.016,.01),diente,i*.0135,1.562,.088,head);add(BX(.011,.014,.01),diente,i*.0135,1.543,.085,head);}
 [-1,1].forEach(s=>{add(ico(.034),vacio,s*.046,1.655,.092,head,k=>k.scale.set(1,1.1,.6));add(ico(.014),mats.ojo,s*.046,1.655,.108,head);add(BX(.04,.014,.03),hueso,s*.07,1.612,.085,head);});
 add(new T.ConeGeometry(.013,.03,3),vacio,0,1.61,.108,head,k=>k.rotation.x=Math.PI);
 const ctx={add,limb,grp,ico,M,mats,upper,head,hero,rig};
 if(cfg.head)cfg.head(Object.assign({p:head},ctx));
 head.children.forEach(k=>k.position.y-=1.43);head.position.set(0,1.43,0);upper.add(head);rig.head=head;
 // mano de huesos: palma, cuatro dedos de dos falanges y pulgar
 function hand(p,h,side){
  const g=grp(p,...h),Y=new V(...h).normalize(),Zr=new V(0,0,1).addScaledVector(Y,-Y.z).normalize(),X=new V().crossVectors(Y,Zr);
  g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Zr));g.scale.setScalar(.95*tk);
  const hg=grp(g,0,0,0);hg.rotation.y=side*Math.PI/2;add(BX(.045,.06,.014),hueso,0,.035,0,hg);
  [-.017,-.006,.006,.017].forEach((x,i)=>{const f=grp(hg,x,.068,0);f.rotation.x=.3+i*.05;add(BX(.009,.034,.009),hueso,0,.017,0,f);const f2=grp(f,0,.034,0);f2.rotation.x=.45;add(BX(.008,.028,.008),huesoD,0,.014,0,f2);});
  const th=grp(hg,-side*.03,.02,0);th.rotation.set(.3,0,side*.55);add(BX(.011,.04,.011),hueso,0,.02,0,th);
  rig['hand'+(side>0?'L':'R')]=g;
 }
 // brazos: húmero → codo → cúbito y radio → mano
 function arm(n,[sh,el,ha]){
  const A=grp(upper,...sh),e=sub(el,sh),h=sub(ha,el);add(ico(.045*tk),hueso,0,0,0,A);limb([0,0,0],e,.03*tk,.025*tk,hueso,6,A);
  const E=grp(A,...e);add(ico(.036*tk),hueso,0,0,0,E);limb([.01,0,0],h,.02,.016,hueso,5,E);limb([-.01,0,0],mul(h,.95),.014,.011,huesoD,4,E);
  hand(E,h,n==='L'?1:-1);rig['arm'+n]=A;rig['elbow'+n]=E;
 }
 arm('L',cfg.poseL);arm('R',cfg.poseR);
 if(cfg.body)cfg.body(ctx);
 hero.scale.setScalar(cfg.sc||1);
 return {group:hero,rig,mats};
}

const grp0=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;};
/* =====================================================================
   EJÉRCITO DE ESQUELETOS — paleta común: hueso marfil, hierro oxidado, harapos verde petróleo y ascuas verdosas en las cuencas.
   Símbolo común: la calavera sobre un reloj de arena (escudos, capas y estandartes).
   Todas guardan su arma en rig.arma (soporte que se anima con los canales wx / wz).
   ===================================================================== */
const ES={hueso:0xd8d0b8,huesoD:0xb0a688,oxido:0x6a4a38,oxidoC:0x8a6a50,trapo:0x2f4a48,trapoD:0x1c2e2c,verde:0x6affd0,madera:0x5a4632};
const COL={hueso:ES.hueso,huesoD:ES.huesoD,ojo:ES.verde};
function sigilo({add,M},x,y,z,s=1,p){                           // calavera pequeña sobre dos tapas (reloj de arena)
 const m=M('sigilo',ES.hueso);
 add(new T.IcosahedronGeometry(.032*s,0),m,x,y+.02*s,z,p,k=>k.scale.set(1,1.1,.5));add(new T.BoxGeometry(.05*s,.012*s,.012),m,x,y-.03*s,z,p);
 add(new T.BoxGeometry(.075*s,.01*s,.012),m,x,y+.065*s,z,p);add(new T.BoxGeometry(.075*s,.01*s,.012),m,x,y-.05*s,z,p);
}
function espadaOx({add,M},p,len=.85,w=.075){                   // hoja oxidada con muescas
 const st=M('hoja',ES.oxidoC),gu=M('guarda',ES.oxido),cu=M('empu',0x2a2018);
 add(new T.BoxGeometry(w,len,.016),st,0,-len/2,0,p);add(new T.ConeGeometry(w/2,.1,4),st,0,-len-.05,0,p,k=>k.rotation.x=Math.PI);
 [.2,.45,.62].forEach((f,i)=>add(new T.BoxGeometry(.022,.035,.02),M('muesca',0x1a1410),(i%2?-1:1)*(w/2),-len*f,0,p));
 add(new T.BoxGeometry(.2+w,.035,.045),gu,0,0,0,p);add(new T.CylinderGeometry(.022,.022,.19,6),cu,0,.11,0,p);add(new T.IcosahedronGeometry(.032,0),gu,0,.22,0,p);
}
function harapo({add,M},x,y,z,w,h,rot=0){                      // jirón de tela con la punta rasgada
 const m=M('harapo',ES.trapo);m.side=T.DoubleSide;add(new T.BoxGeometry(w,h,.012),m,x,y,z,undefined,k=>k.rotation.z=rot);add(new T.ConeGeometry(w/2,.06,3),m,x,y-h/2-.03,z,undefined,k=>{k.rotation.x=Math.PI;k.rotation.z=rot;});
}

TT.LPSkel = { ES, COL, grp0, sigilo, espadaOx, harapo,
  make: function (cfg) { T = THREE; V = T.Vector3; const m = crearEsqueleto(cfg); delete m.mats.ojo; return m; } };   // ojo: material sin emisión, fuera de la lista de materiales que parpadean
})();
// FIN DE ARCHIVO
