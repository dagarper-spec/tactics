// Efectos de las habilidades de Tom con armadura (código del laboratorio del usuario, adaptado): partículas, anillos, hojas, estela de la espada y remolino.
// make(scene, view) -> { g, bind(raw), hz, ring, estela(on), torbellino(on), golpe(), escudo(), provocar(), update(dt, t), clear() }. Solo vista.
// Todo vive en el grupo g (hijo del grupo de la unidad, a escala del modelo y girado hacia donde mira); la estela va en el mundo porque sigue la hoja.
window.TT = window.TT || {};
(function () {
  var rnd = function (a, b) { a = a === undefined ? 0 : a; b = b === undefined ? 1 : b; return a + Math.random() * (b - a); };
  var lerp = function (a, b, u) { return a + (b - a) * u; }, clamp = function (x) { return Math.min(1, Math.max(0, x)); };

  TT.TomFX = {
    // world = true: efectos en coordenadas del mundo (impactos de proyectiles); si no, ligados a la unidad (a escala del modelo y girados hacia donde mira).
    make: function (scene, view, world) {
      var T = THREE, V = T.Vector3, g = new T.Group(), rig = null, fx = { g: g, hz: 0 };
      g.scale.setScalar(world ? 1 : view.ch.ks); if (world) scene.add(g); else view.group.add(g);

      // Partículas redondas y suaves (shader propio). Su tamaño se calcula con la pantalla y la cámara para verse igual de grandes respecto al modelo que en el laboratorio.
      function ps(n, additive) {
        var geo = new T.BufferGeometry(), pos = new Float32Array(n * 3), col = new Float32Array(n * 3), siz = new Float32Array(n), alp = new Float32Array(n), vs = new T.Vector2();
        geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('aColor', new T.BufferAttribute(col, 3)); geo.setAttribute('aSize', new T.BufferAttribute(siz, 1)); geo.setAttribute('aAlpha', new T.BufferAttribute(alp, 1));
        var m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: additive ? T.AdditiveBlending : T.NormalBlending, uniforms: { uK: { value: 250 } },
          vertexShader: 'uniform float uK;attribute vec3 aColor;attribute float aSize;attribute float aAlpha;varying vec3 vC;varying float vA;void main(){vC=aColor;vA=aAlpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uK/-mv.z;gl_Position=projectionMatrix*mv;}',
          fragmentShader: 'varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.15,d)*vA;if(a<.01)discard;gl_FragColor=vec4(vC,a);}' });
        var pts = new T.Points(geo, m); pts.frustumCulled = false; g.add(pts);
        pts.onBeforeRender = function (r, s, cam) { r.getDrawingBufferSize(vs); m.uniforms.uK.value = 0.12 * view.ch.ks * vs.y / Math.tan(cam.fov * Math.PI / 360); };   // tamaño en píxeles: igual de grande respecto al modelo que en el laboratorio
        var S = [], cur = 0; for (var i = 0; i < n; i++) { S.push({ v: new V(), vida: 0, max: 1, g: 0, dr: 0, s0: 0, gr: 1, a0: 1 }); pos[i * 3 + 1] = -99; }
        return {
          // emit: posición, velocidad, vida, tamaño, color, gravedad, rozamiento, opacidad y crecimiento.
          emit: function (x, y, z, vx, vy, vz, vida, s, c, grav, drag, a0, grow) {
            var i = cur++ % n, q = S[i]; pos.set([x, y, z], i * 3); q.v.set(vx, vy, vz); q.vida = q.max = vida; q.g = grav === undefined ? 2 : grav; q.dr = drag === undefined ? 1.5 : drag; q.s0 = s; q.gr = grow === undefined ? 1.6 : grow; q.a0 = a0 === undefined ? 1 : a0;
            col.set([(c >> 16 & 255) / 255, (c >> 8 & 255) / 255, (c & 255) / 255], i * 3);
          },
          update: function (dt) {
            for (var i = 0; i < n; i++) {
              var q = S[i]; if (q.vida <= 0) { siz[i] = 0; alp[i] = 0; continue; }
              q.vida -= dt; var k = 1 - q.vida / q.max, f = Math.exp(-q.dr * dt);
              q.v.x *= f; q.v.z *= f; q.v.y = q.v.y * f - q.g * dt; pos[i * 3] += q.v.x * dt; pos[i * 3 + 1] = Math.max(0.02, pos[i * 3 + 1] + q.v.y * dt); pos[i * 3 + 2] += q.v.z * dt;
              siz[i] = q.s0 * (1 + (q.gr - 1) * k); alp[i] = q.a0 * Math.pow(1 - k, 1.3);
            }
            ['position', 'aSize', 'aAlpha', 'aColor'].forEach(function (a) { geo.attributes[a].needsUpdate = true; });
          }
        };
      }
      var polvo = ps(260, false), brillo = ps(200, true);                 // polvo y ceniza (normal) y destellos y aire (aditivo)

      // Hojas: pequeños planos de color que saltan del suelo.
      var hojas = [], hojaCol = [0x6a8a3a, 0x8a6a2a, 0x5a7a30, 0x9a7a3a], hi = 0, i;
      for (i = 0; i < 20; i++) { var hm = new T.Mesh(new T.PlaneGeometry(0.1, 0.06), new T.MeshBasicMaterial({ color: hojaCol[i % 4], side: T.DoubleSide })); hm.visible = false; g.add(hm); hojas.push({ m: hm, v: new V(), vida: 0, max: 1, sp: new V() }); }
      function hoja(x, y, z, vx, vy, vz) { var h = hojas[hi++ % hojas.length]; h.m.position.set(x, y, z); h.v.set(vx, vy, vz); h.sp.set(rnd(-8, 8), rnd(-8, 8), rnd(-8, 8)); h.vida = h.max = rnd(1.4, 2.2); h.m.visible = true; }

      // Anillos de onda (horizontales o verticales) que crecen y se desvanecen.
      var anillos = [], ai = 0;
      for (i = 0; i < 10; i++) { var am = new T.Mesh(new T.RingGeometry(0.9, 1, 24), new T.MeshBasicMaterial({ transparent: true, blending: T.AdditiveBlending, side: T.DoubleSide, depthWrite: false })); am.visible = false; g.add(am); anillos.push({ m: am, t: 0, dur: 1, s0: 1, s1: 2, delay: 0, on: false }); }
      fx.ring = function (o) {
        var a = anillos[ai++ % anillos.length];
        a.m.position.set(o.x || 0, o.y === undefined ? 1 : o.y, o.z || 0); a.m.rotation.set(o.vert ? 0 : -Math.PI / 2, 0, 0); a.m.material.color.setHex(o.color === undefined ? 0xffffff : o.color);
        a.s0 = o.s0 === undefined ? 0.3 : o.s0; a.s1 = o.s1 === undefined ? 2 : o.s1; a.dur = o.dur || 0.6; a.delay = o.delay || 0; a.t = 0; a.on = true; a.m.visible = false;
      };
      function polvoRadial(x, z, n, vel, color, s) { color = color || 0xb8a98a; s = s || 0.5; for (var k = 0; k < n; k++) { var a = rnd(0, 6.28), v = vel * rnd(0.5, 1); polvo.emit(x + Math.cos(a) * 0.15, 0.05, z + Math.sin(a) * 0.15, Math.cos(a) * v, rnd(0.5, 1.6), Math.sin(a) * v, rnd(0.6, 1.1), rnd(0.3, s), color, 1.5, 2.2, 0.8, 2.2); } }
      function chispas(x, y, z, n, vel, color) { color = color || 0xffe9b0; for (var k = 0; k < n; k++) { var a = rnd(0, 6.28), b = rnd(-0.4, 1); brillo.emit(x, y, z, Math.cos(a) * vel * rnd(0.4, 1), b * vel, Math.sin(a) * vel * rnd(0.4, 1), rnd(0.3, 0.7), rnd(0.1, 0.2), color, 4, 1.2, 1, 0.3); } }
      function hojasRadial(x, z, n, vel) { for (var k = 0; k < n; k++) { var a = rnd(0, 6.28); hoja(x, 0.1, z, Math.cos(a) * vel * rnd(0.4, 1), rnd(1, 3), Math.sin(a) * vel * rnd(0.4, 1)); } }

      // Estela de corte: cinta que sigue la hoja de la espada (en el mundo) y se desvanece.
      var tk = 'sword', t0 = -0.98, t1 = -0.3, N = 24, tp = new Float32Array(N * 6), tc = new Float32Array(N * 6), tg = new T.BufferGeometry(), idx = [], th = [], ta = new V(), tb = new V(), tAct = false;
      for (i = 0; i < N - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      tg.setAttribute('position', new T.BufferAttribute(tp, 3)); tg.setAttribute('color', new T.BufferAttribute(tc, 3)); tg.setIndex(idx); tg.setDrawRange(0, 0);
      var trail = new T.Mesh(tg, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: T.AdditiveBlending, side: T.DoubleSide, depthWrite: false })); trail.frustumCulled = false; scene.add(trail);
      fx.estela = function (on) { tAct = on; };
      function updTrail() {
        if (tAct && rig) { rig[tk].localToWorld(ta.set(0, t0, 0)); rig[tk].localToWorld(tb.set(0, t1, 0)); th.push([ta.x, ta.y, ta.z, tb.x, tb.y, tb.z]); if (th.length > N) th.shift(); } else if (th.length) th.shift();
        th.forEach(function (s, k) { var f = Math.pow(k / Math.max(1, th.length - 1), 1.6); tp.set(s, k * 6); tc.set([0.75 * f, 0.85 * f, f, 0.75 * f, 0.85 * f, f], k * 6); });
        tg.setDrawRange(0, Math.max(0, (th.length - 1) * 6)); tg.attributes.position.needsUpdate = true; tg.attributes.color.needsUpdate = true;
      }

      // Remolino de viento: tres bandas giratorias, motas de aire en espiral, hojas y polvo del suelo.
      var bandas = [0.45, 0.95, 1.45].map(function (y) { var m = new T.Mesh(new T.TorusGeometry(1, 0.025, 4, 24), new T.MeshBasicMaterial({ color: 0xcfe0ff, transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: 0 })); m.position.y = y; m.visible = false; g.add(m); return m; });
      var wAct = false, wk = 0, wp = 0, wh = 0;
      fx.torbellino = function (on) { wAct = on; };
      function updWhirl(dt, t) {
        wk = clamp(wk + (wAct ? dt * 4 : -dt * 3));
        bandas.forEach(function (m, k) { m.visible = wk > 0; m.rotation.set(Math.PI / 2 + Math.sin(t * 3 + k) * 0.15, 0, t * (14 + k * 3) * (k % 2 ? -1 : 1)); m.scale.setScalar((1.0 + k * 0.12) * (0.6 + 0.5 * wk)); m.material.opacity = 0.7 * wk * (1 - k * 0.15); });
        if (!wAct) return;
        wp += dt; wh += dt;
        for (var k = 0; k < 2; k++) { var a = t * 14 + rnd(0, 6.28), r = rnd(1, 1.5); brillo.emit(Math.cos(a) * r, rnd(0.1, 1.8), Math.sin(a) * r, -Math.sin(a) * 4.5, rnd(0.5, 1.5), Math.cos(a) * 4.5, 0.5, rnd(0.12, 0.2), 0xcfe0ff, 0, 1.2, 0.9, 0.4); }
        if (wp > 0.06) { wp = 0; var b = rnd(0, 6.28); polvo.emit(Math.cos(b) * 1.3, 0.05, Math.sin(b) * 1.3, -Math.sin(b) * 3.5, rnd(0.4, 1.2), Math.cos(b) * 3.5, rnd(0.7, 1.2), rnd(0.3, 0.5), 0xb8a98a, 0.5, 1.4, 0.7, 2); }
        if (wh > 0.1) { wh = 0; var c = rnd(0, 6.28); hoja(Math.cos(c) * 1.2, 0.1, Math.sin(c) * 1.2, -Math.sin(c) * 4, rnd(1.5, 3), Math.cos(c) * 4); }
      }

      // Impactos de cada habilidad (la sacudida de cámara y los números los pone TT.PlayFX).
      fx.golpe = function () { fx.ring({ y: 1.1, z: 0.9 + fx.hz, vert: true, s0: 0.2, s1: 1.4, dur: 0.35, color: 0xcfe0ff }); chispas(0, 1.0, 0.9 + fx.hz, 12, 3.5); polvoRadial(0, 0.9 + fx.hz, 8, 2, 0xb8a98a, 0.4); };
      fx.escudo = function () {
        var z = fx.hz + 0.9;
        fx.ring({ y: 0.05, z: z, s0: 0.3, s1: 2.8, dur: 0.55, color: 0xe8d8b0 }); fx.ring({ y: 0.05, z: z, s0: 0.2, s1: 2, dur: 0.45, color: 0xcfe0ff, delay: 0.08 }); fx.ring({ y: 1.2, z: z - 0.1, vert: true, s0: 0.3, s1: 1.9, dur: 0.4, color: 0xcfe0ff });
        polvoRadial(0, z, 26, 4.2); hojasRadial(0, z, 8, 3.5); chispas(0, 1.2, z, 14, 3.8);
      };
      fx.provocar = function () { for (var k = 0; k < 3; k++) fx.ring({ y: 1.75 + k * 0.1, s0: 0.25, s1: 1.5 + k * 0.2, dur: 0.9, color: 0xffd36a, delay: k * 0.22 }); chispas(0, 1.8, 0.1, 22, 2.4, 0xffe08a); };
      fx.remolino = function (fin) { fx.estela(!fin); fx.torbellino(!fin); fx.ring({ y: 0.05, s0: fin ? 0.8 : 0.5, s1: fin ? 3 : 2.2, dur: fin ? 0.6 : 0.5, color: 0xd9c9a0 }); };

      fx.muerte = function () { polvoRadial(0, -0.9, 30, 2.8, 0xa89a7a, 0.6); fx.ring({ y: 0.05, z: -0.9, s0: 0.3, s1: 2.2, dur: 0.6, color: 0xa89a7a }); hojasRadial(0, -0.9, 5, 2); };
      fx.bind = function (raw, key, y0, y1) { rig = raw; if (key) { tk = key; t0 = y0; t1 = y1; } };   // key = arma cuya hoja deja estela (y0..y1 = punta..empuñadura en coordenadas del arma)
      fx.dust = polvoRadial; fx.sparks = chispas;                                                     // para los efectos de los enemigos
      fx.puff = function (x, y, z, vx, vy, vz, vida, s, c) { brillo.emit(x, y, z, vx, vy, vz, vida, s, c, 0, 3, 1, 0.2); };
      fx.update = function (dt, t) {
        if (!world) g.rotation.y = view.yaw;
        anillos.forEach(function (a) { if (!a.on) return; if (a.delay > 0) { a.delay -= dt; return; } a.t += dt; var u = a.t / a.dur; if (u >= 1) { a.on = false; a.m.visible = false; return; } a.m.visible = true; a.m.scale.setScalar(lerp(a.s0, a.s1, 1 - Math.pow(1 - u, 2))); a.m.material.opacity = 0.9 * (1 - u); });
        hojas.forEach(function (h) { if (h.vida <= 0) { h.m.visible = false; return; } h.vida -= dt; h.v.y -= 1.6 * dt; h.v.multiplyScalar(Math.exp(-0.8 * dt)); h.m.position.addScaledVector(h.v, dt); if (h.m.position.y < 0.03) { h.m.position.y = 0.03; h.v.set(0, 0, 0); } h.m.rotation.x += h.sp.x * dt; h.m.rotation.y += h.sp.y * dt; h.m.scale.setScalar(Math.min(1, h.vida / 0.4)); });
        polvo.update(dt); brillo.update(dt); updTrail(); updWhirl(dt, t);
      };
      fx.clear = function () { tAct = false; wAct = false; th.length = 0; anillos.forEach(function (a) { a.on = false; a.m.visible = false; }); hojas.forEach(function (h) { h.vida = 0; h.m.visible = false; }); };
      return fx;
    }
  };
})();
// FIN DE ARCHIVO
