// Interior de la taberna (código original del usuario): suelo de tablones, muro con ventanas, barra, estantería, mesas, velas y motas de polvo.
// TT.VNTavern.make(mesas) devuelve { group, update(t, dt), blobTex, dispose() }; mesas = lista de [x,z]. Solo vista.
window.TT = window.TT || {};
TT.VNTavern = {
  make: function (mesas) {
    const T = THREE, K = TT.VNKit.make(), { hash, MS, MB, BX, CY, IC, instanciar, dotTex, blobTex } = K;
function crearTaberna(mesas){
 const env=new T.Group(),upd=[],flamas=[];
 const mk=(g,m,x,y,z,p,o)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);k.castShadow=k.receiveShadow=true;(p||env).add(k);if(o)o(k);return k;};
 const wood=MS(0x6b4a2e),woodD=MS(0x4a3220),woodL=MS(0x8a6540),iron=MS(0x3a3a40),ironL=MS(0x6a6d72),clay=MS(0x9a5a3a),cloth=MS(0xe6dcc3),wax=MS(0xefe2bd);
 const stones=[];
 const flama=(x,y,z,p)=>{const f=mk(new T.ConeGeometry(.018,.06,5),MB(0xffc24a),x,y,z,p,k=>k.castShadow=false);flamas.push(f);return f;};
 const vela=(x,y,z,p)=>{mk(CY(.022,.022,.1,6),wax,x,y+.05,z,p);flama(x,y+.13,z,p);};
 const jarra=(x,y,z,p)=>{mk(CY(.05,.045,.11,8),wood,x,y+.055,z,p);mk(CY(.052,.052,.015,8),ironL,x,y+.09,z,p);};
 const botella=(x,y,z,c,p)=>{const m=MS(c);mk(CY(.04,.045,.16,7),m,x,y+.08,z,p);mk(CY(.016,.03,.08,6),m,x,y+.2,z,p);};
 const taburete=(x,z,h=.48)=>{mk(CY(.19,.2,.06,8),woodL,x,h,z);[0,2.1,4.2].forEach(a=>mk(BX(.05,h,.05),wood,x+Math.sin(a)*.12,h/2,z+Math.cos(a)*.12,env,k=>{k.rotation.z=Math.cos(a)*.1;k.rotation.x=-Math.sin(a)*.1;}));};

 /* --- suelo de tablones (longitudes y tonos variados, una sola llamada de dibujo) --- */
 const tab=[];for(let i=-15;i<15;i++)for(let z0=-9-hash(i,1)*2.3;z0<13;z0+=2.3){const sh=.82+hash(i,z0)*.3;tab.push({p:[i*.34+.17,-.03,z0+1.15],s:[.345,.06,2.3],c:[.5*sh,.34*sh,.21*sh]});}
 instanciar(tab,BX(1,1,1),MS(0xffffff),env);
 mk(BX(40,.04,34),MS(0x3a2818),0,-.06,2,env,k=>k.castShadow=false);                                  // fondo oscuro bajo los tablones: sin rendijas claras

 /* --- muro del fondo: zócalo de piedra, entramado de madera, ventanas --- */
 for(let r=0,y=0;y<1.2;r++,y+=.3)for(let x=-15-(r%2)*.3;x<15;x+=.6){const sh=.8+hash(x,y)*.3;stones.push({p:[x+.3,y+.15,-7.15+(hash(y,x)-.3)*.05],s:[.6,.3,.3],c:[.44*sh,.4*sh,.36*sh]});}
 mk(BX(32,3.75,.2),MS(0xcdb89a),0,3.075,-7.3);mk(BX(32,1.25,.2),MS(0x2e2822),0,.6,-7.2,env,k=>k.castShadow=false);   // argamasa oscura tras las piedras del zócalo
 for(let x=-14;x<=14;x+=2.0)mk(BX(.22,3.75,.24),wood,x,3.0,-7.18);
 [1.3,3.0,4.7].forEach(y=>mk(BX(32,.2,.26),woodD,0,y,-7.15));
 [-3.0,.2,3.1].forEach(x=>{mk(BX(1.5,1.7,.1),MB(0xeaf5ff),x,2.4,-7.17,env,k=>k.castShadow=false);
  mk(BX(1.7,.1,.16),woodL,x,1.5,-7.1);mk(BX(1.7,.1,.14),wood,x,3.3,-7.12);[-.8,.8].forEach(s=>mk(BX(.1,1.8,.14),wood,x+s,2.4,-7.12));
  mk(BX(.06,1.7,.12),wood,x,2.4,-7.1);mk(BX(1.5,.06,.12),wood,x,2.4,-7.1);
  [-1,1].forEach(s=>mk(BX(.26,1.5,.08),MS(0x8a3a2a),x+s*.95,2.45,-7.05,env,k=>k.rotation.z=s*.04));});     // cortinas
 mk(BX(32,.1,14),woodD,0,4.88,-2,env,k=>k.castShadow=false);                                                                          // techo
 [-6,-3.6,-1.2,1.2,3.6].forEach(z=>mk(BX(32,.24,.3),wood,0,4.68,z,env,k=>k.castShadow=false));                                         // vigas
 [-4,0,4].forEach(x=>mk(BX(.22,.22,14),woodD,x,4.5,-2,env,k=>k.castShadow=false));
 [-2.6,2.6].forEach(x=>[-1,1].forEach(s=>mk(BX(1.4,.18,.18),woodD,x+s*.7,4.15,-6.9,env,k=>k.rotation.z=-s*.6)));

 /* --- barra de madera con jarras, botellas y platos --- */
 const bar=new T.Group();bar.position.set(1.35,0,-1.75);env.add(bar);
 mk(BX(3.0,1.0,.7),woodD,0,.5,0,bar);mk(BX(3.2,.08,.82),woodL,0,1.04,.02,bar);mk(CY(.04,.04,3.0,6),ironL,0,.18,.4,bar,k=>k.rotation.z=Math.PI/2);
 for(let i=0;i<10;i++)mk(BX(.26,.8,.03),i%2?wood:woodL,-1.3+i*.29,.52,.36,bar);
 [-1.1,-.75,.95].forEach(x=>jarra(x,1.08,.05,bar));[[-.4,.1],[1.3,0],[1.45,.12]].forEach(([x,z],i)=>botella(x,1.08,z,i%2?0x3f6a3a:0x6a3a1a,bar));
 mk(CY(.13,.1,.02,8),clay,.35,1.09,.12,bar);mk(IC(.06),MS(0xc79a5a),.35,1.12,.12,bar,k=>k.scale.y=.7);vela(-.1,1.08,.0,bar);
 mk(CY(.15,.15,.34,8),wood,.75,1.25,-.1,bar,k=>k.rotation.z=Math.PI/2);[.62,.88].forEach(x=>mk(CY(.16,.16,.03,8),ironL,x,1.25,-.1,bar,k=>k.rotation.z=Math.PI/2));mk(BX(.04,.1,.04),iron,.75,1.15,.08,bar);   // barrilete con grifo
 [.5,1.9].forEach(x=>taburete(x,-.85));                                                                       // taburetes en la barra

 /* --- estantería trasera con barriles, vasijas y botellas; hierbas colgadas --- */
 const est=new T.Group();est.position.set(1.35,0,-3.5);env.add(est);
 [-1.35,1.35].forEach(x=>mk(BX(.12,3.4,.4),wood,x,1.7,0,est));[1.0,1.9,2.8].forEach(y=>mk(BX(2.8,.08,.42),woodL,0,y,0,est));mk(BX(2.8,3.4,.05),woodD,0,1.7,-.2,est);
 [-.9,-.3,.3,.9].forEach(x=>{mk(CY(.2,.2,.45,8),wood,x,1.28,0,est,k=>k.rotation.z=Math.PI/2);mk(CY(.205,.205,.04,8),ironL,x-.12,1.28,0,est,k=>k.rotation.z=Math.PI/2);});   // barriles tumbados
 [-1,-.55,-.1,.35,.8,1.1].forEach((x,i)=>{mk(CY(.07,.09,.16,7),clay,x,2.0,0,est);mk(IC(.1),clay,x,2.1,0,est,k=>k.scale.set(1,.9,1));});                                     // vasijas
 [-1.1,-.7,-.3,.2,.6,1.0].forEach((x,i)=>botella(x,2.84,0,[0x3f6a3a,0x6a3a1a,0x2f4a6a][i%3],est));
 [-1,1].forEach(s=>[0,.18,.36].forEach((d,i)=>mk(new T.ConeGeometry(.06,.3,5),MS(i%2?0x6a8a3a:0xa89a4a),s*.8+d*s*.5,3.9-i*.04,-3.2+0,env,k=>k.rotation.x=Math.PI)));                         // hierbas colgadas

 /* --- mesas, taburetes y velas repartidas por la sala --- */
 mesas.forEach(([x,z],i)=>{mk(CY(.55,.55,.07,9),woodL,x,.76,z);mk(CY(.08,.1,.7,6),wood,x,.37,z);mk(CY(.3,.32,.05,8),woodD,x,.03,z);vela(x-.12,.8,z-.05);
  if(i%2)jarra(x+.18,.8,z+.1);else mk(CY(.1,.08,.015,8),clay,x+.2,.8,z+.05);});
 [[-2.2,-6.2],[3.6,-3.2],[-.1,-6.6]].forEach(([x,z])=>barril(x,z));
 function barril(x,z){mk(CY(.3,.3,.75),wood,x,.375,z);[.2,.55].forEach(y=>mk(CY(.315,.315,.05),ironL,x,y,z));}

 /* --- iluminación ambiental: lámpara sobre la barra y araña de velas --- */
 mk(BX(.03,1,.03),ironL,1.2,4.2,-1.9);const lam=mk(BX(.26,.34,.26),iron,1.2,3.5,-1.9);mk(BX(.18,.24,.18),MB(0xffc070),1.2,3.5,-1.9,env,k=>k.castShadow=false);
 const rueda=new T.Group();rueda.position.set(-.5,3.95,-3.2);env.add(rueda);mk(new T.TorusGeometry(.5,.03,4,12),iron,0,0,0,rueda,k=>k.rotation.x=Math.PI/2);mk(BX(.02,.7,.02),ironL,0,.35,0,rueda);
 for(let i=0;i<6;i++){const a=i*Math.PI/3;mk(CY(.025,.025,.1,6),wax,Math.sin(a)*.5,.06,Math.cos(a)*.5,rueda);const f=mk(new T.ConeGeometry(.02,.07,5),MB(0xffc24a),Math.sin(a)*.5,.15,Math.cos(a)*.5,rueda,k=>k.castShadow=false);flamas.push(f);}
 [-4.3,4.6].forEach(x=>{mk(BX(.12,.3,.1),iron,x,2.4,-7.05);flama(x,2.6,-7.0);});

 /* --- motas de polvo en la luz --- */
 const NM=70,mp=new Float32Array(NM*3);for(let i=0;i<NM;i++){mp[i*3]=(hash(i,1)-.5)*7;mp[i*3+1]=.5+hash(i,2)*3.2;mp[i*3+2]=-5+hash(i,3)*6;}
 const mg=new T.BufferGeometry();mg.setAttribute('position',new T.BufferAttribute(mp,3));
 env.add(new T.Points(mg,new T.PointsMaterial({size:.05,map:dotTex,color:0xffd9a0,transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending})));
 instanciar(stones,BX(1,1,1),MS(0xffffff),env);
 upd.push((t,dt)=>{flamas.forEach((f,i)=>{const s=1+.25*Math.sin(t*10+i*2.3)+.1*Math.sin(t*23+i);f.scale.set(1,s,1);});
  for(let i=0;i<NM;i++){mp[i*3+1]+=Math.sin(t*.4+i)*.0007+.0004;mp[i*3]+=Math.sin(t*.3+i*2)*.0006;if(mp[i*3+1]>3.9)mp[i*3+1]=.5;}mg.attributes.position.needsUpdate=true;});
 return {group:env,update:(t,dt)=>upd.forEach(f=>f(t,dt))};
}
    const r = crearTaberna(mesas);
    return { group: r.group, update: r.update, blobTex: blobTex, dispose: K.dispose };
  }
};
// FIN DE ARCHIVO
