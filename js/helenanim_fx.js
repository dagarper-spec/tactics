// Hechizos de Helen (js/helenanim.js): bolas de energía, lanza de hielo, cristales y esquirlas, con partículas y luz que CRECEN con el nivel (TT.FXTier: 1, 2, 3).
// make(c) con c = { scene, view, fx (TT.TomFX mundo), light (TT.FXTier.light), ks, tip(), target(), ground() } -> { begin(tier), charge(on, col), cast(id), update(dt, time), clear() }. Solo vista.
window.TT = window.TT || {};
(function () {
  var FUEGO = 0xff7a1a, HIELO = 0x7acbff, VERDE = 0x4aff4a, FLY = { flame: 0.3, fireball: 0.45, frost: 0.45, icelance: 0.12 };
  TT.HelenFX = {
    FLY: FLY,
    make: function (c) {
      var T = THREE, V = T.Vector3, scene = c.scene, fx = c.fx, ks = c.ks, L = c.light, tier = 1, K = 1, charging = null, i, rnd = function (a, b) { return a + Math.random() * (b - a); };
      // Bolas (núcleo + halo aditivo) y lanza: grupos reutilizables (object pooling).
      var gC = new T.IcosahedronGeometry(1, 1), gH = new T.IcosahedronGeometry(1.7, 0), gK = new T.ConeGeometry(0.5, 1, 5), gS = new T.ConeGeometry(0.08, 1.4, 6);
      function bolaMesh() { var g = new T.Group(), n = new T.Mesh(gC, new T.MeshBasicMaterial({ color: 0xffffff })), h = new T.Mesh(gH, new T.MeshBasicMaterial({ transparent: true, opacity: 0.2, blending: T.AdditiveBlending, depthWrite: false })); g.add(n, h); g.visible = false; scene.add(g); return { m: g, n: n, h: h, on: false }; }
      var bolas = [bolaMesh(), bolaMesh(), bolaMesh(), bolaMesh()], vuelos = [];
      var lanza = (function () {
        var g = new T.Group(), hi = new T.MeshStandardMaterial({ color: 0xcfeaff, flatShading: true, transparent: true, opacity: 0.85, emissive: new T.Color(0x4aa8ff), emissiveIntensity: 0.45 });
        var k = new T.Mesh(gS, hi); k.rotation.x = Math.PI / 2; k.position.z = 0.7; g.add(k);
        [0, 2.1, 4.2].forEach(function (a) { var s = new T.Mesh(new T.ConeGeometry(0.04, 0.45, 4), hi); s.rotation.x = Math.PI / 2; s.position.set(Math.sin(a) * 0.12, Math.cos(a) * 0.12, 0.2); g.add(s); });
        g.visible = false; scene.add(g); return { m: g, t: 0, on: false };
      })();
      // Cristales y esquirlas de hielo: conos que brotan del suelo o salen despedidos y se funden.
      var piezas = []; for (i = 0; i < 44; i++) { var pm = new T.Mesh(gK, new T.MeshStandardMaterial({ color: 0xcfeaff, flatShading: true, transparent: true, opacity: 0.9, emissive: new T.Color(0x4aa8ff), emissiveIntensity: 0.6 })); pm.visible = false; scene.add(pm); piezas.push({ m: pm, on: false, v: new V(), sp: new V(), t: 0, dur: 1, delay: 0, cristal: false, h: 1 }); }
      function pieza() { for (var j = 0; j < piezas.length; j++) if (!piezas[j].on) return piezas[j]; return null; }
      var llamas = [];                                                              // focos que siguen ardiendo tras la explosión (niveles altos)
      function bola(col, nuc, r) { for (var j = 0; j < bolas.length; j++) if (!bolas[j].on) { var b = bolas[j]; b.on = true; b.n.material.color.setHex(nuc); b.h.material.color.setHex(col); b.m.scale.setScalar(r * ks); b.m.visible = true; return b; } return bolas[0]; }
      function volar(m, a, b, dur, fin, trail, tS) { m.position.copy(a); m.lookAt(b); vuelos.push({ m: m, a: a.clone(), b: b.clone(), t: 0, dur: dur, fin: fin, trail: trail, ts: tS }); }
      var H = { begin: function (t) { tier = t; K = 1 + (TT.FXTier.k(t) - 1) * 0.55; }, clear: function () { charging = null; vuelos.length = 0; llamas.length = 0; bolas.forEach(function (b) { b.on = false; b.m.visible = false; }); lanza.on = false; lanza.m.visible = false; piezas.forEach(function (p) { p.on = false; p.m.visible = false; }); },
        charge: function (on, col) { charging = on ? col : null; } };
      function sparks(p, n, v, col) { fx.sparks(p.x, p.y, p.z, Math.round(n * K), v, col); }
      function onda(p, s1, col, vert, delay) { fx.ring({ x: p.x, y: vert ? p.y : c.ground() + 0.05, z: p.z, vert: vert, s0: 0.3, s1: s1, dur: 0.5, color: col, delay: delay || 0 }); }
      // Impactos: cada nivel suma anillos, partículas, luz y (en el 3) efectos que duran después del golpe.
      var IMP = {
        flame: function (q) { onda(q, 0.8 + 0.3 * tier, VERDE, true); sparks(q, 10, 2.4, 0x8aff8a); if (tier > 1) { onda(q, 1.6, 0xd8ffd0, false, 0.08); L.pulse(q.x, q.y + 0.4, q.z, VERDE, 0.5 * tier, 0.3); } if (tier > 2) fx.sparks(q.x, q.y, q.z, 14, 4, 0xd8ffd0); },
        fireball: function (q) { var g = c.ground(); onda(q, 2.4, FUEGO, true); onda(q, 2.6, 0xff5a1a, false); sparks(q, 34, 4.8, 0xffa040); fx.dust(q.x, q.z, Math.round(18 * K), 3, 0x4a3a2a, 0.55);
          for (var j = 0, n = Math.round(26 * K); j < n; j++) fx.puff(q.x + rnd(-0.3, 0.3), q.y + rnd(-0.3, 0.3), q.z + rnd(-0.3, 0.3), rnd(-1.2, 1.2), rnd(1.5, 3.6), rnd(-1.2, 1.2), rnd(0.6, 1.1), rnd(0.18, 0.32), j % 2 ? 0xff8a2a : 0xffd070);
          L.pulse(q.x, q.y + 0.6, q.z, 0xff8a2a, [0, 1.3, 2.2, 3.4][tier], 0.35 + 0.15 * tier);
          if (tier > 1) { onda(q, 3.6, 0xffd070, false, 0.12); llamas.push({ x: q.x, z: q.z, g: g, t: 0.5 + 0.4 * tier, r: 0.9 }); }
          if (tier > 2) { onda(q, 4.8, 0xff5a1a, false, 0.3); onda(q, 3, 0xffe9b0, true, 0.15); llamas.push({ x: q.x, z: q.z, g: g, t: 1.8, r: 1.6 }); } },
        frost: function (q) { var g = c.ground(); onda(q, 2.4, HIELO, true); onda(q, 2.8, 0xe8f6ff, false); sparks(q, 34, 4.4, 0xcfeaff);
          for (var j = 0, n = Math.round(30 * K); j < n; j++) { var a = rnd(0, 6.28), v = rnd(1, 3.4); fx.puff(q.x + Math.cos(a) * 0.2, g + rnd(0.1, 0.8), q.z + Math.sin(a) * 0.2, Math.cos(a) * v, rnd(0.2, 1.4), Math.sin(a) * v, rnd(0.8, 1.4), rnd(0.18, 0.32), 0xe8f6ff); }
          L.pulse(q.x, q.y + 0.6, q.z, 0x9ad8ff, [0, 1.3, 2.2, 3][tier], 0.35 + 0.15 * tier);
          var nc = [0, 6, 9, 14][tier]; for (var k = 0; k < nc; k++) { var p = pieza(); if (!p) break; var ang = k * 6.28 / nc, rad = 0.9 + (k % 2) * 0.5 * (tier > 1 ? 1 : 0), hh = (0.6 + rnd(0, 0.3)) * (1 + 0.35 * (tier - 1));
            p.on = true; p.cristal = true; p.t = 0; p.dur = 3; p.delay = k * 0.04; p.h = hh * ks; p.m.position.set(q.x + Math.cos(ang) * rad, g + 0.3 * ks, q.z + Math.sin(ang) * rad); p.m.rotation.set(Math.sin(ang) * 0.25, 0, -Math.cos(ang) * 0.25); p.m.scale.set(0.2 * ks, 0.01, 0.2 * ks); p.m.material.opacity = 0.85; p.m.visible = true; }
          if (tier > 1) onda(q, 3.6, 0xbfeaff, false, 0.15); if (tier > 2) { onda(q, 4.8, 0x9ad8ff, false, 0.32); onda(q, 3, 0xffffff, true, 0.2); } },
        icelance: function (q) { onda(q, 1.8, HIELO, true); sparks(q, 22, 4.6, 0xe8f6ff); L.pulse(q.x, q.y + 0.4, q.z, 0x9ad8ff, [0, 0.8, 1.6, 2.6][tier], 0.3);
          for (var j = 0, n = Math.min(30, Math.round(18 * K)); j < n; j++) { var p = pieza(); if (!p) break; p.on = true; p.cristal = false; p.t = 0; p.dur = 0.9; p.delay = 0; p.m.position.copy(q); p.m.scale.set(0.07 * ks, rnd(0.12, 0.26) * ks, 0.07 * ks); p.v.set(rnd(-2.6, 1), rnd(-0.5, 3), rnd(-2.2, 2.2)); p.sp.set(rnd(-9, 9), rnd(-9, 9), 0); p.m.material.opacity = 0.9; p.m.visible = true; }
          if (tier > 1) onda(q, 2.6, 0xe8f6ff, false, 0.1); if (tier > 2) { onda(q, 3.4, 0x9ad8ff, true, 0.18); sparks(q, 20, 6, 0xffffff); } }
      };
      var COL = { flame: [VERDE, 0xd8ffd0, 0.11], fireball: [FUEGO, 0xffe08a, 0.26], frost: [HIELO, 0xffffff, 0.26] };
      H.form = function () { lanza.on = true; lanza.t = 0; lanza.m.visible = true; lanza.m.scale.setScalar(0.01); };
      H.cast = function (id) {
        var p = c.tip(), q = c.target(), cfg = COL[id], f = 1 + 0.18 * (tier - 1);
        if (id === 'icelance') {
          if (!lanza.on) H.form(); lanza.on = false; var m = lanza.m; m.scale.setScalar(ks * f); volar(m, m.position.clone(), q, FLY.icelance, function (e) { m.visible = false; IMP.icelance(e); }, 0xcfefff, 0.2);
        } else {
          var b = bola(cfg[0], cfg[1], cfg[2] * f); volar(b.m, p, q, FLY[id], function (e) { b.on = false; b.m.visible = false; IMP[id](e); }, cfg[0], id === 'flame' ? 0.15 : 0.34);
        }
        onda(p, 1.2, id === 'flame' ? VERDE : id === 'fireball' ? FUEGO : HIELO, true); sparks(p, 14, 3.4, id === 'fireball' ? FUEGO : id === 'flame' ? VERDE : HIELO);
        L.pulse(p.x, p.y, p.z, id === 'fireball' ? 0xff8a2a : id === 'flame' ? 0x6aff6a : 0x9ad8ff, 0.4 + 0.3 * tier, 0.25);
      };
      H.update = function (dt, time) {
        var j, e, u, p;
        for (j = vuelos.length - 1; j >= 0; j--) { e = vuelos[j]; e.t += dt; u = Math.min(1, e.t / e.dur); e.m.position.lerpVectors(e.a, e.b, u);
          fx.puff(e.m.position.x, e.m.position.y, e.m.position.z, 0, 0, 0, 0.3 + 0.05 * tier, e.ts * (1 + 0.15 * (tier - 1)) * ks / 1.2, e.trail);
          if (tier > 1) L.hold(e.m.position.x, e.m.position.y, e.m.position.z, e.trail, 0.5 * tier);
          if (u >= 1) { vuelos.splice(j, 1); e.fin(e.b); } }
        if (lanza.on) { lanza.t += dt; p = c.tip(); var d = c.target().sub(p).normalize(), s = Math.min(1, lanza.t / 0.5); s = Math.max(0.01, s * s * (3 - 2 * s)) * ks * (1 + 0.18 * (tier - 1)); lanza.m.position.copy(p).addScaledVector(d, 0.35); lanza.m.lookAt(lanza.m.position.clone().add(d)); lanza.m.scale.setScalar(s);
          for (j = 0; j < Math.round(K); j++) fx.puff(p.x + rnd(-0.3, 0.3), p.y + rnd(-0.3, 0.3), p.z + rnd(-0.3, 0.3), 0, 0, 0, 0.4, 0.09, 0xcfeaff); if (tier > 1) L.hold(p.x, p.y, p.z, 0x9ad8ff, 0.7 * tier); }
        if (charging !== null) { p = c.tip(); for (j = 0; j < Math.round(K * 1.2); j++) fx.puff(p.x + rnd(-0.4, 0.4), p.y + rnd(-0.4, 0.4), p.z + rnd(-0.4, 0.4), 0, 0, 0, 0.35, 0.1, charging); if (tier > 1) L.hold(p.x, p.y, p.z, charging, 0.5 * tier); }
        for (j = llamas.length - 1; j >= 0; j--) { e = llamas[j]; e.t -= dt; for (var n = 0; n < K; n++) { var a = rnd(0, 6.28), r = rnd(0, e.r); fx.puff(e.x + Math.cos(a) * r, e.g + 0.1, e.z + Math.sin(a) * r, 0, rnd(0.8, 2), 0, rnd(0.4, 0.8), rnd(0.14, 0.26), n % 2 ? 0xff8a2a : 0xffd070); } if (e.t <= 0) llamas.splice(j, 1); }
        for (j = 0; j < piezas.length; j++) { e = piezas[j]; if (!e.on) continue; e.t += dt;
          if (e.cristal) { var a2 = e.t - e.delay; if (a2 < 0) continue; var gr = a2 < 0.25 ? Math.max(0.01, a2 / 0.25) : 1; e.m.scale.set(0.2 * ks, e.h * gr, 0.2 * ks); e.m.position.y = c.ground() + e.h * gr * 0.5; e.m.material.opacity = 0.85 * (a2 > e.dur - 0.8 ? Math.max(0, (e.dur - a2) / 0.8) : 1); if (a2 >= e.dur) { e.on = false; e.m.visible = false; } }
          else { e.v.y -= 7 * dt; e.m.position.addScaledVector(e.v, dt); e.m.rotation.x += e.sp.x * dt; e.m.rotation.y += e.sp.y * dt; if (e.m.position.y < c.ground() + 0.03) { e.m.position.y = c.ground() + 0.03; e.v.multiplyScalar(0.3); } e.m.material.opacity = 0.9 * Math.max(0, 1 - e.t / e.dur); if (e.t >= e.dur) { e.on = false; e.m.visible = false; } } }
      };
      return H;
    }
  };
})();
// FIN DE ARCHIVO
