// Escena Cero (clip inicial, diseño del usuario): se reproduce al pulsar «Nueva partida». Guion, cámara, subtítulos y botón Saltar.
// El sonido del clip original está desactivado (su función sound() empezaba con return). Al acabar o saltar llama a done() y libera el render.
window.TT = window.TT || {};
(function () {
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = x => x * x * (3 - 2 * x), END = 39.6;
  function $(id) { return document.getElementById(id); }
function animarAndar(rig,ph,w=1){
 const s=Math.sin(ph),c=Math.cos(ph);
 const leg=(H,K,A,sn,cs)=>{const hip=-.38*sn*w,knee=(.06+.6*Math.pow(Math.max(0,cs),1.5))*w;H.rotation.x=hip;K.rotation.x=knee;A.rotation.x=-(hip+knee)*.8;};
 leg(rig.legL,rig.kneeL,rig.ankleL,s,c);leg(rig.legR,rig.kneeR,rig.ankleR,-s,-c);
 rig.armL.rotation.x=.3*s*w;rig.armR.rotation.x=-.3*s*w;
 rig.elbowL.rotation.x=-w*(.15+.2*Math.max(0,-s));rig.elbowR.rotation.x=-w*(.15+.2*Math.max(0,s));
 rig.upper.position.y=w*(Math.cos(2*ph)*.018-.018);
 rig.upper.rotation.y=.12*s*w;rig.upper.rotation.z=.035*s*w;rig.upper.rotation.x=.03*w;
 rig.head.rotation.y=-rig.upper.rotation.y*.8;rig.head.rotation.z=-rig.upper.rotation.z*.8;
}

  let live = false;
  TT.Intro = {
    available: function () { return !!(window.THREE && TT.IntroScene && TT.LPModels && TT.LPModels.traveler && $('intro')); },
    // play(done): done se llama una sola vez, con la pantalla ya en negro.
    play: function (done) {
      if (live) return;
      let S, raf = 0, finished = false, skipping = false, lastCue = null;
      try { S = TT.IntroScene.build($('introCv')); } catch (e) { return done && done(); }
      live = true;
      const { R, scene, cam, look, hemi, moon, warm, goldL, hero, rig, tm, tomLight, sword, veinM, sandPts, sandGeo, sp, N, p0, tg, dl, ashGeo, ap, M2, MK, mkLight, eyeM } = S;
      const root = $('intro'), grain = $('introGrain'), skip = $('introSkip');
      // cámara
      const K=[{t:0,p:[.6,.45,2.8],l:[0,.25,-.8]},{t:11,p:[2.0,1.3,1.7],l:[0,.5,-.6]},{t:12.8,p:[1.4,1.5,2.4],l:[0,1,-.2]},{t:14,p:[.5,1.6,2.6],l:[0,5,-40]},
       {t:18,p:[.3,1.9,.6],l:[0,14,-70]},{t:18.01,p:[0,2.5,-34],l:[0,36,-72]},{t:26,p:[0,6,-48],l:[0,34,-72]},{t:26.01,p:[1.6,1.2,-2.2],l:[0,1,0]},
       {t:33,p:[1,1.35,-1.7],l:[0,1.1,0]},{t:33.01,p:[.2,1.7,-4.2],l:[0,1.1,6]},{t:41,p:[.2,1.8,1.2],l:[0,1.3,12]}];
      function camAt(t){let i=0;while(i<K.length-2&&t>K[i+1].t)i++;const a=K[i],b=K[i+1],s=ease(clamp((t-a.t)/(b.t-a.t)));
       cam.position.set(...a.p.map((v,j)=>v+(b.p[j]-v)*s));cam.position.x+=Math.sin(t*.7)*.03;look.set(...a.l.map((v,j)=>v+(b.l[j]-v)*s));cam.lookAt(look);}

      // subtítulos
      const CUES=[[.8,3.6,'m','MALAKOR','Otra alma que se niega a apagarse…'],[8.8,12,'t','TOM','Otra vez he caído…'],[13.8,18,'t','TOM','Ese maldito reloj… aún siento a mi hermano dentro.'],
       [19,25.2,'m','MALAKOR','Corre, pequeño mortal. Cada caída tuya alimenta mi eternidad.'],[28.2,33.2,'t','TOM','No importa cuántas veces muera, voy a subir esa torre.']];
      const subEl=$('introSub');

      function update(t,now){
       camAt(t);
       // Tom: renace, se levanta, mira al reloj, empuña la espada, se da la vuelta y camina al pueblo
       hero.visible=t>=4.6;const op=clamp((t-4.6)/3.4);tm.forEach(m=>{m.opacity=op;m.transparent=op<1;});
       const r=ease(clamp((t-7.8)/1.5)),p1=ease(clamp((t-9.8)/1.2)),p2=ease(clamp((t-10.8)/1.1)),p3=ease(clamp((t-11.8)/1.2)),bend=p2*(1-p3),pu=p1*(1-p2);
       hero.rotation.x=-Math.PI/2+(Math.PI/2-1)*p1+1.28*p2-.28*p3;hero.position.y=.14*(1-p1)+.06*Math.sin(Math.PI*r)-.17*bend;
       hero.rotation.y=Math.PI*(r-ease(clamp((t-32.2)/1.4)));
       const w=t>=34?ease(clamp((t-34)/.9)):0;hero.position.z=Math.max(0,t-34)*.85*w;
       animarAndar(rig,t*5,w);
       if(w<.01){const ra=ease(clamp((t-26.8)/1.2))*(1-ease(clamp((t-33)/.6)));rig.armR.rotation.x=-1.1*ra-.7*bend-1.3*pu;rig.armL.rotation.x=-.7*bend-1.3*pu;rig.elbowR.rotation.x=-.5*ra;rig.upper.position.y=Math.sin(t*1.6)*.004;
        rig.legL.rotation.x=rig.legR.rotation.x=-bend;rig.kneeL.rotation.x=rig.kneeR.rotation.x=1.5*bend;rig.ankleL.rotation.x=rig.ankleR.rotation.x=-.45*bend;
        rig.upper.rotation.x=.07*ease(clamp((t-11)/1))*(1-ease(clamp((t-12.8)/1.6)));}
       // espada
       if(t<27.6){if(sword.parent!==scene)scene.add(sword);const u=ease(clamp((t-26.2)/1.4));
        sword.position.set(.55-.21*u,.78+.15*u,-.35+.25*u);sword.rotation.set(u*(Math.PI/2+.4),0,.12*(1-u));}
       else if(sword.parent!==rig.elbowR){rig.elbowR.add(sword);sword.position.set(0,-.25,.05);sword.rotation.set(-Math.PI/2-.4,0,0);}
       veinM.emissiveIntensity=.7+.4*Math.sin(t*3)+(t>26?1.2:0);
       // arena
       const e=t>=4;sandPts.visible=t<10.8;sandPts.material.opacity=clamp(1-(t-9.4)/1.2);
       for(let i=0;i<N;i++){const u=ease(clamp((t-3.8-dl[i]*2.2)/3.2)),a=p0[i],b=tg[i];
        sp[i*3]=a[0]+(b[0]-a[0])*u+Math.sin(u*9+i)*.25*(1-u);sp[i*3+1]=a[1]+(b[1]-a[1])*u+Math.sin(Math.PI*u)*1.4;sp[i*3+2]=a[2]+(b[2]-a[2])*u;}
       sandGeo.attributes.position.needsUpdate=true;
       for(let i=0;i<M2;i++){ap[i*3+1]-=.004;ap[i*3]+=Math.sin(now*.0005+i)*.002;if(ap[i*3+1]<0)ap[i*3+1]=9;}ashGeo.attributes.position.needsUpdate=true;
       goldL.intensity=3.2*Math.sin(Math.PI*clamp((t-4)/7));const dawn=ease(clamp((t-26)/4));warm.intensity=4*ease(clamp((t-30)/3));warm.distance=80;hemi.intensity=.75+1.1*dawn;moon.intensity=.8+.9*dawn;tomLight.intensity=2.4*dawn;
       scene.background.setRGB(.086+.08*dawn,.082+.075*dawn,.1+.08*dawn);scene.fog.color.copy(scene.background);
       // Malakor
       const mk=ease(clamp((t-18)/1.6));MK.scale.setScalar(Math.max(.001,mk*1.4));MK.position.y=30.4-3*(1-mk);mkLight.intensity=9*mk;
       eyeM.color.setHex(Math.sin(t*9)>.9?0xffd0a0:0xff7a1c);
       // pantalla
       $('introBlack').style.opacity=t<3.6?1:t<38.2?1-clamp((t-3.6)/1.2):clamp((t-38.2)/1);
       $('introFlash').style.opacity=Math.max(0,1-Math.abs(t-27.6)/.18)*.9;
       const c=CUES.find(q=>t>=q[0]&&t<q[1]);
       if(c!==lastCue){lastCue=c;if(c){subEl.className=c[2];subEl.innerHTML='<b>'+c[3]+'</b>'+c[4];subEl.style.opacity=1;}else subEl.style.opacity=0;}
      }

      function rs() { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = cam.aspect < .8 ? 62 : 42; cam.updateProjectionMatrix(); }
      // Fin: libera el render y avisa. El velo negro del clip se mantiene un momento para que el cambio de escena no enseñe el título.
      function finish() {
        if (finished) return; finished = true; cancelAnimationFrame(raf); removeEventListener('resize', rs); skip.onclick = null;
        $('introBlack').style.opacity = 1; subEl.style.opacity = 0; S.dispose(); live = false;
        if (done) done();
        setTimeout(function () { root.hidden = true; $('introBlack').style.transition = ''; }, 700);
      }
      rs(); addEventListener('resize', rs);
      root.hidden = false; subEl.style.opacity = 0; $('introBlack').style.transition = ''; $('introBlack').style.opacity = 1;
      grain.classList.remove('go'); void grain.offsetWidth; grain.classList.add('go');
      skip.onclick = function () { if (finished) return; skip.onclick = null; skipping = true; $('introBlack').style.transition = 'opacity .3s'; $('introBlack').style.opacity = 1; subEl.style.opacity = 0; setTimeout(finish, 320); };
      const start = performance.now();
      (function frame(now) {
        if (finished) return; raf = requestAnimationFrame(frame);
        const t = (performance.now() - start) / 1000;
        if (t >= END) return finish();
        if (!skipping) { update(t, now); R.render(scene, cam); }          // al saltar, el velo negro manda
      })(start);
    }
  };
})();
// FIN DE ARCHIVO
