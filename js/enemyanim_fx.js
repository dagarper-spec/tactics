// Efectos propios de los enemigos para TT.EnemyAnim (se piden con cfg.extra): 'spears' = abanico de lanzas de hueso que brotan del suelo hacia el objetivo,
// 'bones' = huesos sueltos que saltan al desmoronarse. Cada efecto tiene su propia reserva de mallas, reutilizada. fire() lo dispara un evento; update(dt) cada fotograma. Solo vista.
window.TT = window.TT || {};
(function () {
  var VERDE = 0x6affd0, R = function (a, b) { return a + Math.random() * (b - a); };
  function ease(u) { return u * u * (3 - 2 * u); }
  TT.EnemyAnim.X = {
    spears: function (c) {
      var T = THREE, pool = [], mat = new T.MeshStandardMaterial({ color: 0xd8d0b8, flatShading: true, roughness: 0.95 }), geo = new T.ConeGeometry(0.14, 0.75, 5);
      for (var i = 0; i < 18; i++) { var m = new T.Mesh(geo, mat); m.castShadow = true; m.visible = false; c.scene.add(m); pool.push({ m: m, x: 0, z: 0, t: 0, on: false, emit: false }); }
      return {
        fire: function () {                                              // tres líneas (centro y ±0,38 rad) hacia el objetivo; si no hay, al frente
          var v = c.view, a = c.aim(), ang = v.yaw, d = 3, k = 0, n = 0;
          if (a) { ang = Math.atan2(a.x - v.pos.x, a.z - v.pos.z); d = Math.hypot(a.x - v.pos.x, a.z - v.pos.z); }
          var t0 = Math.max(0.8, Math.min(1.3, d - 0.5)), t1 = Math.min(5.2, Math.max(d + 0.8, 2.3));
          [0, 0.38, -0.38].forEach(function (o) { for (var t = t0; t <= t1 && k < pool.length; t += 0.78) { var p = pool[k++]; p.x = v.pos.x + Math.sin(ang + o) * t; p.z = v.pos.z + Math.cos(ang + o) * t; p.t = -(n++) * 0.05; p.on = true; p.emit = false; } });
          c.fx.sparks(v.pos.x, v.pos.y + 1.5, v.pos.z, 18, 3, VERDE);
        },
        update: function (dt) {
          var y = c.view.pos.y;
          pool.forEach(function (p) {
            if (!p.on) return; p.t += dt; if (p.t < 0) return;
            if (!p.emit) { p.emit = true; p.m.visible = true; c.fx.dust(p.x, p.z, 5, 1.4, 0x9a9a80, 0.3); c.fx.sparks(p.x, y + 0.2, p.z, 3, 1.5, VERDE); }
            var s = p.t < 0.15 ? ease(p.t / 0.15) : p.t < 0.8 ? 1 : Math.max(0, 1 - (p.t - 0.8) / 0.3);
            p.m.scale.y = Math.max(0.001, s); p.m.position.set(p.x, y + 0.375 * s, p.z);
            if (p.t > 1.1) { p.on = false; p.m.visible = false; }
          });
        }
      };
    },
    // Aullido espectral: anillos de energía que avanzan hacia el objetivo, crecen y se desvanecen.
    howl: function (c) {
      var T = THREE, pool = [], geo = new T.RingGeometry(0.3, 0.37, 22), hp = new T.Vector3(), i;
      for (i = 0; i < 6; i++) { var m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: 0x9affff, transparent: true, opacity: 0.85, blending: T.AdditiveBlending, side: T.DoubleSide, depthWrite: false })); m.visible = false; c.scene.add(m); pool.push({ m: m, t: 9, d: [0, 0] }); }
      var cur = 0;
      return {
        fire: function () {
          var v = c.view, a = c.aim(), ang = v.yaw, p = pool[cur++ % pool.length]; if (a) ang = Math.atan2(a.x - v.pos.x, a.z - v.pos.z);
          v.ch.raw.head.localToWorld(hp.set(0, 1.55, 0.1)); p.m.position.copy(hp); p.m.rotation.set(0, ang, 0); p.m.scale.setScalar(1); p.d = [Math.sin(ang), Math.cos(ang)]; p.t = 0; p.m.visible = true;
          c.fx.sparks(hp.x, hp.y, hp.z + 0.2, 6, 3, 0xdfffff);
        },
        update: function (dt) {
          pool.forEach(function (p) { if (p.t > 1) return; p.t += dt; if (p.t > 0.95) { p.m.visible = false; p.t = 9; return; } p.m.position.x += p.d[0] * 6 * dt; p.m.position.z += p.d[1] * 6 * dt; p.m.scale.multiplyScalar(1 + 2.3 * dt); p.m.material.opacity = Math.max(0, 1 - p.t / 0.95) * 0.85; });
        }
      };
    },
    bones: function (c) {
      var T = THREE, pool = null, geo = [new T.BoxGeometry(0.04, 0.12, 0.04), new T.BoxGeometry(0.05, 0.2, 0.035), new T.BoxGeometry(0.03, 0.16, 0.05)], mat = new T.MeshStandardMaterial({ color: 0xd8d0b8, flatShading: true, roughness: 0.95 });
      return {
        fire: function () {
          var v = c.view, a = c.ahead(-0.8), y = v.pos.y;
          if (!pool) { pool = []; for (var i = 0; i < 18; i++) { var m = new T.Mesh(geo[i % 3], mat); m.castShadow = true; c.scene.add(m); pool.push({ m: m, v: new T.Vector3(), s: new T.Vector3(), reb: 3 }); } }
          pool.forEach(function (q) { q.m.visible = true; q.m.position.set(a[0] + R(-0.2, 0.2), y + R(0.2, 0.9), a[1] + R(-0.4, 0.4)); q.m.rotation.set(0, 0, 0); q.v.set(R(-1.6, 1.6), R(1, 3), R(-1.6, 1.2)); q.s.set(R(-8, 8), R(-8, 8), R(-8, 8)); q.reb = 0; });
        },
        update: function (dt) {
          if (!pool) return; var fy = c.view.pos.y + 0.03;
          pool.forEach(function (q) {
            if (q.reb >= 3) return; q.v.y -= 9 * dt; var p = q.m.position; p.x += q.v.x * dt; p.y += q.v.y * dt; p.z += q.v.z * dt; q.m.rotation.x += q.s.x * dt; q.m.rotation.y += q.s.y * dt; q.m.rotation.z += q.s.z * dt;
            if (p.y < fy) { p.y = fy; q.reb++; q.v.y *= -0.35; q.v.x *= 0.6; q.v.z *= 0.6; q.s.multiplyScalar(0.4); if (q.reb >= 3) { q.v.set(0, 0, 0); q.m.rotation.x = Math.PI / 2 * (Math.random() < 0.5 ? 1 : 0); } }
          });
        }
      };
    }
  };
})();
// FIN DE ARCHIVO
