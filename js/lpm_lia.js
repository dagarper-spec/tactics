// Lía (maga) (diseño del usuario, código original). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T, V;
function crearNovia(fight){
 const mats={};
 const M=(n,c)=>mats[n]=new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.95,metalness:0});
 const skin=M('skin',0xe6b894),hair=M('hair',0x2e1d15),linen=M('linen',0xede2c8),cuff=M('cuff',0xd6c7a2),
 bodice=M('bodice',0x8e4f3a),skirt=M('skirt',0x4e6044),apron=M('apron',0xe3d6b8),sock=M('sock',0xb59b78),
 boot=M('boot',0x4a3022),bootC=M('bootc',0x6a4a35),belt=M('belt',0x3a2616),gold=M('gold',0xb08d3c),
 ribbon=M('ribbon',0xd6a640),dark=M('dark',0x1d1510),lip=M('lip',0xb5605a),button=M('button',0x7a5a3a);
 bodice.side=T.DoubleSide;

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

 // piernas: cadera → rodilla → tobillo (medias de lana y botas)
 [['L',1],['R',-1]].forEach(([n,s])=>{
  const H=grp(hero,s*.08,.86,0);
  limb([0,0,0],[0,-.3,0],.075,.066,sock,6,H);
  const K=grp(H,0,-.3,0);limb([0,0,0],[0,-.32,0],.066,.058,sock,6,K);
  const A=grp(K,0,-.32,0);A.rotation.y=s*.2;
  limb([0,-.22,0],[0,.01,0],.066,.062,boot,6,A);
  limb([0,.01,0],[0,.07,0],.078,.074,bootC,6,A);
  add(new T.BoxGeometry(.105,.065,.16),boot,0,-.205,.04,A);
  add(ico(.052),boot,0,-.2,.12,A,k=>k.scale.set(1,.65,1.1));
  rig['leg'+n]=H;rig['knee'+n]=K;rig['ankle'+n]=A;
 });

 // falda, delantal, faja con lazo
 add(new T.CylinderGeometry(.15,.17,.16,8),skirt,0,.84,0,upper,k=>k.scale.z=.72);
 add(new T.CylinderGeometry(.17,.29,.4,10),skirt,0,.7,0,upper,k=>k.scale.z=.85);
 add(new T.BoxGeometry(.2,.34,.015),apron,0,.72,.19,upper,k=>k.rotation.x=-.3);
 add(new T.CylinderGeometry(.168,.164,.06,10),belt,0,.9,0,upper,k=>k.scale.z=.74);
 add(new T.BoxGeometry(.05,.05,.02),gold,0,.9,.126);
 [-1,1].forEach(s=>add(new T.BoxGeometry(.07,.035,.015),ribbon,s*.04,.9,-.125,upper,k=>k.rotation.z=s*.5));
 add(new T.BoxGeometry(.03,.03,.02),ribbon,0,.9,-.125);

 // torso, corpiño abierto delante, canesú abierto y hombreras
 add(new T.CylinderGeometry(.185,.15,.5,8),linen,0,1.14,0,upper,k=>k.scale.z=.72);
 add(new T.CylinderGeometry(.2,.162,.46,10,1,true,.35,Math.PI*2-.7),bodice,0,1.12,0,upper,k=>k.scale.z=.72);
 add(new T.CylinderGeometry(.175,.2,.07,10,1,true,.35,Math.PI*2-.7),bodice,0,1.395,0,upper,k=>k.scale.z=.72);
 [-1,1].forEach(s=>add(ico(.082),bodice,s*.212,1.37,0,upper,k=>k.scale.set(1,.85,1.1)));
 [1.32,1.26,1.2].forEach(y=>add(new T.CylinderGeometry(.014,.014,.01,6),button,0,y,.122,upper,k=>k.rotation.x=Math.PI/2));

 // cabeza (pivote en la base del cuello): pelo oscuro, flequillo, mechones y trenza
 const head=new T.Group();
 add(new T.CylinderGeometry(.045,.05,.1,6),skin,0,1.43,0,head);
 add(new T.SphereGeometry(.12,7,5),skin,0,1.6,0,head,k=>k.scale.set(1,1.1,1.02));
 [-1,1].forEach(s=>add(ico(.028),skin,s*.12,1.6,0,head));
 add(new T.SphereGeometry(.132,7,5,0,Math.PI*2,0,Math.PI*.56),hair,0,1.625,-.02,head,k=>{k.rotation.x=-.62;k.scale.y=1.08;});
 for(let i=0;i<7;i++){const a=-1.3+i*.43;
  add(new T.ConeGeometry(.032,.08,4),hair,Math.sin(a)*.095,1.69+Math.cos(a)*.015,Math.cos(a)*.08,head,k=>k.rotation.set(Math.cos(a)*.7,0,-Math.sin(a)*.7));}
 add(new T.ConeGeometry(.04,.09,4),hair,.06,1.705,.1,head,k=>k.rotation.x=1.9);
 add(new T.ConeGeometry(.035,.08,4),hair,-.05,1.71,.1,head,k=>k.rotation.x=1.7);
 [-1,1].forEach(s=>add(new T.ConeGeometry(.04,.15,4),hair,s*.115,1.57,.02,head,k=>{k.rotation.x=Math.PI;k.rotation.z=-s*.08;}));
 for(let i=0;i<6;i++)add(ico(.045-i*.003),hair,(i%2?.012:-.012),1.52-i*.065,-.125-i*.012,head,k=>k.scale.set(1,1.3,1));
 add(new T.BoxGeometry(.05,.035,.04),ribbon,0,1.14,-.19,head);
 [-1,1].forEach(s=>{
  add(ico(.016),dark,s*.046,1.628,.11,head,k=>k.scale.set(1,1.3,.8));
  add(new T.BoxGeometry(.045,.01,.01),hair,s*.046,1.653,.111,head,k=>k.rotation.z=s*.18);
  add(new T.BoxGeometry(.018,.01,.008),lip,s*.03,1.572,.113,head,k=>k.rotation.z=s*.6);
 });
 add(new T.ConeGeometry(.018,.045,4),skin,0,1.6,.124,head,k=>k.rotation.x=Math.PI/2);
 add(new T.BoxGeometry(.045,.01,.008),lip,0,1.565,.114,head);
 head.children.forEach(c=>c.position.y-=1.43);head.position.set(0,1.43,0);upper.add(head);rig.head=head;

 // mano: palma + 4 dedos ligeramente curvados + pulgar (pivote en la muñeca)
 function hand(p,h,side){
  const g=grp(p,...h),Y=new V(...h).normalize(),Zr=new V(0,0,1).addScaledVector(Y,-Y.z).normalize(),X=new V().crossVectors(Y,Zr);
  g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Zr));g.scale.setScalar(.9);
  const hg=grp(g,0,0,0);hg.rotation.y=side*Math.PI/2;
  add(new T.BoxGeometry(.07,.075,.032),skin,0,.04,0,hg);
  [-.0255,-.0085,.0085,.0255].forEach((x,i)=>{const L=[.05,.06,.056,.042][i],f=grp(hg,x,.0775,0);f.rotation.x=.4+i*.04;
   add(new T.BoxGeometry(.017,L,.02),skin,0,L/2,0,f);});
  const th=grp(hg,-side*.04,.02,0);th.rotation.set(.3,0,side*.5);
  add(new T.BoxGeometry(.022,.05,.022),skin,0,.025,0,th);
  rig['hand'+(side>0?'L':'R')]=g;
 }
 // brazos: hombro → codo (manga remangada); el codo es hijo del hombro
 function arm(n,sh,el,ha,rib){
  const A=grp(upper,...sh),e=sub(el,sh),h=sub(ha,el);
  limb([0,0,0],e,.05,.047,linen,6,A);
  const E=grp(A,...e);
  limb(mul(e,-.12),mul(h,.14),.058,.058,cuff,6,E);
  limb(mul(h,.1),h,.042,.035,skin,6,E);
  hand(E,h,n==='L'?1:-1);
  if(rib){limb(mul(h,.72),mul(h,.86),.045,.045,ribbon,6,E);
   const p=mul(h,.79);add(new T.BoxGeometry(.03,.055,.025),ribbon,p[0]+.04,p[1]-.02,p[2],E,k=>k.rotation.z=-.6);}
  rig['arm'+n]=A;rig['elbow'+n]=E;
 }
 arm('R',[-.215,1.36,0],fight?[-.31,1.1,.03]:[-.36,1.12,-.05],fight?[-.31,.87,.07]:[-.25,.95,.06]);       // mano en la cadera
 arm('L',[.215,1.36,0],[.31,1.1,.03],[.31,.87,.07],true);       // brazo relajado con cinta

 hero.scale.setScalar(.95);
 return {group:hero,rig,mats};
}
TT.LPModels.mage = function (fight) { T = THREE; V = T.Vector3; return crearNovia(fight); };
})();
// FIN DE ARCHIVO
