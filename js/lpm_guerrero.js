// Tom con armadura de milicia (diseño del usuario, código original del laboratorio de animaciones), con espada en la vaina y escudo a la espalda. Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T, V;
function crearTomasGuerrero(){
 const mats={};
 const M=(n,c)=>mats[n]=new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.95,metalness:0});
 const skin=M('skin',0xe0ac84),hair=M('hair',0x5a3a22),linen=M('linen',0xa89c78),cuff=M('cuff',0xd2c29c),
 vestM=M('vest',0x6a4a2c),pants=M('pants',0x6a4e36),boot=M('boot',0x3e2a1c),bootC=M('bootc',0x5a4130),
 belt=M('belt',0x3a2616),gold=M('gold',0x7d8085),bag=M('bag',0x9a6b3c),flap=M('flap',0x85592f),
 red=M('red',0xb23a2e),dark=M('dark',0x1d1510),strap=M('strap',0x4a3320),button=M('button',0x7a5a3a),leather=M('leather',0x5c4029),iron=M('iron',0x474a4f),rivet=M('rivet',0x9a9ca0),wood=M('wood',0x7a5230),shieldM=M('shield',0x59683f);
 vestM.side=T.DoubleSide;iron.side=T.DoubleSide;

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

 // piernas: cadera → rodilla → tobillo (con bota)
 [['L',1],['R',-1]].forEach(([n,s])=>{
  const H=grp(hero,s*.09,.86,0);
  limb([0,0,0],[0,-.3,0],.082,.072,pants,6,H);
  const K=grp(H,0,-.3,0);limb([0,0,0],[0,-.32,0],.072,.062,pants,6,K);
  limb([0,-.06,0],[0,-.24,0],.079,.071,leather,6,K);limb([0,-.06,0],[0,-.09,0],.083,.081,iron,6,K);limb([0,-.21,0],[0,-.24,0],.075,.073,iron,6,K);
  const A=grp(K,0,-.32,0);A.rotation.y=s*.22;
  limb([0,-.22,0],[0,.01,0],.072,.068,boot,6,A);
  limb([0,.01,0],[0,.07,0],.084,.08,bootC,6,A);
  add(new T.BoxGeometry(.115,.07,.17),boot,0,-.205,.04,A);
  add(ico(.058),boot,0,-.2,.13,A,k=>k.scale.set(1,.65,1.1));
  rig['leg'+n]=H;rig['knee'+n]=K;rig['ankle'+n]=A;
 });

 // pelvis, torso, chaleco (abierto delante) y hombreras que cubren los hombros
 add(new T.CylinderGeometry(.17,.175,.16,8),pants,0,.82,0,upper,k=>k.scale.z=.72);
 add(new T.CylinderGeometry(.2,.165,.52,8),linen,0,1.13,0,upper,k=>k.scale.z=.72);
 add(new T.CylinderGeometry(.222,.18,.5,10,1,true,.35,Math.PI*2-.7),vestM,0,1.115,0,upper,k=>k.scale.z=.72);
 [-1,1].forEach(s=>add(ico(.09),vestM,s*.225,1.37,0,upper,k=>k.scale.set(1,.85,1.1)));
 // canesú del chaleco: cubre clavículas y base del cuello
 add(new T.CylinderGeometry(.185,.215,.07,10,1,true,.35,Math.PI*2-.7),vestM,0,1.395,0,upper,k=>k.scale.z=.72);
 // botones de la camisa
 [1.32,1.26,1.2].forEach(y=>add(new T.CylinderGeometry(.015,.015,.01,6),button,0,y,.128,upper,k=>k.rotation.x=Math.PI/2));
 // === armadura de milicia: peto de cuero con placas de hierro remachadas y hombreras ===
 add(new T.CylinderGeometry(.226,.185,.46,1,1,true,-.35,.7),vestM,0,1.115,0,upper,k=>k.scale.z=.72);
 add(new T.CylinderGeometry(.185,.215,.07,1,1,true,-.35,.7),vestM,0,1.395,0,upper,k=>k.scale.z=.72);
 const zf=y=>.1251+(y-.865)*.0556+.007;
 [[1.26,.13,.19],[1.05,.12,.12]].forEach(([y,w,hh])=>{
  add(new T.BoxGeometry(w,hh,.012),iron,0,y,zf(y),upper,k=>k.rotation.x=.056);
  [-1,1].forEach(a=>[-1,1].forEach(b=>add(ico(.011),rivet,a*(w/2-.015),y+b*(hh/2-.015),zf(y)+.008)));
 });
 [-1,1].forEach(s=>{
  add(new T.SphereGeometry(.115,7,4,0,Math.PI*2,0,Math.PI*.5),iron,s*.25,1.375,0,upper,k=>{k.rotation.z=-s*.45;k.scale.set(1,.75,1.05);});
  add(new T.SphereGeometry(.098,7,3,0,Math.PI*2,0,Math.PI*.5),iron,s*.275,1.33,0,upper,k=>{k.rotation.z=-s*.6;k.scale.set(1,.7,1.05);});
  add(ico(.011),rivet,s*.215,1.43,.03);add(ico(.011),rivet,s*.29,1.375,.04);
 });
 // cinturón y bolsita trasera
 add(new T.CylinderGeometry(.2,.195,.11,10),belt,0,.9,0,upper,k=>k.scale.z=.74);
 [-.9,-.45,.45,.9].forEach(a=>add(ico(.009),rivet,.19*Math.sin(a),.9,.1407*Math.cos(a)+.003));
 add(new T.BoxGeometry(.075,.075,.025),gold,0,.9,.152);
 add(new T.BoxGeometry(.09,.09,.05),bag,.16,.84,-.1,upper,k=>k.rotation.y=-.9);

 // daga humilde en la cadera derecha (conserva el pivote rig.satchel)
 const sat=grp(upper,-.225,.9,0);rig.satchel=sat;
 limb([0,-.05,0],[0,-.27,0],.027,.014,leather,5,sat);
 add(new T.BoxGeometry(.075,.014,.03),iron,0,-.05,0,sat);
 add(new T.BoxGeometry(.028,.075,.028),wood,0,-.005,0,sat);
 add(ico(.02),iron,0,.04,0,sat);
 add(new T.BoxGeometry(.03,.02,.03),iron,0,-.27,0,sat);
 // correa cruzada desde el hombro izquierdo (+X) hasta el zurrón en la cadera derecha
 const S=[.16,1.44,0];
 [[S,[.15,1.37,.17]],[[.15,1.37,.17],[0,1.12,.17]],[[0,1.12,.17],[-.235,.9,.08]],
  [S,[.14,1.37,-.15]],[[.14,1.37,-.15],[0,1.12,-.15]],[[0,1.12,-.15],[-.235,.9,-.08]]]
  .forEach(([a,b])=>limb(a,b,.017,.017,strap,4,upper));
 // escudo de madera con aro de hierro: grupo propio, colgado de un soporte en la espalda (rig.escudoBack)
 const escudoBack=grp(upper,0,1.08,-.175);rig.escudoBack=escudoBack;
 const shield=grp(escudoBack,0,0,0);rig.shield=shield;
 add(new T.CylinderGeometry(.22,.22,.035,10),shieldM,0,0,0,shield,k=>k.rotation.x=Math.PI/2);
 add(new T.TorusGeometry(.22,.017,5,10),iron,0,0,0,shield);
 add(new T.SphereGeometry(.055,6,3,0,Math.PI*2,0,Math.PI/2),iron,0,0,-.0175,shield,k=>k.rotation.x=-Math.PI/2);
 [-.08,.08].forEach(x=>add(new T.BoxGeometry(.008,.38,.004),leather,x,0,-.0195,shield));
 add(new T.BoxGeometry(.2,.04,.03),leather,0,0,.03,shield);   // asa interior

 // cabeza (pivote en la base del cuello)
 const head=new T.Group();
 add(new T.CylinderGeometry(.05,.055,.1,6),skin,0,1.43,0,head);
 add(new T.SphereGeometry(.125,7,5),skin,0,1.6,0,head,k=>k.scale.set(1,1.1,1.02));
 [-1,1].forEach(s=>add(ico(.03),skin,s*.125,1.6,0,head));
 add(new T.SphereGeometry(.137,7,5,0,Math.PI*2,0,Math.PI*.56),hair,0,1.625,-.02,head,k=>{k.rotation.x=-.62;k.scale.y=1.08;});
 for(let i=0;i<7;i++){const a=-1.3+i*.43;
  add(new T.ConeGeometry(.034,.085,4),hair,Math.sin(a)*.1,1.7+Math.cos(a)*.015,Math.cos(a)*.085,head,k=>k.rotation.set(Math.cos(a)*.7,0,-Math.sin(a)*.7));}
 add(new T.ConeGeometry(.04,.09,4),hair,.07,1.71,.1,head,k=>k.rotation.x=1.9);
 add(new T.ConeGeometry(.035,.08,4),hair,-.04,1.72,.1,head,k=>k.rotation.x=1.7);
 [-1,1].forEach(s=>{
  add(ico(.016),dark,s*.047,1.628,.113,head,k=>k.scale.set(1,1.3,.8));
  add(new T.BoxGeometry(.05,.012,.01),hair,s*.047,1.653,.113,head,k=>k.rotation.z=s*.2);
  add(new T.BoxGeometry(.02,.01,.008),dark,s*.034,1.572,.115,head,k=>k.rotation.z=s*.6);
 });
 add(new T.ConeGeometry(.02,.05,4),skin,0,1.6,.127,head,k=>k.rotation.x=Math.PI/2);
 add(new T.BoxGeometry(.05,.01,.008),dark,0,1.565,.116,head);
 [-1,1].forEach(s=>{add(new T.BoxGeometry(.03,.009,.012),dark,s*.02,1.582,.123,head,k=>k.rotation.z=-s*.1);add(new T.BoxGeometry(.02,.007,.011),dark,s*.043,1.575,.12,head,k=>k.rotation.z=-s*.35);});   // bigote fino
 head.children.forEach(c=>c.position.y-=1.43);head.position.set(0,1.43,0);upper.add(head);rig.head=head;

 // brazos: hombro → codo (manga remangada) ; el codo es hijo del hombro
 // mano: palma + 4 dedos ligeramente curvados + pulgar (pivote en la muñeca, hija del codo)
 function hand(p,h,side){
  const g=grp(p,...h),Y=new V(...h).normalize(),Zr=new V(0,0,1).addScaledVector(Y,-Y.z).normalize(),X=new V().crossVectors(Y,Zr);
  g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Zr));
  const hg=grp(g,0,0,0);hg.rotation.y=side*Math.PI/2;
  add(new T.BoxGeometry(.07,.075,.032),skin,0,.04,0,hg);
  [-.0255,-.0085,.0085,.0255].forEach((x,i)=>{const L=[.05,.06,.056,.042][i],f=grp(hg,x,.0775,0);f.rotation.x=.4+i*.04;
   add(new T.BoxGeometry(.017,L,.02),skin,0,L/2,0,f);});
  const th=grp(hg,-side*.04,.02,0);th.rotation.set(.3,0,side*.5);
  add(new T.BoxGeometry(.022,.05,.022),skin,0,.025,0,th);
  rig['hand'+(side>0?'L':'R')]=g;
 }
 function arm(n,sh,el,ha,ribbon){
  const A=grp(upper,...sh),e=sub(el,sh),h=sub(ha,el);
  limb([0,0,0],e,.056,.052,linen,6,A);
  const E=grp(A,...e);
  limb(mul(e,-.12),mul(h,.14),.064,.064,cuff,6,E);
  limb(mul(h,.1),h,.046,.038,skin,6,E);
  limb(mul(h,.22),mul(h,.64),.057,.051,leather,6,E);limb(mul(h,.3),mul(h,.35),.061,.06,iron,6,E);limb(mul(h,.55),mul(h,.6),.058,.056,iron,6,E);
  hand(E,h,n==='L'?1:-1);
  if(ribbon){limb(mul(h,.72),mul(h,.86),.05,.05,red,6,E);
   const p=mul(h,.79);add(new T.BoxGeometry(.03,.06,.025),red,p[0]-.04,p[1]-.02,p[2],E,k=>k.rotation.z=.6);}
  rig['arm'+n]=A;rig['elbow'+n]=E;
 }
 arm('L',[.235,1.36,0],[.38,1.12,-.05],[.27,.95,.06]);       // mano en la cadera
 arm('R',[-.235,1.36,0],[-.34,1.1,.03],[-.34,.86,.07],true); // brazo relajado con cinta roja


 // espada de guerrero (mismo metal que el reloj de arena): vive en la vaina (rig.vaina) y vuela a la mano al atacar
 const steel=M('steel',0x9aa0a6),vein=M('vein',0xe8b64a);
 const vaina=grp(upper,.2,.9,-.07);vaina.rotation.set(.12,0,.12);rig.vaina=vaina;
 add(new T.BoxGeometry(.095,.92,.05),leather,0,-.47,0,vaina);add(new T.BoxGeometry(.11,.05,.06),iron,0,-.03,0,vaina);add(new T.ConeGeometry(.05,.07,5),iron,0,-.96,0,vaina,k=>k.rotation.x=Math.PI);
 const sword=grp(vaina,0,0,0);rig.sword=sword;
 add(new T.BoxGeometry(.075,.9,.016),steel,0,-.45,0,sword);add(new T.BoxGeometry(.014,.82,.019),vein,0,-.45,0,sword);add(new T.ConeGeometry(.0375,.1,4),steel,0,-.95,0,sword,k=>k.rotation.x=Math.PI);
 add(new T.BoxGeometry(.26,.035,.045),iron,0,0,0,sword);add(new T.CylinderGeometry(.022,.022,.2,6),wood,0,.12,0,sword);
 add(new T.ConeGeometry(.045,.06,6),steel,0,.275,0,sword,k=>k.rotation.x=Math.PI);add(new T.ConeGeometry(.045,.06,6),steel,0,.215,0,sword);
 return {group:hero,rig,mats};
}
TT.LPModels.warrior = function (fight) { T = THREE; V = T.Vector3; return crearTomasGuerrero(); };
})();
// FIN DE ARCHIVO
