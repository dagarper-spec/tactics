// Escena Cero (clip inicial, diseño del usuario): mundo 3D propio (suelo, aldea, reloj colosal, torre y Malakor, espada, partículas). Solo vista.
// build(canvas) crea un render y una escena nuevos; el que llama los libera con dispose().
window.TT = window.TT || {};
(function () {
  function build(canvas) {
    const T = THREE, V = T.Vector3;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const R=new T.WebGLRenderer({canvas:canvas,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;
const scene=new T.Scene();scene.background=new T.Color(0x16151a);scene.fog=new T.Fog(0x16151a,14,150);
const cam=new T.PerspectiveCamera(42,1,.1,300),look=new V();
const hemi=new T.HemisphereLight(0x7a7a96,0x2a221c,.75);scene.add(hemi);
const moon=new T.DirectionalLight(0x9aa6c8,.8);moon.position.set(-6,12,8);moon.castShadow=true;
Object.assign(moon.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:40});moon.shadow.mapSize.set(1024,1024);scene.add(moon);
const warm=new T.PointLight(0xff9a4a,0,45);warm.position.set(0,2.5,10);scene.add(warm);
const goldL=new T.PointLight(0xe8b64a,0,12);goldL.position.set(0,1,-.8);scene.add(goldL);
const MS=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,flatShading:true,roughness:.95},o));
const MB=c=>new T.MeshBasicMaterial({color:c});
const mesh=(g,m,x,y,z,p,o)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);k.castShadow=k.receiveShadow=true;(p||scene).add(k);if(o)o(k);return k;};

// suelo y camino
const gg=new T.PlaneGeometry(220,220,32,32);gg.rotateX(-Math.PI/2);
const gp=gg.attributes.position;for(let i=0;i<gp.count;i++){const x=gp.getX(i),z=gp.getZ(i);gp.setY(i,(Math.abs(x)<8||(Math.abs(x)<14&&Math.abs(z)<14))?0:(rnd()-.5)*.6);}
gg.computeVertexNormals();mesh(gg,MS(0x2b2a2e),0,0,0).castShadow=false;
mesh(new T.PlaneGeometry(3.4,150),MS(0x3b3835),0,.03,-60,scene,k=>{k.rotation.x=-Math.PI/2;k.castShadow=false;});
const rockM=MS(0x45444a),deadM=MS(0x1c1a1a);
for(let i=0;i<22;i++){const x=(rnd()<.5?-1:1)*(3+rnd()*14),z=-4-rnd()*95;mesh(new T.IcosahedronGeometry(.3+rnd()*.8,0),rockM,x,.15,z,scene,k=>k.scale.y=.6);}
for(let i=0;i<12;i++){const x=(rnd()<.5?-1:1)*(4+rnd()*10),z=-6-rnd()*90;mesh(new T.CylinderGeometry(.1,.2,3,5),deadM,x,1.5,z);
 mesh(new T.CylinderGeometry(.04,.08,1.4,4),deadM,x+.5,2.6,z,scene,k=>k.rotation.z=-.9);mesh(new T.CylinderGeometry(.04,.08,1.2,4),deadM,x-.4,2.3,z,scene,k=>k.rotation.z=.8);}

// aldea y puertas
const wall=MS(0x6b5a48),roof=MS(0x4a3328),stone=MS(0x5a5860),win=MB(0xffb060);
mesh(new T.BoxGeometry(.7,3.4,.7),stone,-1.7,1.7,7);mesh(new T.BoxGeometry(.7,3.4,.7),stone,1.7,1.7,7);mesh(new T.BoxGeometry(4.2,.5,.8),stone,0,3.55,7);
[[-1,-1],[1,1]].forEach(([s])=>mesh(new T.BoxGeometry(1.5,2.7,.12),MS(0x5b4129),s*.8,1.35,7.1,scene,k=>k.rotation.y=-s*.55));
[[-5.5,7],[5.5,7]].forEach(([x,z])=>mesh(new T.BoxGeometry(6,.9,.25),MS(0x4a3a2a),x*1.45,.45,z));
[[-4.5,12,2.4,1.9,2.2],[4.8,13,2.6,2.1,2.4],[-3.2,19,2.2,1.8,2],[3.6,20,2.4,1.9,2.2],[0,26,3,2.2,2.6]].forEach(([x,z,w,h,d])=>{
 mesh(new T.BoxGeometry(w,h,d),wall,x,h/2,z);mesh(new T.ConeGeometry(w*.85,1,4),roof,x,h+.5,z,scene,k=>k.rotation.y=Math.PI/4);
 mesh(new T.BoxGeometry(.4,.4,.05),win,x-.5,h*.55,z-(d/2)-.01,scene,k=>{k.castShadow=false;});mesh(new T.BoxGeometry(.4,.4,.05),win,x+.5,h*.55,z-(d/2)-.01,scene,k=>{k.castShadow=false;});});
