// Controlador de turno: entrada -> lógica -> vista.
// Modos: move, menu, aim, preview, retreat, face, busy, over.
window.TT = window.TT || {};
(function () {
  var S = TT.Audio, P = TT.PAL, M = TT.Map, U = TT.Units, C = TT.Combat, A = TT.Actions, T = TT.Turns, HUD = TT.HUD;

  TT.Selection = {
    init: function (terrain, view, fx, camera, badges, hl) {
      var endMusic = false;                                    // la música de fin se pone una vez POR batalla (antes el flag vivía en TT.Audio y solo sonaba en la primera)
      var rescue = null, mode = 'move', insp = null, reach = [], sk = null, aim = null, spend = 0, timers = [];
      // Red de seguridad: si un paso del turno enemigo lanza un error, se muestra y el turno se cierra en vez de bloquear la batalla.
      function guard(f) {
        try { f(); } catch (e) {
          if (window.console) console.error(e);
          try { HUD.text('<span class="dim">Error en el turno: ' + String(e && e.message || e).slice(0, 90) + '</span>'); } catch (e2) {}
          if (mode === 'busy' && rescue) { var r = rescue; rescue = null; timers.push({ t: 1.2, fn: function () { guard(r); } }); }
        }
      }
      function later(sec, fn) { timers.push({ t: sec, fn: fn }); }
      var ray = new THREE.Raycaster(), ndc = new THREE.Vector2();

      function potenciable(s) { return !s.item && (s.kind === 'dmg' || s.kind === 'heal' || s.kind === 'mix'); }
      function back() {                                  // a dónde vuelve "Cancelar"
        var basic = sk === A.kit(T.cur)[0];
        S.play('ui_cancel');
        mode = (sk.shape !== 'self' && sk.shape !== 'around' && mode === 'preview') ? 'aim' : (sk.item ? 'items' : basic ? 'move' : 'menu');
        refresh();
      }
      function choose(s) {
        S.play('ui_select'); sk = s; spend = 0; aim = null;
        mode = A.needsAim(s) ? 'aim' : 'preview';
        refresh();
      }

      function startTurn() {
        insp = T.cur; mode = 'move'; sk = null; aim = null; spend = 0;
        T.skipped.forEach(function (u) { S.play('recover'); fx.number(view.posOf(u), 'Recupera', P.state.shield, false); });
        var p = view.posOf(T.cur); camera.focus(p.x, p.y, p.z);
        TT.QueueUI.refresh();
        if (T.cur.side === 'enemy') guard(runAI); else { S.play('ui_turn'); refresh(); }
      }

      function refresh() {
        hl.clear(); badges.refresh(); HUD.objBar();
        var cur = T.cur, btn = [], kit = A.kit(cur), head = HUD.turnLine();
        if (mode === 'over') {
          hl.cursorShow(false); view.select(null);
          HUD.text('Fin de la batalla.'); HUD.buttons([]);
          if (!endMusic) { endMusic = true; S.list = false; S.playMusic(T.winner === 'hero' ? 'music_victory' : 'music_defeat', false); }
          TT.Save.battleDone(TT.Encounters.cur.id, T.winner, T.round); HUD.end(T.winner, T.round, U.list.filter(function (u) { return u.side === 'hero' && u.hp > 0; }).length);
          return;
        }
        view.select(cur); hl.cursorShow(true);
        if (mode === 'move') {
          reach = cur.moved ? [] : U.reach(cur);
          reach.forEach(function (r) { if (r.c > 0) hl.add(r.x, r.y, 'move'); });
          HUD.text(head + '<br>' + HUD.card(insp || cur) + (cur.moved ? '' : '<br><span class="dim">Toca una casilla azul para moverte.</span>'));
          btn.push({ label: 'Atacar', sub: TT.TypeNames[kit[0].type] || '', fn: function () { choose(kit[0]); } });
          if (kit.length > 1) btn.push({ label: 'Habilidades', sub: (kit.length - 1) + ' disponibles', fn: function () { mode = 'menu'; refresh(); } });
          if (TT.Run.active() && TT.Run.consTotal() > 0) btn.push({ label: 'Objetos', sub: TT.Run.consTotal() + ' en la mochila', fn: function () { mode = 'items'; refresh(); } });
          btn.push({ label: 'Esperar', sys: 1, fn: function () { T.wait(); mode = 'face'; refresh(); } });
          if (cur.moved) btn.push({ label: 'Deshacer', sys: 1, fn: function () { S.play('ui_cancel'); U.undoMove(cur); view.snap(cur); refresh(); } });
        } else if (mode === 'menu') {
          HUD.text(head + '<br><span class="dim">Elige habilidad (⟳ = recarga).</span>');
          btn = kit.slice(1).map(function (s) {
            var cd = A.cd(cur, s);
            return { label: s.name, sub: (TT.TypeNames[s.type] || (s.kind === 'heal' ? 'Curación' : 'Apoyo')) + (cd ? ' · ⟳' + cd : ''), off: !A.available(cur, s), fn: function () { choose(s); } };
          });
          btn.push({ label: 'Atrás', sys: 1, fn: function () { mode = 'move'; refresh(); } });
        } else if (mode === 'items') {
          HUD.text(head + '<br><span class="dim">Elige un objeto (gasta el turno).</span>');
          btn = Object.keys(TT.Cons).map(function (id) { var s = TT.Skills[id];
            return { label: s.name + ' ×' + TT.Run.cons(id), sub: TT.Cons[id].desc, off: !A.available(cur, s), fn: function () { choose(s); } }; });
          btn.push({ label: 'Atrás', sys: 1, fn: function () { mode = 'move'; refresh(); } });
        } else if (mode === 'aim') {
          var aims = A.aims(cur, sk), single = sk.shape === 'single';
          aims.forEach(function (a) { hl.add(a.x, a.y, single ? (A.isAlly(sk) ? 'heal' : 'target') : 'faint'); });
          HUD.text(head + '<br>' + HUD.skillHint(sk) + '<br>' +
            (!aims.length ? 'Nada a tiro desde aquí.' : single ? 'Toca un objetivo.' : 'Toca dónde apuntar.'));
          btn = [{ label: 'Cancelar', sys: 1, fn: back }];
        } else if (mode === 'preview') {
          var fxs = A.preview(cur, sk, aim, spend), extra = '';
          if (aim) A.area(cur, sk, aim).forEach(function (t) { hl.add(t.x, t.y, A.isAlly(sk) ? 'heal' : 'area'); });
          else if (sk.shape === 'around') A.area(cur, sk, null).forEach(function (t) { hl.add(t.x, t.y, 'area'); });
          if (sk.kind === 'taunt') extra = 'Provoca a ' + A.tauntTargets(cur, sk).length + ' enemigo(s) · radio ' + sk.radius + ' · ' + sk.turns + ' turnos';
          spend = Math.min(spend, cur.boost);
          HUD.text(HUD.preview(cur, sk, fxs, spend, extra));
          btn = [{ label: 'Confirmar', main: 1, off: !fxs.length && sk.kind !== 'taunt', fn: confirm }];
          if (potenciable(sk)) {
            btn.push({ label: 'Potenciar +', off: spend >= cur.boost, fn: function () { spend++; refresh(); } });
            btn.push({ label: 'Potenciar −', off: spend <= 0, fn: function () { spend--; refresh(); } });
          }
          btn.push({ label: 'Cancelar', sys: 1, fn: back });
        } else if (mode === 'retreat') {
          reach = U.reach(cur, sk.retreat);
          reach.forEach(function (r) { if (r.c > 0) hl.add(r.x, r.y, 'move'); });
          HUD.text(head + '<br><b>Retirada</b>: hasta ' + sk.retreat + ' casillas. Toca una azul.');
          btn = [{ label: 'Quedarse', sys: 1, fn: function () { mode = 'face'; refresh(); } }];
        } else if (mode === 'face') {
          TT.DIR.forEach(function (d) { hl.add(cur.x + d[0], cur.y + d[1], 'face'); });
          HUD.text(head + '<br><span class="dim">Toca una casilla vecina para girar (mira al ' + TT.DIR_NAMES[cur.face] + ').</span>');
          btn = [{ label: 'Terminar turno', sys: 1, fn: function () { if (view.busy()) return; S.play('ui_confirm'); T.endTurn(); changed(); } }];
        }
        HUD.buttons(btn);
      }

      function changed() { if (T.phase === 'over') { mode = 'over'; TT.QueueUI.refresh(); refresh(); } else startTurn(); }

      var play = TT.PlayFX.make(view, fx, camera);

      function confirm() {
        S.play('ui_confirm');
        var cur = T.cur, res = A.resolve(cur, sk, aim, spend);
        if (aim && (aim.x !== cur.x || aim.y !== cur.y)) { cur.face = TT.faceOf(aim.x - cur.x, aim.y - cur.y); view.face(cur); }
        var dl = TT.Anim.delay(sk.id, cur);
        view.attack(cur, sk.id, aim); S.skillSfx && S.skillSfx(sk.id, dl); later(dl, function () { play(res); });
        spend = 0; T.attackDone(); TT.QueueUI.refresh();
        mode = T.phase === 'over' ? 'busy' : (sk.retreat ? 'retreat' : 'face');
        refresh();
        if (T.phase === 'over') later(dl + 1.2, function () { mode = 'over'; refresh(); });
      }

      function pick(cx, cy) {
        ndc.set((cx / window.innerWidth) * 2 - 1, -(cy / window.innerHeight) * 2 + 1);
        ray.setFromCamera(ndc, camera.camera);
        var hits = ray.intersectObjects(view.picks.concat(terrain.pickables), false);
        for (var i = 0; i < hits.length; i++) {
          var h = hits[i], o = h.object;
          if (o.userData.unit) { if (o.userData.unit.hp > 0) return { unit: o.userData.unit }; continue; }
          var cell = o.userData.cell || M.get(Math.round(h.point.x), Math.round(h.point.z));
          if (cell) { var u = U.at(cell.x, cell.y); return u ? { unit: u } : { cell: cell }; }
        }
        return null;
      }

      function moveTo(path, next) {
        var cur = T.cur;
        U.move(cur, path); mode = 'busy'; hl.clear(); hl.cursorShow(false);
        view.moveAlong(cur, path, function () { mode = next; insp = cur; refresh(); });
      }

      function onTap(cx, cy) {
        if (mode === 'busy' || mode === 'over' || view.busy()) return;
        var p = pick(cx, cy), cur = T.cur;
        if (!p) return;
        var t = p.unit || p.cell;
        if (mode === 'move') {
          if (p.unit) { S.play('ui_select'); insp = p.unit; refresh(); return; }
          var path = cur.moved ? null : U.path(reach, t.x, t.y);
          if (path) moveTo(path, 'move');
          else { insp = cur; refresh(); HUD.text(HUD.tile(p.cell)); }
        } else if (mode === 'aim' || mode === 'preview') {
          if (A.needsAim(sk) && A.isAim(cur, sk, t.x, t.y)) { aim = { x: t.x, y: t.y }; mode = 'preview'; refresh(); }
        } else if (mode === 'retreat') {
          var rp = U.path(reach, t.x, t.y);
          if (rp) moveTo(rp, 'face');
        } else if (mode === 'face') {
          var dx = t.x - cur.x, dy = t.y - cur.y;
          if (Math.abs(dx) + Math.abs(dy) === 1) { cur.face = TT.faceOf(dx, dy); view.face(cur); refresh(); }
        }
      }

      // Turno enemigo automático, con pausas para que se pueda seguir lo que ocurre.
      function runAI() {
        var cur = T.cur, plan;
        mode = 'busy'; rescue = function () { if (T.phase === 'act') T.wait(); hl.clear(); T.endTurn(); changed(); };   // red de seguridad si la IA falla antes de empezar: se salta el turno
        try { plan = TT.AI.plan(cur); } catch (e) {
          if (window.console) console.error(e);
          HUD.text('<span class="dim">Error de IA (' + cur.name + ' · ' + cur.type + '): ' + String(e && e.message || e).slice(0, 80) + '</span>');
          plan = { path: null, skill: null, aim: null, spend: 0, face: cur.face, tile: { x: cur.x, y: cur.y } };
        }
        rescue = function () { finish(); }; hl.clear(); badges.refresh(); view.select(cur); hl.cursorShow(true);
        HUD.buttons([]); HUD.text(HUD.turnLine() + '<br>' + HUD.card(cur));
        function finish() {
          rescue = null; cur.face = plan.face; view.face(cur);
          if (T.phase === 'act') T.wait();
          hl.clear(); T.endTurn(); changed();
        }
        function act() {
          if (plan.summon) { HUD.text(HUD.turnLine() + '<br>' + TT.AI.describe(cur, plan)); var cw = view.cast ? view.cast(cur) : 0; later(0.5 + cw, function () { var nu = TT.Mech.apply(cur, plan); if (nu && view.add) { view.add(nu); view.summonFx && view.summonFx(nu); } TT.QueueUI.refresh(); later(1.2, finish); }); return; }
          if (!plan.skill) { finish(); return; }
          var s = plan.skill, a = plan.aim;
          if (a) A.area(cur, s, a).forEach(function (t) { hl.add(t.x, t.y, 'area'); });
          else if (s.shape === 'around') A.area(cur, s, null).forEach(function (t) { hl.add(t.x, t.y, 'area'); });
          HUD.text(HUD.turnLine() + '<br>' + TT.AI.describe(cur, plan));
          later(1.1, function () {
            var res = A.resolve(cur, s, a, plan.spend);
            if (a && (a.x !== cur.x || a.y !== cur.y)) { cur.face = TT.faceOf(a.x - cur.x, a.y - cur.y); view.face(cur); }
            var dl = TT.Anim.delay(s.id, cur);
            view.attack(cur, s.id, a); S.skillSfx && S.skillSfx(s.id, dl); later(dl, function () { play(res); }); hl.clear(); T.attackDone(); badges.refresh(); TT.QueueUI.refresh();
            if (T.phase === 'over') later(1.1 + dl, function () { mode = 'over'; refresh(); });
            else later(1.3 + dl, finish);
          });
        }
        later(0.45, function () {
          if (plan.blink) { HUD.text(HUD.turnLine() + '<br>' + TT.AI.describe(cur, plan)); var go2 = function () { TT.Mech.apply(cur, plan); view.snap(cur); view.face(cur); if (view.appear) view.appear(cur, function () { later(0.2, act); }); else later(0.2, act); }; if (view.vanish) view.vanish(cur, go2); else go2(); return; }
          if (plan.path) { U.move(cur, plan.path); view.moveAlong(cur, plan.path, function () { later(0.25, act); }); }
          else act();
        });
      }

      T.init(); HUD.objIntro(); startTurn();

      return {
        onTap: onTap,
        update: function (time, dt) {
          for (var i = timers.length - 1; i >= 0; i--) {          // temporizadores por delta time
            timers[i].t -= dt;
            if (timers[i].t <= 0) { var f = timers[i].fn; timers.splice(i, 1); guard(f); }
          }
          if (mode === 'over') return;
          hl.cursorAt(view.posOf(T.cur), M.get(T.cur.x, T.cur.y).type === 'ford', time);
        }
      };
    }
  };
})();
// FIN DE ARCHIVO
