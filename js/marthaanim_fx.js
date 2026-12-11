// Habilidades de Martha (js/marthaanim.js): bolas de luz (verde, rosa, dorada lenta), luz que cae del cielo con columna, motas y luz que CRECEN con el nivel (TT.FXTier: 1, 2, 3).
// make(c) con c = { scene, view, fx (TT.TomFX mundo), light (TT.FXTier.light), ks, tip(), target(), ground() } -> { begin(tier), charge(on, col), cast(id), update(dt, time), clear() }. Solo vista.
window.TT = window.TT || {};
(function () {
  var VERDE = 0x4aff4a, ROSA = 0xff7ac8, ORO = 0xffd84a, FLY = { ray: 0.3, heal: 0.4, bless: 0.65, holy: 0.85 };   // bless vuela el doble de lento que ray; holy = 0.55 s de subida + 0.3 s de caída
  TT.MarthaFX = {
    FLY: FLY,
    make: function (c) {
      var T = THREE, V = T.Vector3, scene = c.scene, fx = c.fx, ks = c.ks, L = c.light, tier = 1, K = 1, charging = null, rnd = function (a, b) { return a + Math.random() * (b - a); };
      var gC = new T.IcosahedronGeometry(1, 1), gH = new T.IcosahedronGeometry(1.7, 0);
      function bolaMesh() { var g = new T.Group(), n = new T.Mesh(gC, new T.MeshBasicMaterial({ color: 0xffffff })), h = new T.Mesh(gH, new T.MeshBasicMaterial({ transparent: true, opacity: 0.2, blending: T.AdditiveBlending, depthWrite: false })); g.add(n, h); g.visible = false; scene.add(g); return { m: g, n: n, h: h, on: false }; }
      var bolas = [bolaMesh(), bolaMesh(), bolaMesh(), bolaMesh()], vuelos = [], pend = [];   // object pooling: 4 bolas reutilizables
      var col = new T.Mesh(new T.CylinderGeometry(1, 1, 12, 12, 1, true), new T.MeshBasicMaterial({ color: 0xfff0a0, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })), colT = 0, colOn = false;
      col.visible = false; scene.add(col);                                                         // columna de luz de «holy»
      function bola(cc, nuc, r) { for (var j = 0; j < bolas.length; j++) if (!bolas[j].on) { var b = bolas[j]; b.on = true; b.n.material.color.setHex(nuc); b.h.material.color.setHex(cc); b.m.scale.setScalar(r * ks); b.m.visible = true; return b; } return bolas[0]; }
      function volar(m, a, b, dur, fin, trail, tS) { m.position.copy(a); vuelos.push({ m: m, a: a.clone(), b: b.clone(), t: 0, dur: dur, fin: fin, trail: trail, ts: tS }); }
      var H = { begin: function (t) { tier = t; K = 1 + (TT.FXTier.k(t) - 1) * 0.55; }, charge: function (on, cc) { charging = on ? cc : null; },
        clear: function () { charging = null; vuelos.length = 0; pend.length = 0; colOn = false; col.visible = false; bolas.forEach(function (b) { b.on = false; b.m.visible = false; }); } };
      function sparks(p, n, v, cc) { fx.sparks(p.x, p.y, p.z, Math.round(n * K), v, cc); }
      function onda(p, s1, cc, vert, delay) { fx.ring({ x: p.x, y: vert ? p.y : c.ground() + 0.05, z: p.z, vert: vert, s0: 0.3, s1: s1, dur: 0.5, color: cc, delay: delay || 0 }); }
      function motas(q, n, c1, c2) { for (var j = 0, m = Math.round(n * K); j < m; j++) fx.puff(q.x + rnd(-0.5, 0.5), c.ground() + rnd(0.1, 1.2), q.z + rnd(-0.5, 0.5), rnd(-0.3, 0.3), rnd(0.6, 1.8), rnd(-0.3, 0.3), rnd(0.9, 1.5), rnd(0.14, 0.26), j % 2 ? c1 : c2); }
      var IMP = {
        ray: function (q) { onda(q, 0.8 + 0.3 * tier, VERDE, true); sparks(q, 10, 2.4, 0x8aff8a); if (tier > 1) { onda(q, 1.6, 0xd8ffd0, false, 0.08); L.pulse(q.x, q.y + 0.4, q.z, VERDE, 0.5 * tier, 0.3); } if (tier > 2) fx.sparks(q.x, q.y, q.z, 14, 4, 0xd8ffd0); },
        heal: function (q) { onda(q, 2.2, ROSA, true); onda(q, 2.4, 0xffa0d8, false); motas(q, 26, 0xff9ad0, 0xffe0f0); sparks(q, 16, 2.8, 0xffb0e0); L.pulse(q.x, q.y + 0.5, q.z, 0xff9ad0, [0, 1, 1.8, 2.8][tier], 0.4);
          if (tier > 1) { onda(q, 3.2, 0xffe0f0, false, 0.14); motas(q, 14, 0xffe0f0, 0xffffff); } if (tier > 2) { onda(q, 4.2, ROSA, false, 0.3); onda(q, 2.8, 0xffffff, true, 0.18); } },
        bless: function (q) { onda(q, 2.1, ORO, true); onda(q, 2.4, 0xfff0a0, false); sparks(q, 26, 4, 0xffe890); motas(q, 20, 0xfff0a0, 0xffffff); L.pulse(q.x, q.y + 0.5, q.z, 0xffd84a, [0, 1.2, 2, 3][tier], 0.4);
          if (tier > 1) { onda(q, 3.2, 0xffe890, false, 0.12); sparks(q, 14, 5, 0xffffff); } if (tier > 2) { onda(q, 4.4, ORO, false, 0.28); onda(q, 3, 0xffffff, true, 0.16); } },
        holy: function (q) { colOn = true; colT = 0; var r = (0.55 + 0.15 * (tier - 1)) * ks; col.scale.set(r, 1, r); col.position.set(q.x, c.ground() + 6, q.z); col.visible = true; col.material.opacity = 0.35 + 0.08 * tier;
          onda(q, 3, ORO, false); onda(q, 2, 0xffffff, false, 0.06); onda(q, 2.4, ORO, true); sparks(q, 38, 4.2, 0xffe070); motas(q, 22, 0xffe070, 0xffffff); fx.dust(q.x, q.z, Math.round(14 * K), 2.6, 0xc8b890, 0.5);
          L.pulse(q.x, q.y + 0.6, q.z, 0xffe070, [0, 1.4, 2.4, 3.6][tier], 0.4 + 0.15 * tier); if (tier > 1) { onda(q, 4, 0xffe890, false, 0.14); motas(q, 14, 0xfff0a0, 0xffffff); } if (tier > 2) { onda(q, 5, ORO, false, 0.3); onda(q, 3.2, 0xffffff, true, 0.2); } }
      };
      var CFG = { ray: [VERDE, 0xd8ffd0, 0.11, 0xe0ffe0, 0.15], heal: [ROSA, 0xffe0f0, 0.24, 0xffa0d8, 0.3], bless: [ORO, 0xfff6c0, 0.2, 0xffe890, 0.26], holy: [ORO, 0xfff6c0, 0.17, 0xffe070, 0.22] };
      H.cast = function (id) {
        var p = c.tip(), q = c.target(), cf = CFG[id], f = 1 + 0.18 * (tier - 1), b = bola(cf[0], cf[1], cf[2] * f), tl = cf[3];
        if (id === 'holy') {                                                                       // sube al cielo y, 0.55 s después, cae una luz mayor sobre el objetivo
          volar(b.m, p, new V(p.x + 0.2, p.y + 5, p.z), 0.35, function (e) { b.on = false; b.m.visible = false; sparks(e, 14, 3, 0xffe070); onda(e, 1.8, ORO, true); }, tl, cf[4]);
          onda(new V(q.x, 0, q.z), 1.9, ORO, false); pend.push({ t: 0.55, fn: function () { var g = bola(ORO, 0xffffff, 0.4 * (1 + 0.15 * (tier - 1))), s = new V(q.x, q.y + 8, q.z); volar(g.m, s, q, 0.3, function (e) { g.on = false; g.m.visible = false; IMP.holy(e); }, 0xffe070, 0.42); } });
        } else volar(b.m, p, q, FLY[id], function (e) { b.on = false; b.m.visible = false; IMP[id](e); }, tl, cf[4]);
        onda(p, 1.2, cf[0], true); sparks(p, 14, 3.4, cf[0]); L.pulse(p.x, p.y, p.z, cf[0], 0.4 + 0.3 * tier, 0.25);
      };
      H.update = function (dt, time) {
        var j, e, u, p;
        for (j = pend.length - 1; j >= 0; j--) { pend[j].t -= dt; if (pend[j].t <= 0) { e = pend.splice(j, 1)[0]; e.fn(); } }
        for (j = vuelos.length - 1; j >= 0; j--) { e = vuelos[j]; e.t += dt; u = Math.min(1, e.t / e.dur); e.m.position.lerpVectors(e.a, e.b, u);
          fx.puff(e.m.position.x, e.m.position.y, e.m.position.z, 0, 0, 0, 0.3 + 0.05 * tier, e.ts * (1 + 0.15 * (tier - 1)) * ks / 1.2, e.trail);
          if (tier > 1) L.hold(e.m.position.x, e.m.position.y, e.m.position.z, e.trail, 0.5 * tier);
          if (u >= 1) { vuelos.splice(j, 1); e.fin(e.b); } }
        if (charging !== null) { p = c.tip(); for (j = 0; j < Math.round(K * 1.2); j++) fx.puff(p.x + rnd(-0.4, 0.4), p.y + rnd(-0.4, 0.4), p.z + rnd(-0.4, 0.4), 0, 0, 0, 0.35, 0.1, charging); if (tier > 1) L.hold(p.x, p.y, p.z, charging, 0.5 * tier); }
        if (colOn) { colT += dt; col.material.opacity = Math.max(0, (0.35 + 0.08 * tier) * (1 - colT / 0.8)); if (colT >= 0.8) { colOn = false; col.visible = false; } }
      };
      return H;
    }
  };
})();
// FIN DE ARCHIVO
