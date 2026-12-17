// Jefe final esquelético (diseño del usuario, código original): VALDREK, el Rey Huesudo. Se registra como TT.LPModels.skelboss.
// Equipo: espada enorme oxidada con runas verdes en rig.arma (mano derecha), escudo colosal en el antebrazo izquierdo y arco de hueso a la espalda (rig.arco, rig.flecha, rig.cuerda).
// Usa el constructor de js/lpm_esqueleto.js (TT.LPSkel). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T;
const S = TT.LPSkel, ES = S.ES, COL = S.COL, sigilo = S.sigilo, espadaOx = S.espadaOx, harapo = S.harapo;
const CFG_ESQ_JEFE={
 col:COL,tk:1.35,kw:1.3,sc:1.5,
 poseL:[[.34,1.36,0],[.46,1.1,.04],[.46,.87,.08]],
 poseR:[[-.34,1.36,0],[-.46,1.1,.04],[-.46,.86,.09]],
 head({add,M,p}){const ox=M('corona',ES.oxido),oxC=M('coronaC',ES.oxidoC),hu=M('cuerno',ES.hueso),gm=M('gema',ES.verde,{emissive:new T.Color(0x2affb0),emissiveIntensity:1});
  add(new T.TorusGeometry(.12,.016,5,12),ox,0,1.74,0,p,k=>k.rotation.x=Math.PI/2);for(let i=0;i<9;i++){const a=i*Math.PI*2/9;add(new T.ConeGeometry(.026,.14+(i%2)*.07,4),i%2?oxC:ox,Math.sin(a)*.12,1.8+(i%2)*.03,Math.cos(a)*.12,p);}   // corona de púas
  [-1,1].forEach(s=>{add(new T.ConeGeometry(.045,.3,5),hu,s*.13,1.82,0,p,k=>k.rotation.z=-s*.9);add(new T.ConeGeometry(.035,.18,5),hu,s*.26,1.98,0,p,k=>k.rotation.z=-s*.25);});add(new T.IcosahedronGeometry(.03,0),gm,0,1.8,.12,p);
  for(let i=-2;i<=2;i++)add(new T.ConeGeometry(.02,.12,4),M('llamaE',ES.verde,{emissive:new T.Color(0x2affb0),emissiveIntensity:1}),i*.05,1.93,-.02,p);},                                                                          // llamas verdes sobre la corona
 body(c){const {add,limb,grp,M,rig,hero,mats}=c,ox=M('oxido',ES.oxido),oxC=M('oxidoC',ES.oxidoC),hu=M('hueso2',ES.hueso),cu=M('cuero',0x2a2018),vd=(n)=>M(n,ES.verde,{emissive:new T.Color(0x2affb0),emissiveIntensity:1.1});ox.side=T.DoubleSide;
  add(new T.BoxGeometry(.22,.3,.03),ox,0,1.18,.1,undefined,k=>k.rotation.x=.05);sigilo(c,0,1.2,.12,1.6);                                                                                              // placa pectoral sobre el esternón
  [-1,1].forEach(s=>{add(new T.SphereGeometry(.19,7,4,0,Math.PI*2,0,Math.PI*.5),ox,s*.34,1.4,0,undefined,k=>{k.rotation.z=-s*.45;k.scale.set(1,.75,1.05);});add(new T.IcosahedronGeometry(.07,0),hu,s*.4,1.52,.02,undefined,k=>k.scale.set(1,1.1,.9));
   [-1,0,1].forEach(i=>add(new T.ConeGeometry(.035,.16,4),oxC,s*.36+i*.08,1.55+(1-Math.abs(i))*.03,i*.06,undefined,k=>k.rotation.z=-s*.5));});                                                      // hombreras con calaveras y púas
  add(new T.BoxGeometry(.46,.1,.12),cu,0,.93,0);[-.2,-.07,.07,.2].forEach(x=>add(new T.IcosahedronGeometry(.035,0),hu,x,.92,.08));harapo(c,0,.64,.1,.34,.55);harapo(c,0,.62,-.09,.3,.5);                      // cinto de calaveras y taparrabos
  const capa=grp(rig.upper,0,1.45,-.2);rig.capa=capa;const tr=M('capa',ES.trapo);tr.side=T.DoubleSide;add(new T.BoxGeometry(.72,1.15,.03),tr,0,-.58,-.02,capa,k=>k.rotation.x=.06);[-.26,-.09,.09,.26].forEach((x,i)=>add(new T.ConeGeometry(.1,.3+i%2*.16,3),tr,x,-1.25,-.02,capa,k=>k.rotation.x=Math.PI));   // capa real rasgada
  // ESPADA enorme oxidada con runas verdes; vive en rig.espada
  const sock=grp(rig.elbowR,0,-.25,.05);rig.sockEsp=sock;rig.arma=sock;const es=grp(sock,0,0,0);rig.espada=es;espadaOx(c,es,1.55,.22);[.25,.6,.95,1.3].forEach(y=>add(new T.BoxGeometry(.02,.1,.06),vd('runa'),0,-y,.02,es));
  rig.sockEspSuelo=grp(hero,.95,1.62,.45);
  // ESCUDO colosal: tablones, aro de hierro oxidado, calavera central con ojos verdes y púas de hueso
  const esc=grp(rig.elbowL,-.04,-.08,.3);rig.escudo=esc;add(new T.CylinderGeometry(.56,.56,.07,10),M('tablon',ES.madera),0,0,0,esc,k=>k.rotation.x=Math.PI/2);add(new T.TorusGeometry(.56,.035,5,10),ox,0,0,.025,esc);
  for(let i=0;i<10;i++){const a=i*Math.PI/5;add(new T.ConeGeometry(.04,.16,4),hu,Math.sin(a)*.5,Math.cos(a)*.5,.06,esc,k=>k.rotation.x=Math.PI/2);}
  add(new T.IcosahedronGeometry(.15,0),hu,0,0,.08,esc,k=>k.scale.set(1,1.1,.7));[-1,1].forEach(s=>add(new T.IcosahedronGeometry(.03,0),c.mats.ojo,s*.055,.03,.17,esc));[-1,1].forEach(s=>add(new T.BoxGeometry(.06,.9,.03),ox,s*.22,0,.04,esc));
  // ARCO de hueso a la espalda: brazos curvos, cuerda verde tensable y flecha larga montada
  const sb=grp(rig.upper,0,1.1,-.34);sb.rotation.set(0,Math.PI/2,.5);rig.sockArcoEsp=sb;rig.sockArcoMano=grp(rig.upper,0,0,0);
  const arc=grp(sb,0,0,0);rig.arco=arc;add(new T.CylinderGeometry(.03,.03,.16,6),cu,0,0,0,arc);
  for(const s of [-1,1])for(let i=0;i<5;i++){const y0=s*(.07+i*.075),y1=s*(.07+(i+1)*.075),z0=-.1*Math.pow(i/5,2),z1=-.1*Math.pow((i+1)/5,2);limb([0,y0,z0],[0,y1,z1],.028,.022,i%2?hu:M('huesoA',ES.huesoD),5,arc);}
  const c1=new T.Mesh(new T.BoxGeometry(.008,1,.008),vd('cuerdaV')),c2=c1.clone();arc.add(c1,c2);rig.cuerda=[c1,c2];
  const fl=grp(arc,0,0,-.1);rig.flecha=fl;add(new T.CylinderGeometry(.014,.014,1.1,5),hu,0,0,.55,fl,k=>k.rotation.x=Math.PI/2);add(new T.ConeGeometry(.035,.12,4),vd('puntaV'),0,0,1.14,fl,k=>k.rotation.x=Math.PI/2);[-1,1].forEach(s=>add(new T.BoxGeometry(.006,.06,.1),vd('plumaV'),0,s*.025,.06,fl));
  const q=grp(rig.upper,.2,1.1,-.36);q.rotation.set(-.35,0,.4);add(new T.CylinderGeometry(.08,.07,.5,7),cu,0,0,0,q);for(let i=0;i<8;i++){const a=i*.8;add(new T.CylinderGeometry(.01,.01,.3,4),hu,Math.sin(a)*.035,.38,Math.cos(a)*.035,q);}add(new T.IcosahedronGeometry(.06,0),hu,0,.3,.1,q);   // carcaj con calavera
 }
};

TT.LPModels.skelboss = function () { T = THREE; return S.make(CFG_ESQ_JEFE); };
})();
// FIN DE ARCHIVO
