// Constructor común de los amigos (diseño del usuario, código original). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T, V;
function crearPersonaje(cfg){
 const mats={},c=cfg.col,kw=cfg.kw||1,lw=cfg.lw||1,aw=cfg.aw||1;
 const M=(n,col)=>mats[n]=new T.MeshStandardMaterial({color:col,flatShading:true,roughness:.95,metalness:0});
 const skin=M('skin',c.skin),hair=M('hair',c.hair),linen=M('linen',c.shirt),cuff=M('cuff',c.cuff),
 top=M('top',c.top),bot=M('bot',c.bot),boot=M('boot',c.boot),bootC=M('bootc',c.bootC),belt=M('belt',c.belt),
 gold=M('gold',c.gold),acc=M('acc',c.acc),dark=M('dark',c.dark),button=M('button',0x7a5a3a),lip=M('lip',c.lip||c.dark);
 top.side=T.DoubleSide;
 const hero=new T.Group(),upper=new T.Group();hero.add(upper);
 const rig={upper};
 const add=(g,m,x,y,z,p,o)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);k.castShadow=k.receiveShadow=true;(p||upper).add(k);if(o)o(k);return k;};
 const limb=(a,b,r1,r2,m,seg,p)=>{a=new V(...a);b=new V(...b);const d=b.clone().sub(a),len=d.length();
  const k=new T.Mesh(new T.CylinderGeometry(r2,r1,len,seg||6),m);
  k.position.copy(a).addScaledVector(d,.5);k.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());
  k.castShadow=k.receiveShadow=true;(p||upper).add(k);return k;};
 const ico=r=>new T.IcosahedronGeometry(r,0);
 const grp=(parent,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;};
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,s)=>a.map(v=>v*s);
 const legM=cfg.skirt?M('sock',c.sock||c.bot):bot;

 // piernas: cadera → rodilla → tobillo
 [['L',1],['R',-1]].forEach(([n,s])=>{
  const H=grp(hero,s*(cfg.hipX||.09),.86,0);
  limb([0,0,0],[0,-.3,0],.08*lw,.07*lw,legM,6,H);
  const K=grp(H,0,-.3,0);limb([0,0,0],[0,-.32,0],.07*lw,.062*lw,legM,6,K);
  const A=grp(K,0,-.32,0);A.rotation.y=s*.22;
  limb([0,-.22,0],[0,.01,0],.072*lw,.068*lw,boot,6,A);
  limb([0,.01,0],[0,.07,0],.084*lw,.08*lw,bootC,6,A);
  add(new T.BoxGeometry(.115*lw,.07,.17),boot,0,-.205,.04,A);
  add(ico(.058*lw),boot,0,-.2,.13,A,k=>k.scale.set(1,.65,1.1));
  rig['leg'+n]=H;rig['knee'+n]=K;rig['ankle'+n]=A;
 });

 // cadera, falda opcional, torso, chaleco abierto, canesú y hombreras
 add(new T.CylinderGeometry(.17,.175,.16,8),bot,0,.82,0,upper,k=>k.scale.set(kw,1,.72));
 if(cfg.skirt){const q=cfg.skirt;add(new T.CylinderGeometry(q[0],q[1],q[2],10),bot,0,q[3],0,upper,k=>k.scale.z=.85);}
 add(new T.CylinderGeometry(.2,.165,.52,8),linen,0,1.13,0,upper,k=>k.scale.set(kw,1,.72));
 add(new T.CylinderGeometry(.222,.18,.5,10,1,true,.35,Math.PI*2-.7),top,0,1.115,0,upper,k=>k.scale.set(kw,1,.72));
 add(new T.CylinderGeometry(.185,.215,.07,10,1,true,.35,Math.PI*2-.7),top,0,1.395,0,upper,k=>k.scale.set(kw,1,.72));
 [-1,1].forEach(s=>add(ico(.085),top,s*.225*kw,1.37,0,upper,k=>k.scale.set(1,.85,1.1)));
 [1.32,1.26,1.2].forEach(y=>add(new T.CylinderGeometry(.015,.015,.01,6),button,0,y,.128,upper,k=>k.rotation.x=Math.PI/2));
 add(new T.CylinderGeometry(.196,.19,.065,10),belt,0,.9,0,upper,k=>k.scale.set(kw,1,.74));
 add(new T.BoxGeometry(.055,.05,.02),gold,0,.9,.152);

 // cabeza (pivote en la base del cuello)
 const head=new T.Group();
 add(new T.CylinderGeometry(.05,.055,.1,6),skin,0,1.43,0,head);
 add(new T.SphereGeometry(.125,7,5),skin,0,1.6,0,head,k=>k.scale.set(1,1.1,1.02));
 [-1,1].forEach(s=>add(ico(.03),skin,s*.125,1.6,0,head));
 [-1,1].forEach(s=>{
  add(ico(.016),dark,s*.047,1.628,.113,head,k=>k.scale.set(1,1.3,.8));
  add(new T.BoxGeometry(.05,.012,.01),hair,s*.047,1.653,.113,head,k=>k.rotation.z=s*.2);
  add(new T.BoxGeometry(.02,.01,.008),lip,s*.034,1.572,.115,head,k=>k.rotation.z=s*.6);
 });
 add(new T.ConeGeometry(.02,.05,4),skin,0,1.6,.127,head,k=>k.rotation.x=Math.PI/2);
 add(new T.BoxGeometry(.05,.01,.008),lip,0,1.565,.116,head);
 const ctx={add,limb,grp,ico,M,mats,upper,head,hero,rig};
 cfg.head(Object.assign({p:head},ctx));
 head.children.forEach(k=>k.position.y-=1.43);head.position.set(0,1.43,0);upper.add(head);rig.head=head;

 // mano: palma + 4 dedos curvados + pulgar; brazos con manga remangada
 function hand(p,h,side){
  const g=grp(p,...h),Y=new V(...h).normalize(),Zr=new V(0,0,1).addScaledVector(Y,-Y.z).normalize(),X=new V().crossVectors(Y,Zr);
  g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Zr));g.scale.setScalar(.92*aw);
  const hg=grp(g,0,0,0);hg.rotation.y=side*Math.PI/2;
  add(new T.BoxGeometry(.07,.075,.032),skin,0,.04,0,hg);
  [-.0255,-.0085,.0085,.0255].forEach((x,i)=>{const L=[.05,.06,.056,.042][i],f=grp(hg,x,.0775,0);f.rotation.x=.4+i*.04;
   add(new T.BoxGeometry(.017,L,.02),skin,0,L/2,0,f);});
  const th=grp(hg,-side*.04,.02,0);th.rotation.set(.3,0,side*.5);
  add(new T.BoxGeometry(.022,.05,.022),skin,0,.025,0,th);
  rig['hand'+(side>0?'L':'R')]=g;
 }
 function arm(n,[sh,el,ha]){
  const A=grp(upper,...sh),e=sub(el,sh),h=sub(ha,el);
  limb([0,0,0],e,.056*aw,.052*aw,linen,6,A);
  const E=grp(A,...e);
  limb(mul(e,-.12),mul(h,.14),.064*aw,.064*aw,cuff,6,E);
  limb(mul(h,.1),h,.046*aw,.038*aw,skin,6,E);
  hand(E,h,n==='L'?1:-1);
  if(cfg.ribbon===n){limb(mul(h,.72),mul(h,.86),.05*aw,.05*aw,acc,6,E);
   const p=mul(h,.79);add(new T.BoxGeometry(.03,.06,.025),acc,p[0]+(n==='L'?.04:-.04),p[1]-.02,p[2],E,k=>k.rotation.z=n==='L'?-.6:.6);}
  rig['arm'+n]=A;rig['elbow'+n]=E;
 }
 arm('L',cfg.poseL);arm('R',cfg.poseR);
 if(cfg.body)cfg.body(ctx);
 hero.scale.setScalar(cfg.sc||1);
 return {group:hero,rig,mats};
}
TT.LPModels.base = function (cfg) { T = THREE; V = T.Vector3; return crearPersonaje(cfg); };
})();
// FIN DE ARCHIVO
