// Ejército de espectros (enemigos del usuario, código original): constructor de espectros translúcidos y piezas comunes. Se usa desde js/lpm_espectros2.js.
// crearEspectro(cfg) -> { group, rig, mats }; mismo rig que el resto + extras: fm (materiales que se desvanecen), cola, capa, ojoMat. Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T, V;
function crearEspectro(cfg){
 const mats={},c=cfg.col,kw=cfg.kw||1,fm=[];
 // material translúcido con brillo propio; todos se registran en fm para poder desvanecerlos
 const M=(n,col,o0=.6,emis=0x1a4a6a,ei=.5)=>{const m=new T.MeshStandardMaterial({color:col,flatShading:true,roughness:.8,transparent:true,opacity:o0,emissive:new T.Color(emis),emissiveIntensity:ei,depthWrite:false,side:T.DoubleSide});m.userData.o0=o0;m.userData.keepEi=true;fm.push(m);return mats[n]=m;};
 const niebla=M('niebla',c.niebla,.55),nieblaC=M('nieblaC',c.niebla,.8,0x3a8aa8,.8),sombra=M('sombra',c.sombra,.85,0x0a1020,.2),vacio=M('vacio',0x05070f,.95,0x000000,0);
 const ojo=new T.MeshBasicMaterial({color:c.ojo,transparent:true,opacity:1});ojo.userData.o0=1;fm.push(ojo);mats.ojo=ojo;
 const hero=new T.Group(),upper=new T.Group();hero.add(upper);
 const rig={upper,fm,ojoMat:ojo};
 const add=(g,m,x,y,z,p,o)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);(p||upper).add(k);if(o)o(k);return k;};
 const limb=(a,b,r1,r2,m,seg,p)=>{a=new V(...a);b=new V(...b);const d=b.clone().sub(a),len=d.length();
  const k=new T.Mesh(new T.CylinderGeometry(r2,r1,len,seg||6),m);k.position.copy(a).addScaledVector(d,.5);k.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());(p||upper).add(k);return k;};
 const ico=r=>new T.IcosahedronGeometry(r,0),BX=(w,h,d)=>new T.BoxGeometry(w,h,d);
 const grp=(parent,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;};
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,s)=>a.map(v=>v*s);

 // piernas: pivotes invisibles (el motor de poses los anima, pero el espectro no tiene piernas)
 [['L',1],['R',-1]].forEach(([n,s])=>{const H=grp(hero,s*.085,.86,0),K=grp(H,0,-.3,0),A=grp(K,0,-.32,0);rig['leg'+n]=H;rig['knee'+n]=K;rig['ankle'+n]=A;});
 // cuerpo: cola de jirones que ondea (grupo rig.cola, en la cintura) y torso de niebla
 const cola=grp(hero,0,.95,0);rig.cola=cola;
 add(new T.ConeGeometry(.22,.75,8,1,true),niebla,0,-.4,0,cola,k=>{k.rotation.x=Math.PI;k.scale.z=.8;});add(new T.ConeGeometry(.13,.7,6,1,true),nieblaC,0,-.38,0,cola,k=>{k.rotation.x=Math.PI;k.scale.z=.8;});
 for(let i=0;i<9;i++){const a=i*Math.PI*2/9,l=.18+(i%3)*.12;add(new T.ConeGeometry(.045,l,4),niebla,Math.sin(a)*.17,-.78-l/2+.08,Math.cos(a)*.14,cola,k=>{k.rotation.x=Math.PI;k.rotation.z=Math.sin(a)*.2;});}
 add(new T.CylinderGeometry(.19,.14,.55,8),niebla,0,1.12,0,upper,k=>k.scale.z=.72);add(new T.CylinderGeometry(.15,.15,.2,8),nieblaC,0,.9,0,upper,k=>k.scale.z=.7);
 [-1,1].forEach(s=>add(ico(.09),niebla,s*.225*kw,1.36,0,upper,k=>k.scale.set(1,.8,1.1)));add(new T.CylinderGeometry(.06,.08,.1,6),niebla,0,1.45,0);
 // cabeza: cráneo de sombra con ojos de luz alargados (el tocado lo pone cada unidad)
 const head=new T.Group();
 add(new T.SphereGeometry(.112,7,5),sombra,0,1.64,0,head,k=>k.scale.set(1,1.1,1.05));
 [-1,1].forEach(s=>{add(ico(.026),ojo,s*.045,1.65,.1,head,k=>{k.scale.set(1.5,.7,.6);k.rotation.z=s*.35;});});
 const ctx={add,limb,grp,ico,M,mats,upper,head,hero,rig};
 if(cfg.head)cfg.head(Object.assign({p:head},ctx));
 head.children.forEach(k=>k.position.y-=1.43);head.position.set(0,1.43,0);upper.add(head);rig.head=head;
 // mano espectral: palma y cuatro garras largas y curvas
 function hand(p,h,side){
  const g=grp(p,...h),Y=new V(...h).normalize(),Zr=new V(0,0,1).addScaledVector(Y,-Y.z).normalize(),X=new V().crossVectors(Y,Zr);
  g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Zr));g.scale.setScalar(1.05);
  const hg=grp(g,0,0,0);hg.rotation.y=side*Math.PI/2;add(BX(.05,.06,.015),nieblaC,0,.035,0,hg);
  [-.018,-.006,.006,.018].forEach((x,i)=>{const f=grp(hg,x,.065,0);f.rotation.x=.35+i*.05;add(new T.ConeGeometry(.01,.09+(i%2)*.02,4),nieblaC,0,.045,0,f);});
  const th=grp(hg,-side*.032,.02,0);th.rotation.set(.3,0,side*.6);add(new T.ConeGeometry(.011,.06,4),nieblaC,0,.03,0,th);
  rig['hand'+(side>0?'L':'R')]=g;
 }
 // brazos: mangas que se estrechan hacia la muñeca, con un jirón colgando del codo
 function arm(n,[sh,el,ha]){
  const A=grp(upper,...sh),e=sub(el,sh),h=sub(ha,el);limb([0,0,0],e,.065,.05,niebla,6,A);
  const E=grp(A,...e);limb([0,0,0],h,.05,.03,niebla,6,E);add(new T.ConeGeometry(.075,.3,5),niebla,0,-.15,0,E,k=>k.rotation.x=Math.PI);hand(E,h,n==='L'?1:-1);
  rig['arm'+n]=A;rig['elbow'+n]=E;
 }
 arm('L',cfg.poseL);arm('R',cfg.poseR);
 if(cfg.body)cfg.body(ctx);
 hero.scale.setScalar(cfg.sc||1);
 return {group:hero,rig,mats};
}
/* =====================================================================
   EJÉRCITO DE ESPECTROS — paleta común: niebla azul cian translúcida, sombra azul marino, armadura espectral pálida y ojos de luz.
   Símbolo común: una llama fantasma. Todos flotan (base hy), ondean y se desvanecen al morir.
   Todas guardan su arma en rig.arma (soporte que se anima con los canales wx / wz).
   ===================================================================== */
