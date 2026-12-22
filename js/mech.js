// Mecánicas propias de enemigos (rasgo `trait` en TT.Defs). Lógica pura, sin vista.
//  charge (Orco): +50 % de daño si corre 3+ casillas antes de golpear (en units.js/combat.js).
//  summon (Nigromante): alza un esqueleto en una casilla libre cercana (máx. 2 por combate, recarga 3).
//  rearm (Gólem de arena): al caer se levanta con parte de su vida, hasta 2 veces.
//  blink (Espectro): se desvanece y reaparece a la espalda de un héroe para golpearle por detrás (recarga 3).
window.TT = window.TT || {};
(function () {
  var M = TT.Map, U = TT.Units, C = TT.Combat, X = TT.Mech = {};
  X.TRAITS = {
    charge: 'Carga: +50 % de daño si corre 3 o más casillas antes de golpear.',
    summon: 'Alza esqueletos: invoca hasta 2 aliados.',
    rearm: 'Se rearma: tras caer se levanta con parte de su vida (hasta 2 veces).',
    wraithlord: 'Señor espectral: invoca un espectro al bajar del 55 % de vida y se desvanece para golpear por la espalda.',
    raider: 'Rey de los bandidos: llama a un bandido al bajar del 75 % y del 45 % de vida, y se levanta una vez al caer.',
    chrono: 'Cronomante: llama a soldados al bajar del 70 % y del 40 % de vida y, al caer, rebobina el tiempo y se levanta una vez con el 30 %.',
    titan: 'Coloso eterno: invoca un gólem al bajar del 60 % de vida y, al caer, se rearma una vez con el 30 %. Su Temblor golpea a todos los adyacentes.',
    boneking: 'Rey Huesudo: alza esqueletos al bajar del 60 % y del 35 % de vida, y al caer se reagrupa una vez con el 30 %.',
    warlord: 'Grito de guerra: al bajar del 65 % y del 35 % de vida llama a un orco de refuerzo.',
    blink: 'Se desvanece y reaparece a la espalda de un héroe.'
  };
  var SUMMON = { skelmage: 'skelsoldier', orcboss: 'orcsoldier', skelboss: 'skelsoldier', ghostboss: 'ghostsoldier', golemboss: 'golemsoldier', banditboss: 'soldier', malakor: 'soldier' }, SUMTHR = { raider: [0.75, 0.45], chrono: [0.7, 0.4], titan: [0.6], wraithlord: [0.55], warlord: [0.65, 0.35], boneking: [0.6, 0.35] }, REARMS = { raider: [0.25], chrono: [0.3], titan: [0.3], rearm: [0.5, 0.35], boneking: [0.3] };
  function free(x, y) { return M.inBounds(x, y) && !U.at(x, y) && M.get(x, y).type === 'ground'; }

  // Al recibir un golpe mortal, el Gólem se rearma (r.kill pasa a false y r.rearm = nº de veces).
  X.onHit = function (tgt, r) {
    var RA = REARMS[tgt.trait]; if (!RA || tgt.hp > 0 || (tgt.rearms || 0) >= RA.length) return;
    tgt.hp = Math.max(1, Math.round(tgt.maxHp * RA[tgt.rearms || 0])); tgt.rearms = (tgt.rearms || 0) + 1;
    tgt.shield = tgt.shieldMax; tgt.broken = false; r.kill = false; r.rearm = tgt.rearms;
  };

  // Plan especial del turno (o null para seguir con la IA normal).
  X.plan = function (u) {
    if (!u.trait || (u.cd.mech || 0) > 0) return null;
    var foes = U.list.filter(function (t) { return t.hp > 0 && t.side !== u.side; }), i, d;
    if ((u.trait === 'summon' && (u.summons || 0) < 2) || (SUMTHR[u.trait] && (u.summons || 0) < SUMTHR[u.trait].length && u.hp / u.maxHp <= SUMTHR[u.trait][u.summons || 0])) {
      var cand = []; for (i = 0; i < 4; i++) { d = TT.DIR[i]; [1, 2].forEach(function (k) { var x = u.x + d[0] * k, y = u.y + d[1] * k; if (free(x, y) && M.reach(u.x, u.y, 3).some(function (c) { return c.x === x && c.y === y; })) cand.push({ x: x, y: y, c: foes.reduce(function (m, f) { return Math.min(m, Math.abs(f.x - x) + Math.abs(f.y - y)); }, 99) }); }); }
      if (!cand.length) return null; cand.sort(function (a, b) { return b.c - a.c; });          // lo más lejos posible de los héroes
      return { path: null, skill: null, aim: null, spend: 0, face: u.face, tile: { x: u.x, y: u.y }, summon: { type: SUMMON[u.type] || 'skelsoldier', x: cand[0].x, y: cand[0].y } };
    }
    if (u.trait === 'blink' || u.trait === 'wraithlord') {
      if (foes.some(function (f) { return Math.abs(f.x - u.x) + Math.abs(f.y - u.y) <= 1; })) return null;   // ya a su lado: golpea sin más
      var best = null, sk = C.skill(u);
      foes.forEach(function (f) {
        for (var k = 0; k < 4; k++) {
          var dd = TT.DIR[k], x = f.x + dd[0], y = f.y + dd[1]; if (!free(x, y)) continue;
          var ox = u.x, oy = u.y; u.x = x; u.y = y; var o = C.orientation(u, f), fx = C.calc(u, f, sk, {}); u.x = ox; u.y = oy;
          var s = (o === 'back' ? 100 : o === 'flank' ? 40 : 0) + Math.min(fx.dmg, f.hp) + (fx.kill ? 60 : 0) + (1 - f.hp / f.maxHp) * 30;
          if (o !== 'front' && (!best || s > best.s)) best = { s: s, x: x, y: y, f: f };
        }
      });
      if (!best) return null;
      return { path: null, skill: sk, aim: { x: best.f.x, y: best.f.y }, spend: 0, face: TT.faceOf(best.f.x - best.x, best.f.y - best.y), tile: { x: best.x, y: best.y }, blink: { x: best.x, y: best.y } };
    }
    return null;
  };

  // Ejecuta la parte lógica del plan especial. summon -> unidad nueva; blink -> la unidad ya está en su casilla.
  X.apply = function (u, plan) {
    if (plan.summon) {
      var n = U.spawn(plan.summon.type, plan.summon.x, plan.summon.y, u); n.face = u.face; if (TT.Turns.add) TT.Turns.add(n);
      u.summons = (u.summons || 0) + 1; u.cd.mech = 3; return n;
    }
    if (plan.blink) { U.teleport(u, plan.blink.x, plan.blink.y, plan.face); u.cd.mech = 3; }
    return null;
  };
})();
// FIN DE ARCHIVO
