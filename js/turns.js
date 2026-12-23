// Orden de turnos por velocidad y máquina de fases. Lógica pura.
// Fases: 'act' (mover y/o actuar) -> 'face' (elegir orientación) -> siguiente unidad. 'over' = batalla terminada.
window.TT = window.TT || {};
(function () {
  var U = TT.Units;

  function alive() { return U.list.filter(function (u) { return u.hp > 0; }); }
  // VL descendente; en empate van primero los héroes; después, orden de creación.
  function vl(u) { return u.slow > 0 ? u.st.vl * 0.7 : u.st.vl; }   // Escarcha: VL x0,7
  function order() {
    return alive().map(function (u, i) { return { u: u, i: i }; }).sort(function (a, b) {
      if (vl(b.u) !== vl(a.u)) return vl(b.u) - vl(a.u);
      if (a.u.side !== b.u.side) return a.u.side === 'hero' ? -1 : 1;
      return a.i - b.i;
    }).map(function (o) { return o.u; });
  }

  var T = TT.Turns = { round: 1, order: [], idx: 0, cur: null, phase: 'act', acted: false, winner: null, skipped: [] };

  T.init = function () { T.round = 1; T.order = order(); T.idx = -1; T.winner = null; T.next(); };

  // Fin de batalla. Objetivo opcional en el encuentro: {type:'cross'|'hold', rounds, line}. Sin objetivo = matar a todos.
  // cross: todos los héroes vivos con y <= line antes de acabar la ronda `rounds`; si no, derrota. hold: ningún enemigo en y <= line hasta acabar la ronda `rounds`.
  T.checkOver = function () {
    var hs = alive().filter(function (u) { return u.side === 'hero'; }), es = alive().filter(function (u) { return u.side === 'enemy'; });
    var ob = TT.Encounters.cur && TT.Encounters.cur.objective, w = null;
    if (!hs.length) w = 'enemy'; else if (!es.length) w = 'hero';
    else if (ob) {
      var past = T.round > ob.rounds, far = function (u) { return u.y <= ob.line; };
      if (ob.type === 'cross') w = hs.every(far) ? 'hero' : past ? 'enemy' : null;
      else if (ob.type === 'hold') w = es.some(far) ? 'enemy' : past ? 'hero' : null;
    }
    if (!w) return false;
    T.phase = 'over'; T.winner = w;
    return true;
  };

  // Avanza al siguiente turno. Una unidad rota pierde ese turno y recupera todos sus escudos.
  T.next = function () {
    T.skipped = [];
    if (T.checkOver()) return;
    for (;;) {
      do {
        T.idx++;
        if (T.idx >= T.order.length) {
          T.round++; T.order = order(); T.idx = 0;
          alive().forEach(function (x) { if (x.slow > 0) x.slow--; });   // la ralentización dura una ronda
          if (T.checkOver()) return;                                      // objetivo por rondas (cruzar / aguantar)
        }
      } while (T.order[T.idx].hp <= 0);
      var u = T.order[T.idx];
      if (!u.broken) break;
      u.broken = false; u.shield = u.shieldMax; T.skipped.push(u);
    }
    T.cur = T.order[T.idx];
    T.cur.moved = false; T.cur.undo = null; T.cur.charged = false;
    T.cur.boost = Math.min(TT.Bal.boostMax, T.cur.boost + 1);   // +1 punto de Potenciar por turno
    Object.keys(T.cur.cd).forEach(function (k) { if (T.cur.cd[k] > 0) T.cur.cd[k]--; });   // recargas
    if (T.cur.taunt > 0) T.cur.taunt--;
    T.phase = 'act'; T.acted = false;
  };

  // Añade una unidad nacida en combate (invocación) al orden de turnos: actuará al final de esta ronda.
  T.add = function (u) { T.order.push(u); };
  T.wait = function () { if (T.phase === 'act') T.phase = 'face'; };
  T.attackDone = function () { T.acted = true; T.phase = T.checkOver() ? 'over' : 'face'; };
  T.endTurn = function () { if (T.phase === 'face') T.next(); };

  // Cola para mostrar: lo que queda de esta ronda (incluye al actual) y la ronda siguiente.
  T.upcoming = function () {
    var now = T.order.slice(T.idx).filter(function (u) { return u.hp > 0; });
    return { round: T.round, now: now, next: order() };
  };
})();
// FIN DE ARCHIVO