const EE={niebla:0x9fd8e8,sombra:0x1a2038,armad:0x7a9ab8,luz:0xcfffff,ojo:0x9affff};
const COLE={niebla:EE.niebla,sombra:EE.sombra,ojo:EE.ojo};
function llamaE({add,M},x,y,z,s=1,p){                          // símbolo: llama fantasma dentro de un aro
 add(new T.ConeGeometry(.03*s,.08*s,5),M('llama',EE.luz,.95,0x5affff,1),x,y,z,p);add(new T.TorusGeometry(.055*s,.007*s,4,10),M('aro',EE.luz,.9,0x5affff,1),x,y-.005*s,z,p);
}
function espadaE({add,M},p,len=.85,w=.075){                    // hoja de luz fría con empuñadura de sombra
 const h=M('hojaE',EE.luz,.9,0x5affff,1.1),g=M('guardaE',EE.armad,.8,0x2a5a7a,.6);
 add(new T.BoxGeometry(w,len,.016),h,0,-len/2,0,p);add(new T.ConeGeometry(w/2,.1,4),h,0,-len-.05,0,p,k=>k.rotation.x=Math.PI);
 add(new T.BoxGeometry(.2+w,.035,.045),g,0,0,0,p);add(new T.CylinderGeometry(.022,.022,.19,6),M('empuE',EE.sombra,.9,0x0a1020,.2),0,.11,0,p);add(new T.IcosahedronGeometry(.032,0),g,0,.22,0,p);
}
function jironesE({add,M},y,r,n,largo,z0=0){                   // flecos de niebla colgando alrededor de un punto
 const m=M('nieblaC',EE.niebla,.8,0x3a8aa8,.8);for(let i=0;i<n;i++){const a=i*Math.PI*2/n,l=largo*(.7+(i%3)*.25);add(new T.ConeGeometry(r*.28,l,4),m,Math.sin(a)*r,y-l/2,Math.cos(a)*r*.8+z0,undefined,k=>k.rotation.x=Math.PI);}
}
TT.LPGhost = { EE, COLE, llamaE, espadaE, jironesE,
  make: function (cfg) { T = THREE; V = T.Vector3; const m = crearEspectro(cfg); delete m.mats.ojo; m.rig.fm.forEach(x => { if (x.emissive) x.emissiveIntensity *= 0.4; }); return m; } };   // ojo: material básico sin emisión, fuera de la lista de materiales que parpadean (sigue en rig.fm)
})();
// FIN DE ARCHIVO