mesh(new T.BoxGeometry(.5,2.6,.5),stone,-5.8,2.4,12);   // chimenea de la forja
mesh(new T.BoxGeometry(.8,.6,.1),MB(0xff7a28),-4.5,.6,10.85);

// reloj de arena colosal + fortaleza
const HG=new T.Group();HG.position.set(0,0,-72);scene.add(HG);
const ironM=MS(0x2c2b30),glass=MS(0x8fb8d8,{transparent:true,opacity:.26,roughness:.2,depthWrite:false,side:T.DoubleSide,emissive:0x1b3550,emissiveIntensity:.7}),
 sand=MS(0xe8b64a,{emissive:0xc98a24,emissiveIntensity:.9});
mesh(new T.CylinderGeometry(7.5,8,1.2,8),ironM,0,.6,0,HG);mesh(new T.CylinderGeometry(7.5,8,1.2,8),ironM,0,29.8,0,HG);
for(let i=0;i<3;i++){const a=i*Math.PI*2/3;mesh(new T.CylinderGeometry(.5,.5,28.6,6),ironM,Math.sin(a)*6.8,15,Math.cos(a)*6.8,HG);}
mesh(new T.ConeGeometry(6,13,8),glass,0,7.7,0,HG).castShadow=false;mesh(new T.ConeGeometry(6,13,8),glass,0,21.7,0,HG,k=>{k.rotation.x=Math.PI;k.castShadow=false;});
mesh(new T.ConeGeometry(5,8,8),sand,0,5.2,0,HG);mesh(new T.ConeGeometry(4.3,7,8),sand,0,24.7,0,HG,k=>k.rotation.x=Math.PI);
mesh(new T.CylinderGeometry(.14,.14,13,5),sand,0,14.7,0,HG);
// el hermano atrapado (silueta pequeña con cinta roja)
const bro=new T.Group();bro.position.set(0,8.3,0);HG.add(bro);const sil=MS(0x1a1a1f);
mesh(new T.CylinderGeometry(.5,.45,1.5,6),sil,0,.75,0,bro);mesh(new T.IcosahedronGeometry(.4,0),sil,0,1.8,0,bro);
mesh(new T.CylinderGeometry(.14,.12,1.3,5),sil,.5,2,0,bro,k=>k.rotation.z=-.5);mesh(new T.BoxGeometry(.2,.2,.2),MS(0xb23a2e),.85,2.55,0,bro);
const hgLight=new T.PointLight(0xe8b64a,2.2,70);hgLight.position.set(0,12,-66);scene.add(hgLight);
const fort=new T.Group();fort.position.set(0,0,-92);scene.add(fort);const stoneD=MS(0x25252b);
mesh(new T.BoxGeometry(70,9,3),stoneD,0,4.5,6,fort);
[[-30,18],[-16,26],[0,34],[16,26],[30,18]].forEach(([x,h])=>{mesh(new T.CylinderGeometry(3.4,3.8,h,8),stoneD,x,h/2,0,fort);mesh(new T.ConeGeometry(4.2,6,8),MS(0x1a1a20),x,h+3,0,fort);
 mesh(new T.BoxGeometry(.9,1.4,.2),MB(0xff8a30),x,h*.7,3.5,fort,k=>k.castShadow=false);});

// Malakor, el Cronomante de Ceniza
const MK=new T.Group();MK.position.set(-19,28.6,-70);scene.add(MK);const robe=MS(0x4a4856,{emissive:0x3a1c0a,emissiveIntensity:1}),eyeM=MB(0xff7a1c);
mesh(new T.CircleGeometry(8,24),new T.MeshBasicMaterial({color:0xff6a18,transparent:true,opacity:.3,depthWrite:false,blending:T.AdditiveBlending}),0,5,-2,MK,k=>{k.castShadow=false;k.receiveShadow=false;});
mesh(new T.ConeGeometry(1.8,5.2,7),robe,0,2.6,0,MK);mesh(new T.IcosahedronGeometry(1.25,0),robe,0,5,0,MK,k=>k.scale.y=.7);
mesh(new T.SphereGeometry(1.2,8,6),robe,0,6.45,-.15,MK,k=>k.scale.set(1,1.1,1.05));mesh(new T.TorusGeometry(.88,.24,5,10),robe,0,6.1,.6,MK);mesh(new T.IcosahedronGeometry(.8,0),MS(0x050505),0,6,.55,MK);
[-1,1].forEach(s=>{mesh(new T.IcosahedronGeometry(.13,0),eyeM,s*.3,6.1,1.36,MK);mesh(new T.ConeGeometry(.55,2.6,5),robe,s*1.5,4,.8,MK,k=>{k.rotation.x=1.2;k.rotation.z=-s*.2;});});
mesh(new T.CylinderGeometry(.12,.12,9,5),MS(0x3a2a1a),2,4.5,1.6,MK);mesh(new T.IcosahedronGeometry(.45,0),eyeM,2,9.2,1.6,MK);
for(let i=0;i<10;i++)mesh(new T.IcosahedronGeometry(.12+rnd()*.15,0),MS(0x77747a),(rnd()-.5)*5,1+rnd()*6,(rnd()-.5)*3,MK);
const TW=new T.Group();TW.position.set(-19,0,-70);scene.add(TW);   // torre de Malakor, junto al reloj
mesh(new T.CylinderGeometry(4.2,5.4,27,8),stoneD,0,13.5,0,TW);mesh(new T.CylinderGeometry(5.4,4.4,1.6,8),stoneD,0,27.8,0,TW);
[-1,1].forEach(s=>mesh(new T.BoxGeometry(.9,1.4,.2),MB(0xff8a30),s*1.6,18,4.2,TW,k=>k.castShadow=false));
for(let i=0;i<8;i++){const an=i*Math.PI/4;mesh(new T.BoxGeometry(1.2,1.4,1.2),stoneD,Math.sin(an)*4.8,29.3,Math.cos(an)*4.8,TW);}
const mkLight=new T.PointLight(0xffa060,0,60);mkLight.position.set(-19,35,-61);scene.add(mkLight);

