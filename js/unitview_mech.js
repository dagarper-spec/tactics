// Vista de las mecánicas de enemigos (js/mech.js): invocación, desvanecerse/reaparecer y rearmarse. Amplía TT.UnitView3D.build sin tocar su código. Solo vista.
window.TT = window.TT || {};
(function () {
  var base = TT.UnitView3D.build;
  TT.UnitView3D.build = function (scene) {
    var view = base(scene), upd = view.update, bz = view.busy, timers = [], fades = [], clock = 0, until = 0;
    function V(u) { for (var i = 0; i < view.items.length; i++) if (view.items[i].u === u) return view.items[i]; return null; }
    function puff(v, n, col) { var fx = scene.userData.enemyFx; if (!fx) return; for (var i = 0; i < n; i++) fx.puff(v.pos.x + (Math.random() - 0.5) * 0.6, v.pos.y + 0.1 + Math.random() * 1.4, v.pos.z + (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.8, 0.5 + Math.random(), (Math.random() - 0.5) * 0.8, 0.8, 0.12, col); }
    // Espectro: se esfuma (cb al terminar) y reaparece en su nueva casilla (cb al terminar).
    view.vanish = function (u, cb) { var v = V(u); if (v && v.tom && v.tom.fadeTo) { puff(v, 16, 0x9fd8e8); v.tom.fadeTo(0, 0.4, function () { v.ring.visible = v.shadow.visible = false; cb(); }); } else cb(); };
    view.appear = function (u, cb) { var v = V(u); if (v && v.tom && v.tom.fadeTo) { v.ring.visible = v.shadow.visible = true; puff(v, 16, 0x9fd8e8); v.tom.fadeTo(1, 0.4, cb); } else cb(); };
    // Nigromante: el esqueleto nuevo brota del suelo con polvo y destellos.
    // El orco/esqueleto invocado surge de una nube de humo (aparece con fundido).
    view.summonFx = function (u) {
      var v = V(u); if (!v) return; var fx = scene.userData.enemyFx;
      if (TT.Audio) { TT.Audio.play('summon', 0.9); TT.Audio.play('bell', 0.4); }
      puff(v, 40, 0x7a7a6e); if (fx) { fx.dust(v.pos.x, v.pos.z, 22, 3, 0x6a6a5e, 0.7); fx.dust(v.pos.x, v.pos.z, 10, 1.5, 0xc8b898, 0.5); }
      if (v.tom && v.tom.fadeTo) { v.tom.fadeTo(0, 0.01, function () { v.tom.fadeTo(1, 1.6); }); }
      else { var ms = []; v.group.traverse(function (o) { if (!o.isMesh || !o.material) return; var one = function (m) { var c = m.clone(); ms.push({ m: c, tr: m.transparent, op: m.opacity }); return c; }; o.material = Array.isArray(o.material) ? o.material.map(one) : one(o.material); });
        ms.forEach(function (e) { e.m.transparent = true; e.m.opacity = 0; }); fades.push({ ms: ms, t: 0, dur: 1.8 }); }   // aparece poco a poco entre el humo (materiales propios, no compartidos)
      [0.35, 0.7, 1.05, 1.4].forEach(function (d) { timers.push({ t: d, fn: function () { puff(v, 14, 0x7a7a6e); } }); }); until = Math.max(until, clock + 1.6);
    };
    // Jefe: anima el grito de invocación; devuelve los segundos hasta el momento de invocar (0 si no tiene animación).
    view.cast = function (u) { var v = V(u); if (!v || !v.tom || !TT.EnemyAnim.can(u.type, 'shout')) return 0; v.tom.start('shout'); v.atk = v.adur = TT.EnemyAnim.dur(u.type, 'shout'); v.anim = null; return 0.8; };
    // Gólem: cae deshecho en arena y se levanta de nuevo (el golpe no lo mata).
    view.rearm = function (u) { var v = V(u); if (!v || !v.tom || !v.tom.rise) return; until = clock + TT.TomAnim.dieTime + 2.2; v.tom.die(); timers.push({ t: TT.TomAnim.dieTime + 0.4, fn: function () { v.tom.rise(); puff(v, 18, 0xe8c880); } }); };
    // Elixir de vida: el héroe caído se levanta (la pose de muerte se anula) entre un halo de luz.
    view.revive = function (u) { var v = V(u); if (!v) return; v.group.visible = true; v.dying = 0; v.hurt = 0; if (v.tom && v.tom.cancel) v.tom.cancel(); else if (v.model) { v.model.rotation.x = 0; v.model.position.y = 0; v.model.scale.setScalar(1); } puff(v, 22, 0xfff0b0); until = clock + 1.0; };
    view.busy = function () { return bz() || clock < until; };           // mientras se rearma, la batalla espera
    view.update = function (dt, yaw, time) {
      clock += dt;
      for (var fi = fades.length - 1; fi >= 0; fi--) { var fd = fades[fi]; fd.t += dt; var k = Math.min(1, fd.t / fd.dur); fd.ms.forEach(function (e) { e.m.opacity = e.op * k; if (k >= 1) e.m.transparent = e.tr; }); if (k >= 1) fades.splice(fi, 1); }
      for (var i = timers.length - 1; i >= 0; i--) { timers[i].t -= dt; if (timers[i].t <= 0) { var f = timers[i].fn; timers.splice(i, 1); f(); } }
      upd(dt, yaw, time);
    };
    return view;
  };
})();
// FIN DE ARCHIVO
