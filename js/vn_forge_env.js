// Interior de la herrería (código original del usuario): suelo, muros, fragua con llamas y chispas, yunque, bancos, barriles y herramientas.
// TT.VNForge.make() devuelve { group, update(t, dt), blobTex, dispose() }. Solo vista.
window.TT = window.TT || {};
TT.VNForge = {
  make: function () {
    const T = THREE, K = TT.VNKit.make(), { hash, MS, MB, BX, CY, IC, instanciar, dotTex, blobTex } = K;
function crearHerreria(){
 const env=new T.Group(),upd=[];
 const mk=(g,m,x,y,z,p,o)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);k.castShadow=k.receiveShadow=true;(p||env).add(k);if(o)o(k);return k;};
 const wood=MS(0x6b4a2e),woodD=MS(0x4a3220),woodL=MS(0x8a6540),iron=MS(0x3a3a40),ironL=MS(0x6a6d72),leather=MS(0x8a5a32),sack=MS(0xa88a5a),clay=MS(0x9a5a3a),ink=MS(0x1a0f0a);
 const stones=[],stone=(x0,x1,y0,y1,zc,d,seed)=>{            // mampostería: hiladas de bloques con relieve y variación de tono
  for(let r=0,y=y0;y<y1-.01;r++,y+=.3){const h=Math.min(.3,y1-y);for(let x=x0-(r%2)*.25;x<x1-.01;x+=.5){const xa=Math.max(x,x0),xb=Math.min(x+.5,x1),w=xb-xa;if(w<.08)continue;
   const k=hash(xa+seed,y*7),sh=.78+k*.3;stones.push({p:[(xa+xb)/2,y+h/2,zc+(hash(y,xa)-.3)*.05],s:[w-.03,h-.03,d],c:[.42*sh,.38*sh,.34*sh]});}}};

 /* --- suelo de losas con tablero grande y variación de tono --- */
 const tiles=[];for(let i=-7;i<7;i++)for(let j=-3;j<11;j++){const ch=((i>>1)+(j>>1))&1,sh=.86+.13*ch+hash(i,j)*.1;tiles.push({p:[i+.5,-.04,j+.5],s:[.97,.08,.97],c:[.46*sh,.31*sh,.2*sh]});}
 instanciar(tiles,BX(1,1,1),MS(0xffffff),env);

 /* --- muro del fondo: zócalo de piedra, tablones, travesaños, postes y soporte --- */
 stone(-7,7,0,1.5,-2.95,.3,3);
 const planks=[];for(let x=-7;x<7;x+=.34){const sh=.8+hash(x,2)*.35;planks.push({p:[x+.17,3.15,-3.0],s:[.32,3.3,.1],c:[.4*sh,.28*sh,.18*sh]});}
 instanciar(planks,BX(1,1,1),MS(0xffffff),env);
 [2.55,3.5].forEach(y=>mk(BX(14,.16,.18),woodD,0,y,-2.88));
 [-2.7,2.7].forEach(x=>mk(BX(.26,4.8,.26),wood,x,2.4,-2.78));
 mk(BX(14,.1,9),woodD,0,4.88,1);                                  // techo
 [-2.4,-.6,1.2,3].forEach(z=>mk(BX(14,.24,.3),wood,0,4.68,z));      // vigas
 [-3,0,3].forEach(x=>mk(BX(.2,.2,9),woodD,x,4.52,1));               // cabios
 [[-2,-.588],[2,.588]].forEach(([x,a])=>mk(BX(1.5,.2,.2),woodD,x,4.1,-2.6,env,k=>k.rotation.z=a)); // jabalcones
 mk(new T.PlaneGeometry(3.6,3.4),MB(0x000000,{transparent:true,opacity:.38}),0,3.3,-2.9,env,k=>{k.castShadow=false;});   // hollín tras la campana

 /* --- fragua central --- */
 stone(-1.5,-.8,.45,1.35,-1.95,1.3,11);stone(.8,1.5,.45,1.35,-1.95,1.3,17);   // jambas
 stone(-1.5,1.5,0,.45,-1.95,1.3,23);stone(-1.5,1.5,1.35,1.7,-1.95,1.3,29);   // base y dintel
 mk(BX(1.6,.9,.06),ink,0,.9,-2.58);                                           // fondo del hogar
 mk(BX(3.4,.14,1.5),MS(0x6a625a),0,1.77,-1.95);                               // repisa
 mk(BX(3.3,.1,.14),woodD,0,1.66,-1.27);                                        // viga bajo la repisa
 mk(new T.CylinderGeometry(.5,1.56,1.5,4,1,false,Math.PI/4),MS(0x3a3836),0,2.6,-2.0,env,k=>k.scale.z=.55);   // campana
 mk(new T.CylinderGeometry(1.58,1.6,.14,4,1,false,Math.PI/4),iron,0,1.92,-2.0,env,k=>k.scale.z=.55);   // banda remachada
 for(let x=-1.05;x<=1.06;x+=.26)mk(IC(.03),ironL,x,1.92,-1.37);
 [-1.1,1.1].forEach(x=>mk(BX(.12,1.6,.12),wood,x,2.6,-1.62,env,k=>k.rotation.z=-x*.34));   // vigas de la campana
 mk(BX(.8,1.6,.6),MS(0x5a544c),0,4.1,-2.25);                                    // chimenea
 [3.5,4.2].forEach(y=>mk(BX(.86,.08,.66),iron,0,y,-2.25));
 // brasas, llamas y resplandor
 const coals=[];for(let i=0;i<16;i++){const m=MB(0xff6a1a);coals.push(m);mk(IC(.05+hash(i,1)*.05),m,(hash(i,2)-.5)*1.3,.5+hash(i,3)*.08,-2.35+hash(i,4)*.7,env,k=>{k.castShadow=false;k.scale.y=.6;});}
 mk(BX(1.5,.03,.8),MB(0xff5a14),0,.465,-1.95,env,k=>k.castShadow=false);
 const flames=[];[[-.4,-2.1,.42],[0,-2.0,.55],[.4,-2.15,.4],[-.1,-1.75,.3],[.25,-1.8,.28]].forEach(([x,z,h],i)=>{const f=mk(new T.ConeGeometry(.13,h,5),MB(i%2?0xffc24a:0xff8a2a,{transparent:true,opacity:.9}),x,.47+h/2,z,env,k=>k.castShadow=false);flames.push(f);});
 mk(new T.CircleGeometry(2.5,24),MB(0xff7a28,{transparent:true,opacity:.17,blending:T.AdditiveBlending,depthWrite:false}),0,.03,-.4,env,k=>{k.rotation.x=-Math.PI/2;k.castShadow=false;});
 // fuelle junto al fuego (con tobera hacia el hogar)
 const fu=new T.Group();fu.position.set(1.95,0,-1.85);env.add(fu);
 mk(BX(.85,.06,.55),wood,0,.88,0,fu,k=>k.rotation.z=.16);mk(BX(.85,.06,.55),wood,0,.46,0,fu);mk(BX(.7,.4,.5),leather,0,.67,0,fu);
 [.56,.67,.78].forEach(y=>mk(BX(.72,.025,.52),woodD,0,y,0,fu));mk(BX(.55,.05,.05),woodD,.65,.98,0,fu,k=>k.rotation.z=.5);
 const tob=new T.Mesh(CY(.04,.03,.9,5),iron);tob.position.set(1.15,.62,-1.85);tob.rotation.z=Math.PI/2;env.add(tob);
 // carbonera y lingotes junto a la fragua
 mk(BX(.7,.4,.5),woodD,-2.0,.2,-1.55);for(let i=0;i<12;i++)mk(IC(.06+hash(i,9)*.05),ink,-2.15+hash(i,5)*.35,.42,-1.7+hash(i,6)*.3);
 for(let r=0;r<3;r++)for(let c=0;c<3-r;c++)mk(BX(.36,.06,.1),ironL,1.3+c*.38+r*.19-.2,.05+r*.07,-1.0);

 /* --- zona de trabajo: tronco, yunque, herramientas, temple --- */
 const an=new T.Group();an.position.set(.78,0,.05);env.add(an);
 mk(CY(.31,.35,.55,8),wood,0,.275,0,an);mk(CY(.3,.3,.02,8),woodL,0,.56,0,an);
 mk(BX(.5,.12,.26),iron,0,.62,0,an);mk(BX(.28,.18,.2),iron,0,.77,0,an);mk(BX(.7,.1,.25),ironL,0,.91,0,an);
 mk(new T.ConeGeometry(.1,.34,5),ironL,-.5,.91,0,an,k=>k.rotation.z=Math.PI/2);mk(BX(.1,.05,.2),iron,.4,.88,0,an);mk(BX(.04,.02,.04),ink,.2,.97,0,an);
 const hot=mk(BX(.34,.03,.06),MS(0x8a4a2a,{emissive:0xff5a1a,emissiveIntensity:1.3}),-.1,.975,.02,an);                     // pieza al rojo
 mk(BX(.3,.03,.05),ironL,.2,.975,.02,an);
 mk(BX(.45,.035,.035),wood,.1,.995,-.08,an,k=>k.rotation.y=.3);mk(BX(.1,.09,.09),iron,.3,1.0,-.14,an);                      // martillo
 [-1,1].forEach(s=>mk(BX(.03,.7,.03),ironL,.42,.4,.3,an,k=>{k.rotation.z=s*.1;k.rotation.x=.3;}));                         // tenazas apoyadas
 mk(BX(.06,1.0,.02),ironL,-.35,.55,.28,an,k=>k.rotation.z=-.3);mk(BX(.26,.04,.04),iron,-.45,.2,.28,an,k=>k.rotation.z=-.3);   // espada apoyada
 const tr=new T.Group();tr.position.set(2.25,0,-.85);env.add(tr);                                                           // cubo de temple (agua)
 mk(BX(.95,.34,.42),woodD,0,.17,0,tr);mk(new T.PlaneGeometry(.8,.3),MS(0x2a4a5a,{emissive:0x1a2a33,flatShading:false,transparent:true,opacity:.93}),0,.3,0,tr,k=>{k.rotation.x=-Math.PI/2;k.castShadow=false;});
 mk(new T.PlaneGeometry(.5,.18),MB(0xff8a3a,{transparent:true,opacity:.14,blending:T.AdditiveBlending,depthWrite:false}),-.1,.305,0,tr,k=>{k.rotation.x=-Math.PI/2;k.castShadow=false;});
 [[-2.3,-.6],[-2.05,-.3]].forEach(([x,z])=>{mk(CY(.13,.1,.26,8,true),woodD,x,.13,z,env,k=>k.material=MS(0x4a3220,{side:T.DoubleSide}));mk(new T.CircleGeometry(.11,8),MS(0x2a4a5a,{flatShading:false}),x,.2,z,env,k=>{k.rotation.x=-Math.PI/2;});mk(new T.TorusGeometry(.12,.012,4,8,Math.PI),ironL,x,.26,z);});

 /* --- bancos, estantes, barriles, cajas, herramientas colgadas --- */
 const bench=new T.Group();bench.position.set(-2.4,0,-1.2);env.add(bench);
 mk(BX(1.5,.08,.7),woodL,0,.93,0,bench);[[-.65,-.28],[.65,-.28],[-.65,.28],[.65,.28]].forEach(([x,z])=>mk(BX(.08,.9,.08),wood,x,.45,z,bench));mk(BX(1.4,.05,.6),woodD,0,.3,0,bench);
 mk(BX(.18,.22,.14),iron,-.5,1.07,0,bench);mk(CY(.07,.09,.2),clay,.1,1.07,.1,bench);mk(BX(.4,.03,.05),ironL,.35,.98,-.15,bench,k=>k.rotation.y=.4);mk(BX(.3,.05,.14),ironL,-.1,.99,.15,bench);
 [1.9,2.7].forEach((y,i)=>{mk(BX(1.5,.07,.4),woodL,-2.4,y,-2.7);[-.65,.65].forEach(x=>mk(BX(.06,.3,.3),wood,-2.4+x,y-.17,-2.7));});
 [[-2.9,.32],[-2.62,.3],[-2.25,.34]].forEach(([x,r])=>mk(CY(.07,.07,r,7),leather,x,2.0+r*.0+.07,-2.7,env,k=>k.rotation.z=Math.PI/2));             // rollos de cuero
 [[-2.9,2.05],[-2.55,2.05]].forEach(([x,y])=>mk(IC(.17),sack,x,y+.12,-2.7,env,k=>k.scale.set(1,.8,.9)));[[-2.8,2.8],[-2.5,2.8],[-2.15,2.8]].forEach(([x,y],i)=>mk(CY(.07,.09,.2+.04*i),clay,x,y+.14,-2.7));
 for(let i=0;i<4;i++)mk(BX(.03,.03,.5),ironL,-1.95+i*.045,2.78+(i%2)*.04,-2.7);
 const barril=(x,z)=>{mk(CY(.3,.3,.75),wood,x,.375,z);[.2,.55].forEach(y=>mk(CY(.315,.315,.05),ironL,x,y,z));mk(CY(.28,.28,.02),woodD,x,.76,z);};
 barril(-2.95,-1.8);barril(-2.55,-2.3);barril(2.95,-2.1);barril(2.5,-2.45);
 mk(BX(.6,.5,.6),wood,2.75,.25,-1.45);mk(BX(.5,.45,.5),woodL,2.8,.72,-1.45,env,k=>k.rotation.y=.4);mk(IC(.22),sack,2.45,.62,-1.8,env,k=>k.scale.set(1,.75,1));
 [2.7,2.9].forEach(x=>mk(BX(.02,.5,.02),woodD,x,.25,-1.14));
 const rack=new T.Group();rack.position.set(2.35,2.3,-2.82);env.add(rack);                                                   // panel de herramientas
 mk(BX(1.5,.7,.06),woodD,0,0,0,rack);[-.5,-.15,.2,.55].forEach(x=>mk(BX(.04,.05,.1),ironL,x,.18,.07,rack));
 mk(BX(.03,.6,.03),ironL,-.5,-.15,.1,rack,k=>k.rotation.z=.05);mk(BX(.03,.6,.03),ironL,-.46,-.15,.1,rack,k=>k.rotation.z=-.05);                // tenazas
 mk(BX(.04,.42,.04),wood,-.15,-.05,.1,rack);mk(BX(.16,.09,.09),iron,-.15,-.3,.1,rack);mk(BX(.04,.42,.04),wood,.2,-.05,.1,rack);mk(BX(.12,.1,.1),ironL,.2,-.3,.1,rack);
 mk(BX(.5,.08,.02),ironL,.55,-.1,.1,rack,k=>k.rotation.z=-1.2);
 mk(BX(.07,1.0,.02),ironL,2.2,3.5,-2.82,env,k=>k.rotation.z=.12);mk(BX(.3,.05,.04),iron,2.17,3.0,-2.82,env,k=>k.rotation.z=.12);mk(BX(.04,.2,.04),wood,2.15,2.92,-2.82,env,k=>k.rotation.z=.12);   // espada colgada
 const hex=new T.Group();hex.position.set(-1.9,2.5,-2.84);env.add(hex);                                                       // rótulo hexagonal rojo
 mk(CY(.5,.5,.05,6),ironL,0,0,0,hex,k=>{k.rotation.x=Math.PI/2;k.rotation.y=Math.PI/6;});mk(CY(.42,.42,.07,6),MS(0xb23a1e),0,0,.01,hex,k=>{k.rotation.x=Math.PI/2;k.rotation.y=Math.PI/6;});
 mk(BX(.05,.4,.03),ink,0,0,.06,hex,k=>k.rotation.z=.7);mk(BX(.22,.1,.04),ink,.1,.12,.06,hex,k=>k.rotation.z=.7);
 mk(BX(.03,.8,.03),ironL,-.9,3.95,-.5,env);mk(BX(.2,.26,.2),iron,-.9,3.4,-.5);mk(BX(.14,.18,.14),MB(0xffc070),-.9,3.4,-.5,env,k=>k.castShadow=false);   // farol colgado
 instanciar(stones,BX(1,1,1),MS(0xffffff),env);

 /* --- chispas: suben por la campana con balanceo y se apagan --- */
 const NS=90,sp=new Float32Array(NS*3),sc=new Float32Array(NS*3),sv=[];
 const reset=(i,t0)=>{sv[i]={x:(hash(i,t0)-.5)*.9,z:-1.28+hash(t0,i)*.12,v:.45+hash(i,t0+1)*.8,ph:hash(i,3)*6.28,life:1.6+hash(i,5)*1.8,age:0};};
 for(let i=0;i<NS;i++){reset(i,i);sv[i].age=hash(i,8)*sv[i].life;}
 const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sp,3));sg.setAttribute('color',new T.BufferAttribute(sc,3));
 const sparks=new T.Points(sg,new T.PointsMaterial({size:.07,map:dotTex,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));sparks.frustumCulled=false;env.add(sparks);

 upd.push((t,dt)=>{
  coals.forEach((m,i)=>m.color.setHSL(.04+.03*Math.sin(t*2+i),1,.42+.14*Math.sin(t*3.1+i*1.7)));
  flames.forEach((f,i)=>{const s=1+.28*Math.sin(t*9+i*2)+.12*Math.sin(t*17+i);f.scale.set(1+.1*Math.sin(t*7+i),s,1+.1*Math.cos(t*8+i));});
  hot.material.emissiveIntensity=1.1+.4*Math.sin(t*2.2);
  for(let i=0;i<NS;i++){const s=sv[i];s.age+=dt;if(s.age>s.life){reset(i,Math.floor(t*10)+i);continue;}const k=s.age/s.life;
   sp[i*3]=s.x+Math.sin(t*2+s.ph)*.12*k;sp[i*3+1]=.6+s.v*s.age*(1.1-.3*k);sp[i*3+2]=s.z;
   const b=Math.max(0,1-k*k);sc[i*3]=b;sc[i*3+1]=.6*b;sc[i*3+2]=.2*b;}
  sg.attributes.position.needsUpdate=true;sg.attributes.color.needsUpdate=true;
 });
 return {group:env,update:(t,dt)=>upd.forEach(f=>f(t,dt))};
}
    const r = crearHerreria();
    return { group: r.group, update: r.update, blobTex: blobTex, dispose: K.dispose };
  }
};
// FIN DE ARCHIVO
