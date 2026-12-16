// Jefe final orco (diseño del usuario, código original): GORTHAK, Señor de la Horda. Se registra como TT.LPModels.orcboss (lo usa TT.LPFolk/TT.LPChar en batalla).
// Equipo: espada enorme en rig.arma (mano derecha), escudo colosal en el antebrazo izquierdo y arco de cuerno a la espalda (rig.arco, con rig.flecha y rig.cuerda).
// Usa las piezas comunes de js/lpm_orcos.js (TT.LPOrc). Solo vista.
window.TT = window.TT || {};
TT.LPModels = TT.LPModels || {};
(function () {
let T;
const O = TT.LPOrc, EO = O.EO, emblemaO = O.emblemaO, rasgosOrco = O.rasgosOrco, pielesO = O.pielesO, taparrabosO = O.taparrabosO, calaveraO = O.calaveraO, brazalesO = O.brazalesO;
const CFG_O_JEFE={
 col:{skin:0x54702e,hair:EO.pelo,shirt:0x4a3a2a,cuff:EO.cueroD,top:EO.hierro,bot:0x3a3228,boot:0x241a15,bootC:0x34261f,belt:EO.cueroD,gold:EO.hierroC,acc:EO.hueso,dark:0x1d1510},
 kw:1.5,lw:1.35,aw:1.7,sc:1.6,hipX:.125,
 poseL:[[.34,1.36,0],[.46,1.1,.04],[.46,.87,.08]],
 poseR:[[-.34,1.36,0],[-.46,1.1,.04],[-.46,.86,.09]],
 head(c){const {add,M,p}=c,fe=M('casco',EO.hierro),hu=M('cuerno',EO.hueso);rasgosOrco(c);
  add(new T.SphereGeometry(.145,8,5,0,Math.PI*2,0,Math.PI*.5),fe,0,1.705,0,p,k=>{k.rotation.x=-.25;k.scale.y=1.08;});add(new T.BoxGeometry(.16,.03,.014),fe,0,1.668,.14,p);
  [-1,1].forEach(s=>{add(new T.ConeGeometry(.06,.36,5),hu,s*.15,1.83,0,p,k=>k.rotation.z=-s*.95);add(new T.ConeGeometry(.05,.22,5),hu,s*.3,1.99,0,p,k=>k.rotation.z=-s*.25);add(new T.BoxGeometry(.02,.1,.1),fe,s*.125,1.6,.02,p);});   // cuernos enormes
  [-2,-1,0,1,2].forEach(i=>add(new T.ConeGeometry(.02,.1,4),fe,i*.05,1.84-Math.abs(i)*.015,0,p));                                                                                                 // corona de púas
  add(new T.BoxGeometry(.012,.08,.006),M('cicatriz',0x2a1a10),.06,1.6,.12,p,k=>k.rotation.z=.5);add(new T.BoxGeometry(.03,.012,.006),M('pintura',EO.pintura),-.06,1.66,.12,p);},
 body(c){const {add,limb,grp,M,rig,hero,mats}=c,fe=M('hierro',EO.hierro),feC=M('hierroC',EO.hierroC),cu=M('cuero',EO.cueroD),hu=M('hueso',EO.hueso),roja=M('runaR',0xff5a2a);fe.side=T.DoubleSide;
  roja.emissive=new T.Color(0xff3a10);roja.emissiveIntensity=1.1;
  add(new T.CylinderGeometry(.226,.185,.46,1,1,true,-.35,.7),M('pecho',EO.hierro),0,1.115,0,undefined,k=>k.scale.z=.72);
  [[1.28,.3,.24],[1.05,.28,.18]].forEach(([y,w,hh])=>add(new T.BoxGeometry(w,hh,.016),fe,0,y,.17-(1.28-y)*.05,undefined,k=>k.rotation.x=.056));emblemaO(c,0,1.28,.195,1.7);              // coraza de placas con el emblema
  [-1,1].forEach(s=>{add(new T.SphereGeometry(.19,7,4,0,Math.PI*2,0,Math.PI*.5),fe,s*.38,1.38,0,undefined,k=>{k.rotation.z=-s*.45;k.scale.set(1,.75,1.05);});[-1,0,1].forEach(i=>add(new T.ConeGeometry(.035,.16,4),feC,s*.38+i*.08,1.52+(1-Math.abs(i))*.03,i*.06,undefined,k=>k.rotation.z=-s*.5));});   // hombreras con púas
  pielesO(c,1.43,2);limb([-.25,1.33,.12],[.25,1.1,.15],.022,.022,feC,4);limb([.25,1.33,.12],[-.25,1.1,.15],.022,.022,feC,4);                                                                   // mantón de pieles y cadenas
  add(new T.BoxGeometry(.5,.11,.13),cu,0,.93,0);[-.26,-.13,.13,.26].forEach(x=>calaveraO(c,x,.9,.1,1.5));taparrabosO(c,.46);brazalesO(c,[0,-.23,.04],[0,-.23,.04]);
  for(let i=0;i<7;i++)add(new T.IcosahedronGeometry(.02,0),hu,-.13+i*.045,1.33-Math.abs(i-3)*.014,.17,undefined);                                                                               // collar de huesecillos
  // ESPADA enorme: hoja ancha con dientes de sierra y runas rojas; vive en rig.espada (puede viajar a otro soporte)
  const sock=grp(rig.elbowR,0,-.25,.05);rig.sockEsp=sock;rig.arma=sock;const es=grp(sock,0,0,0);rig.espada=es;
  add(new T.BoxGeometry(.22,1.55,.05),fe,0,-.8,0,es);add(new T.BoxGeometry(.04,1.5,.055),M('canal',0x1a1a1e),0,-.8,0,es);add(new T.ConeGeometry(.11,.22,4),fe,0,-1.66,0,es,k=>k.rotation.x=Math.PI);
  for(let i=0;i<7;i++)add(new T.ConeGeometry(.03,.09,3),feC,.13,-.25-i*.2,0,es,k=>k.rotation.z=-Math.PI/2);[.25,.6,.95,1.3].forEach(y=>add(new T.BoxGeometry(.02,.1,.06),roja,0,-y,0,es));
  add(new T.BoxGeometry(.62,.11,.15),feC,0,0,0,es);[-1,1].forEach(s=>add(new T.ConeGeometry(.04,.2,4),feC,s*.36,.04,0,es,k=>k.rotation.z=-s*1.1));add(new T.BoxGeometry(.075,.32,.075),cu,0,.2,0,es);calaveraO(c,0,.42,0,1.6);
  rig.sockEspSuelo=grp(hero,.95,1.62,.45);                                                                                                                                                      // soporte: espada clavada en el suelo
  // ESCUDO colosal atado al antebrazo izquierdo: tablones, aro de hierro, calavera con colmillos y púas
  const esc=grp(rig.elbowL,-.04,-.08,.3);rig.escudo=esc;add(new T.CylinderGeometry(.56,.56,.07,10),M('tablon',0x5a4026),0,0,0,esc,k=>k.rotation.x=Math.PI/2);add(new T.TorusGeometry(.56,.035,5,10),fe,0,0,.025,esc);
  for(let i=0;i<10;i++){const a=i*Math.PI/5;add(new T.ConeGeometry(.04,.16,4),feC,Math.sin(a)*.5,Math.cos(a)*.5,.06,esc,k=>k.rotation.x=Math.PI/2);}
  add(new T.IcosahedronGeometry(.14,0),hu,0,0,.08,esc,k=>k.scale.set(1,1.1,.7));[-1,1].forEach(s=>{add(new T.IcosahedronGeometry(.03,0),M('vacioO',0x0a0a0a),s*.05,.02,.17,esc);add(new T.ConeGeometry(.025,.12,4),hu,s*.05,-.12,.14,esc,k=>k.rotation.x=Math.PI);});
  [-1,1].forEach(s=>add(new T.BoxGeometry(.06,.9,.03),fe,s*.22,0,.04,esc));
  // ARCO de cuerno (a la espalda): brazos curvos, empuñadura, cuerda tensable y flecha larga montada
  const sb=grp(rig.upper,0,1.1,-.34);sb.rotation.set(0,Math.PI/2,.5);rig.sockArcoEsp=sb;rig.sockArcoMano=grp(rig.upper,0,0,0);
  const arc=grp(sb,0,0,0);rig.arco=arc;add(new T.CylinderGeometry(.03,.03,.16,6),cu,0,0,0,arc);
  for(const s of [-1,1])for(let i=0;i<5;i++){const y0=s*(.07+i*.075),y1=s*(.07+(i+1)*.075),z0=-.1*Math.pow(i/5,2),z1=-.1*Math.pow((i+1)/5,2);limb([0,y0,z0],[0,y1,z1],.026,.02,i%2?hu:M('cuernoO',0x8a7a5a),5,arc);}
  [-1,1].forEach(s=>add(new T.ConeGeometry(.02,.07,4),feC,0,s*.47,-.105,arc,k=>k.rotation.x=s>0?0:Math.PI));
  const c1=new T.Mesh(new T.BoxGeometry(.008,1,.008),M('cuerda',0xd8cfae)),c2=c1.clone();arc.add(c1,c2);rig.cuerda=[c1,c2];
  const fl=grp(arc,0,0,-.1);rig.flecha=fl;add(new T.CylinderGeometry(.014,.014,1.1,5),M('flecha',0x8a7a5a),0,0,.55,fl,k=>k.rotation.x=Math.PI/2);add(new T.ConeGeometry(.035,.12,4),feC,0,0,1.14,fl,k=>k.rotation.x=Math.PI/2);[-1,1].forEach(s=>add(new T.BoxGeometry(.006,.06,.1),M('pluma',EO.pintura),0,s*.025,.06,fl));
  const q=grp(rig.upper,.2,1.1,-.36);q.rotation.set(-.35,0,.4);add(new T.CylinderGeometry(.08,.07,.5,7),cu,0,0,0,q);for(let i=0;i<8;i++){const a=i*.8;add(new T.CylinderGeometry(.01,.01,.3,4),M('flechaQ',0x8a7a5a),Math.sin(a)*.035,.38,Math.cos(a)*.035,q);add(new T.BoxGeometry(.04,.07,.006),M('pluma',EO.pintura),Math.sin(a)*.035,.55,Math.cos(a)*.035,q);}   // carcaj
 }

};
TT.LPModels.orcboss = function () { T = THREE; O.init(); return TT.LPModels.base(CFG_O_JEFE); };
})();
// FIN DE ARCHIVO
