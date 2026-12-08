// Escena de diálogo de la taberna (Tom y Ann): interior del usuario (js/vn_tavern_env.js), Tom y Ann con los modelos del juego y tres clientes sentados
// (John, Helen y Martha, diseño del usuario). Solo vista: build(canvas) crea render y escena propios; quien llama los libera con dispose(). Se registra en TT.VNScenes.
window.TT = window.TT || {};
TT.VNScenes = TT.VNScenes || {};
(function () {
  // Quién aparece y de qué lado de la pantalla (el cuadro de diálogo salta al lado de quien habla). type = modelo para el retrato.
  var CAST = { Tom: { type: 'traveler', side: 'L' }, Ann: { type: 'posadera', side: 'R' } };

  function build(canvas) {
    const T = THREE;
    // Clientes de la taberna (mismo constructor que el resto de amigos: TT.LPModels.base).
const CFG_JOHN={
 col:{skin:0xd2a07c,hair:0x8a7a5a,shirt:0xcfc3a4,cuff:0xb9ad8c,top:0x6a5b3c,bot:0x4d4638,boot:0x3a2a1c,bootC:0x50392a,belt:0x2f2015,gold:0x6f7378,acc:0x8a3a2a,dark:0x1d1510},
 kw:1.05,lw:1,aw:1.05,sc:1.02,hipX:.09,
 poseL:[[.245,1.36,0],[.3,1.08,.1],[.14,1.05,.33]],        // mano apoyada en la mesa
 poseR:[[-.245,1.36,0],[-.3,1.1,.08],[-.16,1.18,.3]],      // jarra a la altura del pecho
 head({add,mats,M,p}){
  const h=mats.hair,straw=M('straw',0xc9a85a);
  add(new T.CylinderGeometry(.2,.2,.015,10),straw,0,1.72,0,p,k=>k.rotation.x=-.08);add(new T.CylinderGeometry(.11,.125,.1,8),straw,0,1.77,-.005,p);add(new T.CylinderGeometry(.126,.128,.03,8),mats.acc,0,1.735,-.005,p);   // sombrero de paja
  [-1,1].forEach(s=>add(new T.BoxGeometry(.03,.07,.08),h,s*.12,1.62,-.01,p));add(new T.BoxGeometry(.2,.07,.04),h,0,1.63,-.115,p);
  add(new T.IcosahedronGeometry(.06,0),M('stub',0xb08a6a),0,1.52,.075,p,k=>k.scale.set(1.25,.7,.8));                                   // barba de varios días
  add(new T.CylinderGeometry(.008,.008,.1,5),M('pipe',0x4a3320),.035,1.555,.17,p,k=>k.rotation.x=1.2);add(new T.CylinderGeometry(.026,.02,.045,6),M('pipe',0x4a3320),.035,1.52,.215,p);   // pipa
 },
 body({add,M,rig}){
  const hv=[.14,.08,.22].map(v=>v*1.25);
  add(new T.CylinderGeometry(.05,.045,.11,8),M('mug',0x7a5230),hv[0],hv[1],hv[2],rig.elbowR);
  add(new T.CylinderGeometry(.052,.052,.012,8),M('metal',0x6f7378),hv[0],hv[1]+.055,hv[2],rig.elbowR);
 }
};
function crearJohn(){return crearPersonaje(CFG_JOHN);}

/* ---------- Helen: pelirroja con gafas redondas y chal ocre; lee un libro ---------- */
const CFG_HELEN={
 col:{skin:0xf0c8a8,hair:0xb5532a,shirt:0xf0e8d2,cuff:0xdccfae,top:0x3f6a4a,bot:0x7a5a48,sock:0xcdbb98,boot:0x5a3a28,bootC:0x7a5238,belt:0x4a3320,gold:0xb08d3c,acc:0xd8c9a0,dark:0x1d1510,lip:0xc0645e},
 kw:.95,lw:.9,aw:.95,sc:.96,hipX:.08,
 skirt:[.16,.22,.3,.75],
 poseL:[[.21,1.36,0],[.27,1.08,.12],[.07,1.1,.33]],
 poseR:[[-.21,1.36,0],[-.27,1.08,.12],[-.07,1.1,.33]],
 head({add,mats,M,p}){
  const h=mats.hair,gl=M('glass',0x4a3a20);
  add(new T.SphereGeometry(.137,7,5,0,Math.PI*2,0,Math.PI*.56),h,0,1.625,-.02,p,k=>{k.rotation.x=-.62;k.scale.y=1.08;});
  for(let i=0;i<6;i++){const a=-1.1+i*.44;add(new T.ConeGeometry(.032,.08,4),h,Math.sin(a)*.1,1.69+Math.cos(a)*.015,Math.cos(a)*.085,p,k=>k.rotation.set(Math.cos(a)*.7,0,-Math.sin(a)*.7));}
  [-1,1].forEach(s=>add(new T.ConeGeometry(.04,.14,4),h,s*.118,1.56,.02,p,k=>{k.rotation.x=Math.PI;k.rotation.z=-s*.08;}));
  for(let i=0;i<5;i++)add(new T.IcosahedronGeometry(.04-i*.004,0),h,.12+i*.004*(i%2?1:-1),1.5-i*.06,.07,p,k=>k.scale.set(1,1.3,1));   // trenza sobre el hombro
  add(new T.BoxGeometry(.04,.03,.04),mats.acc,.12,1.2,.07,p);
  [-1,1].forEach(s=>add(new T.TorusGeometry(.03,.004,4,8),gl,s*.047,1.628,.127,p));add(new T.BoxGeometry(.02,.005,.005),gl,0,1.632,.127,p);   // gafas redondas
 },
 body({add,M,mats}){
  add(new T.IcosahedronGeometry(.15,0),M('shawl',0xc29a3a),0,1.38,-.01,undefined,k=>k.scale.set(1.9,.45,1.2));   // chal ocre
  add(new T.BoxGeometry(.24,.03,.18),M('book',0x6a3a2a),0,1.115,.37,undefined,k=>k.rotation.x=-.6);add(new T.BoxGeometry(.22,.025,.16),M('pages',0xeadfc2),0,1.13,.375,undefined,k=>k.rotation.x=-.6);   // libro
 }
};
function crearHelen(){return crearPersonaje(CFG_HELEN);}

/* ---------- Martha: veterana de pelo gris, pañuelo y chal verdoso; atenta a la sala ---------- */
const CFG_MARTHA={
 col:{skin:0xdcb08a,hair:0xb8b4ac,shirt:0xe8dfc8,cuff:0xd0c2a0,top:0x4a3f6a,bot:0x58496e,sock:0xa89878,boot:0x3a2a20,bootC:0x50392a,belt:0x3a2616,gold:0x8a8a8a,acc:0xb8a070,dark:0x1d1510,lip:0xa8605a},
 kw:1.08,lw:1,aw:1,sc:.97,hipX:.085,
 skirt:[.17,.28,.5,.65],
 poseL:[[.235,1.36,0],[.3,1.08,.14],[.05,1.05,.35]],       // manos entrelazadas sobre la mesa
 poseR:[[-.235,1.36,0],[-.3,1.08,.14],[-.05,1.05,.35]],
 head({add,mats,ico,p}){
  const h=mats.hair;
  add(new T.SphereGeometry(.137,7,5,0,Math.PI*2,0,Math.PI*.56),h,0,1.625,-.02,p,k=>{k.rotation.x=-.5;k.scale.y=1.08;});
  [-1,1].forEach(s=>add(new T.ConeGeometry(.038,.12,4),h,s*.118,1.57,.02,p,k=>{k.rotation.x=Math.PI;k.rotation.z=-s*.08;}));
  add(ico(.07),h,0,1.73,-.1,p);                                                                                                        // moño canoso
  add(new T.CylinderGeometry(.139,.143,.04,8,1,true),mats.acc,0,1.68,-.01,p,k=>k.rotation.x=-.3);add(new T.BoxGeometry(.06,.05,.03),mats.acc,.07,1.66,-.145,p,k=>k.rotation.z=.5);   // pañuelo
 },
 body({add,M,mats}){
  add(new T.IcosahedronGeometry(.16,0),M('shawl',0x3f6a6a),0,1.37,-.01,undefined,k=>k.scale.set(1.95,.5,1.25));   // chal
  add(new T.CylinderGeometry(.03,.026,.045,7),M('cup',0xe6dcc3),.15,1.07,.4);                                         // taza de infusión
 }
};
function crearMartha(){return crearPersonaje(CFG_MARTHA);}

    const R = new T.WebGLRenderer({ canvas: canvas, antialias: true }), scene = new T.Scene(), cam = new T.PerspectiveCamera(48, 1, 0.1, 60);
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75)); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
    scene.background = new T.Color(0x2a1d12); scene.fog = new T.Fog(0x2a1d12, 24, 48);   // fondo oscuro: cualquier rendija deja de verse blanca

    // Posiciones [x, z, giro y] (0 mira a cámara, +π/2 a la derecha); los tres clientes están sentados y cada mesa se coloca delante de ellos.
    const COL = { Tom: [-1.3, 0.3, 1.75], Ann: [1.25, -2.45, -1.0], John: [-3.0, -5.4, 0.9], Helen: [3.1, -4.8, -0.9], Martha: [-1.0, -6.0, 0.5] }, SENT = ['John', 'Helen', 'Martha'];
    const mesas = SENT.map(n => { const [x, z, a] = COL[n]; return [x + Math.sin(a) * 0.78, z + Math.cos(a) * 0.78]; }); mesas.push([-2.6, -3.4]);
    const env = TT.VNTavern.make(mesas); scene.add(env.group);
    scene.add(new T.HemisphereLight(0xfff5e8, 0xb89a78, 1.0));
    const sun = new T.DirectionalLight(0xfff2d8, 1.0); sun.position.set(3, 6, 8); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -3, near: 1, far: 18 }); scene.add(sun);
    const luzBarra = new T.PointLight(0xffa850, 0.6, 8); luzBarra.position.set(1.2, 3.3, -1.7); scene.add(luzBarra);      // lámpara ámbar sobre la barra
    const luzSala = new T.PointLight(0xffb060, 0.4, 10); luzSala.position.set(-0.5, 3.6, -3.2); scene.add(luzSala);       // araña de velas

    const P = { Tom: TT.LPModels.traveler(), Ann: TT.LPModels.posadera(), John: TT.LPModels.base(CFG_JOHN), Helen: TT.LPModels.base(CFG_HELEN), Martha: TT.LPModels.base(CFG_MARTHA) };
    Object.keys(P).forEach(n => {
      const c = P[n], [x, z, a] = COL[n]; c.group.position.set(x, 0, z); c.group.rotation.y = a; scene.add(c.group);
      const r = n === 'Ann' ? 0.4 : 0.45, b = new T.Mesh(new T.PlaneGeometry(r * 2, r * 2), new T.MeshBasicMaterial({ map: env.blobTex, transparent: true, depthWrite: false }));
      b.rotation.x = -Math.PI / 2; b.position.set(x, 0.015, z); scene.add(b);
    });
    SENT.forEach(n => {                                                  // sentados: cadera a la altura del taburete
      const c = P[n]; [c.rig.legL, c.rig.legR].forEach(l => l.rotation.x = -1.45); [c.rig.kneeL, c.rig.kneeR].forEach(k => k.rotation.x = 1.45);
      const [x, z] = COL[n], m = new T.Mesh(new T.CylinderGeometry(0.2, 0.21, 0.06, 8), new T.MeshStandardMaterial({ color: 0x8a6540, flatShading: true })); m.position.set(x, 0.46, z); scene.add(m);
    });

    // Encuadre lateral fijo; en pantallas estrechas la cámara se aleja para que quepan Tom y Ann.
    let camX = 0, last = 0;
    function resize(w, h) { R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); cam.userData.d = Math.max(5.8, 2.1 / (Math.tan(24 * Math.PI / 180) * cam.aspect)); }
    cam.userData = { d: 5.8 };
    // update(t, who): velas y luces; respiración de todos; quien habla asiente; John bebe, Helen lee y Martha sigue la conversación; la cámara se ladea apenas hacia quien habla.
    function update(t, who) {
      let dt = Math.min(t - last, 0.05); last = t; if (dt < 0) dt = 0;
      env.update(t, dt); luzBarra.intensity = 0.6 + 0.08 * Math.sin(t * 9); luzSala.intensity = 0.4 + 0.06 * Math.sin(t * 7 + 2);
      Object.keys(P).forEach((n, i) => {
        const c = P[n]; c.group.position.y = SENT.includes(n) ? -0.3 : 0; c.rig.upper.position.y = Math.sin(t * 1.6 + i) * 0.004;
        if (n !== 'Helen') c.rig.head.rotation.x = who === n ? Math.sin(t * 9) * 0.05 : 0; if (n !== 'Martha') c.rig.head.rotation.y = Math.sin(t * 0.6 + i) * 0.05;
      });
      const sip = Math.pow(Math.max(0, Math.sin(t * 0.5)), 3); P.John.rig.armR.rotation.x = -0.5 * sip; P.John.rig.elbowR.rotation.x = -0.9 * sip;
      P.Helen.rig.head.rotation.x = 0.35 + Math.sin(t * 0.8) * 0.03; P.Martha.rig.head.rotation.y = 0.35 + Math.sin(t * 0.4) * 0.35;
      camX += ((who === 'Tom' ? -0.12 : who === 'Ann' ? 0.12 : 0) - camX) * 0.05;
      const d = cam.userData.d; cam.position.set(camX, 1.45 + (d - 5.8) * 0.04, d); cam.lookAt(camX * 0.5, 1.2, -0.5);
    }
    return {
      resize: resize, update: update, render: function () { R.render(scene, cam); },
      dispose: function () {
        scene.traverse(function (o) {
          if (o.geometry) o.geometry.dispose();
          var ms = o.material ? (o.material.length ? o.material : [o.material]) : [];
          ms.forEach(function (m) { m.dispose(); });
          if (o.dispose && o.isInstancedMesh) o.dispose();
        });
        env.dispose(); R.dispose(); if (R.forceContextLoss) R.forceContextLoss();
      }
    };
  }
  TT.VNScenes.tavern = { cast: CAST, build: build };
})();
// FIN DE ARCHIVO
