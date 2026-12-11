// Efectos de Tom que crecen con su nivel (TT.FXTier: 1 = como siempre, 2 = más anillos/chispas y fogonazo de luz, 3 = onda de choque, columna dorada y mucha luz).
// Envuelve las funciones de impacto de TT.TomFX (golpe, escudo, provocar, remolino) sin tocar su código: llama a la original y añade encima. Solo vista.
window.TT = window.TT || {};
(function () {
  TT.TomTier = {
    wrap: function (fx, scene, view) {
      var V = THREE.Vector3, L = TT.FXTier.light(scene), whirl = false, rnd = function (a, b) { return a + Math.random() * (b - a); };
      var golpe = fx.golpe, escudo = fx.escudo, prov = fx.provocar, rem = fx.remolino, upd = fx.update;
      function tier() { return TT.FXTier.of(view.u); }
      function glow(x, y, z, col, i, dur) { fx.g.updateWorldMatrix(true, false); var p = fx.g.localToWorld(new V(x, y, z)); L.pulse(p.x, p.y, p.z, col, i, dur); }
      fx.golpe = function () {                                                       // tajo: onda extra, chispas y luz al impactar
        golpe(); var t = tier(); if (t < 2) return; var z = 0.9 + fx.hz, K = TT.FXTier.k(t);
        fx.ring({ y: 1.1, z: z, vert: true, s0: 0.3, s1: 1.8 + 0.4 * t, dur: 0.45, color: 0xffffff, delay: 0.06 }); fx.sparks(0, 1, z, Math.round(14 * K), 5, 0xcfe0ff); glow(0, 1.1, z, 0xcfe0ff, [0, 0, 3, 6][t], 0.35);
        if (t > 2) { fx.ring({ y: 0.05, z: z, s0: 0.3, s1: 3.4, dur: 0.55, color: 0xcfe0ff }); fx.sparks(0, 1.2, z, 30, 7, 0xffffff); }
      };
      fx.escudo = function () {                                                      // escudazo: ondas y luz dorada
        escudo(); var t = tier(); if (t < 2) return; var z = 0.9 + fx.hz, K = TT.FXTier.k(t);
        fx.ring({ y: 0.05, z: z, s0: 0.3, s1: 3.6, dur: 0.6, color: 0xffe08a, delay: 0.1 }); fx.sparks(0, 1.2, z, Math.round(16 * K), 5, 0xffe08a); glow(0, 1.2, z, 0xffe08a, [0, 0, 3, 7][t], 0.4);
        if (t > 2) { fx.ring({ y: 0.05, z: z, s0: 0.3, s1: 5, dur: 0.8, color: 0xffffff, delay: 0.2 }); fx.ring({ y: 1.2, z: z - 0.1, vert: true, s0: 0.3, s1: 3, dur: 0.5, color: 0xffe08a, delay: 0.05 }); }
      };
      fx.provocar = function () {                                                    // grito: más aros dorados y, en el nivel alto, una columna de luz
        prov(); var t = tier(); if (t < 2) return; var K = TT.FXTier.k(t), k;
        for (k = 0; k < t + 1; k++) fx.ring({ y: 0.05, s0: 0.3, s1: 2 + k * 0.6, dur: 0.8, color: 0xffd36a, delay: 0.1 + k * 0.18 }); glow(0, 1.8, 0.1, 0xffd36a, [0, 0, 3, 6][t], 0.6);
        if (t > 2) for (k = 0; k < 40; k++) { var a = rnd(0, 6.28), r = rnd(0.2, 1); fx.puff(Math.cos(a) * r, rnd(0, 0.5), Math.sin(a) * r, 0, rnd(2, 4.5), 0, rnd(0.6, 1.2), rnd(0.15, 0.3), k % 2 ? 0xffd36a : 0xffffff); }
      };
      fx.remolino = function (fin) { rem(fin); whirl = !fin; var t = tier(); if (t > 1) { fx.ring({ y: 0.05, s0: 0.5, s1: 2.8 + 0.5 * t, dur: 0.6, color: 0xffffff, delay: 0.08 }); glow(0, 1, 0, 0xcfe0ff, [0, 0, 2, 4][t], 0.4); } };
      fx.update = function (dt, time) {
        upd(dt, time); L.update(dt, time); var t = tier();
        if (whirl && t > 1) { var p; fx.g.updateWorldMatrix(true, false); p = fx.g.localToWorld(new V(0, 1, 0)); L.hold(p.x, p.y, p.z, 0xcfe0ff, [0, 0, 1.5, 3][t]);   // luz sostenida mientras gira
          if (t > 2) for (var k = 0; k < 3; k++) { var a = time * 16 + k * 2.1, r = rnd(0.9, 1.6); fx.puff(Math.cos(a) * r, rnd(0.1, 1.8), Math.sin(a) * r, -Math.sin(a) * 4, rnd(0.5, 1.5), Math.cos(a) * 4, 0.45, rnd(0.15, 0.25), k % 2 ? 0xffe9b0 : 0xffffff); } }
      };
      return fx;
    }
  };
})();
// FIN DE ARCHIVO