// espada del mismo metal que el reloj
const sword=new T.Group(),steel=MS(0x8d9296,{roughness:.5,metalness:.4}),veinM=MS(0xe8b64a,{emissive:0xe8b64a,emissiveIntensity:.8});
const sm=(g,m,y)=>mesh(g,m,0,y,0,sword);
sm(new T.BoxGeometry(.075,.9,.016),steel,-.45);const vein=sm(new T.BoxGeometry(.014,.82,.019),veinM,-.45);
sm(new T.ConeGeometry(.0375,.1,4),steel,-.95).rotation.x=Math.PI;
sm(new T.BoxGeometry(.26,.035,.045),ironM,0);sm(new T.CylinderGeometry(.022,.022,.2,6),MS(0x7a5230),.12);
sm(new T.ConeGeometry(.045,.06,6),steel,.275).rotation.x=Math.PI;sm(new T.ConeGeometry(.045,.06,6),steel,.215);
scene.add(sword);

// Tom (el aldeano)
const tom=TT.LPModels.traveler(),hero=tom.group,rig=tom.rig,tm=Object.values(tom.mats);scene.add(hero);
const tomLight=new T.PointLight(0xffe0b0,0,9);tomLight.position.set(0,2.6,.3);hero.add(tomLight);

// partículas: arena que sube y ceniza que cae
const N=500,sp=new Float32Array(N*3),p0=[],tg=[],dl=[];
for(let i=0;i<N;i++){const a=rnd()*6.28,r=.4+rnd()*3.2;p0.push([Math.cos(a)*r,.03,Math.sin(a)*r-.6]);tg.push([(rnd()-.5)*.5,.1+rnd()*.3,-rnd()*1.6]);dl.push(rnd());}
const sandGeo=new T.BufferGeometry();sandGeo.setAttribute('position',new T.BufferAttribute(sp,3));
const dot=(()=>{const cn=document.createElement('canvas');cn.width=cn.height=64;const g2=cn.getContext('2d'),gr=g2.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.55,'rgba(255,255,255,.85)');gr.addColorStop(1,'rgba(255,255,255,0)');g2.fillStyle=gr;g2.fillRect(0,0,64,64);return new T.CanvasTexture(cn);})();
const sandPts=new T.Points(sandGeo,new T.PointsMaterial({color:0xe8b64a,map:dot,size:.12,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));sandPts.frustumCulled=false;scene.add(sandPts);
const M2=220,ap=new Float32Array(M2*3);for(let i=0;i<M2;i++){ap[i*3]=(rnd()-.5)*30;ap[i*3+1]=rnd()*9;ap[i*3+2]=-14+rnd()*28;}
const ashGeo=new T.BufferGeometry();ashGeo.setAttribute('position',new T.BufferAttribute(ap,3));
scene.add(new T.Points(ashGeo,new T.PointsMaterial({color:0x9a9690,map:dot,size:.09,transparent:true,opacity:.7,depthWrite:false})));
    return { R, scene, cam, look, hemi, moon, warm, goldL, hero, rig, tm, tomLight, sword, veinM, sandPts, sandGeo, sp, N, p0, tg, dl, ashGeo, ap, M2, MK, mkLight, eyeM,
      dispose: function () { scene.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); dot.dispose(); R.dispose(); if (R.forceContextLoss) R.forceContextLoss(); } };
  }
  TT.IntroScene = { build: build };
})();
// FIN DE ARCHIVO
