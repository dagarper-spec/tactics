// Panel de información y botones de acción (DOM). No contiene reglas.
window.TT = window.TT || {};
(function () {
  var M = TT.Map;
  var SIDE = { hero: 'Héroe', enemy: 'Enemigo' };
  var TILE = { ground: 'Terreno', deep: 'Agua profunda (no se pisa)', ford: 'Vado (coste 2)', bridge: 'Puente', tree: 'Árbol (bloquea)', rock: 'Roca (bloquea)' };
  var ORIENT = { back: 'Espalda ×1,3', flank: 'Flanco ×1,15', front: 'Frente' };

  function $(id) { return document.getElementById(id); }
  function pct(x) { return (x >= 0 ? '+' : '−') + Math.abs(Math.round(x * 100)) + ' %'; }

  var H = TT.HUD = {};

  H.text = function (html) { $('info').innerHTML = html; };

  // buttons: [{ label, sub, fn, off, main, sys }]. Acciones en cuadrícula de columnas iguales; "sys" (atrás, deshacer, esperar, terminar) en fila aparte y discretos.
  H.buttons = function (list) {
    var box = $('actions'), g = document.createElement('div'), y = document.createElement('div');
    box.innerHTML = ''; g.className = 'grid'; y.className = 'sys';
    list.forEach(function (b) {
      var el = document.createElement('button');
      el.innerHTML = b.label + (b.sub ? '<small>' + b.sub + '</small>' : ''); el.disabled = !!b.off;
      if (b.main) el.className = 'main';
      if (!b.sys) el.setAttribute('data-k', String(g.children.length + 1));   // número de atajo (solo se ve en PC)
      el.addEventListener('click', b.fn);
      (b.sys ? y : g).appendChild(el);
    });
    if (g.children.length) box.appendChild(g);
    if (y.children.length) box.appendChild(y);
  };


  // Objetivo de misión (cruzar / aguantar): barra fija con contador de rondas + aviso grande al empezar.
  function objEl(id, css) { var e = document.getElementById(id); if (!e) { e = document.createElement('div'); e.id = id; e.style.cssText = css; document.body.appendChild(e); } return e; }
  H.objBar = function () {
    var T = TT.Turns, ob = TT.Encounters.cur && TT.Encounters.cur.objective, e = objEl('objBar', 'position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 46px);z-index:20;background:rgba(40,24,12,.92);color:#ffd978;border:2px solid #c9a24a;border-radius:8px;padding:5px 12px;font:700 14px sans-serif;text-align:center;pointer-events:none;max-width:92vw');
    if (!ob || T.phase === 'over') { e.style.display = 'none'; return; }
    var left = Math.max(0, ob.rounds - T.round), hs = TT.Units.list.filter(function (u) { return u.side === 'hero' && u.hp > 0; }), n = hs.filter(function (u) { return u.y <= ob.line; }).length;
    e.style.display = 'block'; e.style.borderColor = left === 0 ? '#e0533a' : '#c9a24a';
    e.innerHTML = (ob.type === 'cross' ? 'Cruzar el río' : 'Aguantar el cruce') + ' · Ronda ' + Math.min(T.round, ob.rounds) + '/' + ob.rounds + (left === 0 ? ' · ¡ÚLTIMA RONDA!' : ' · quedan ' + left) + '<br><span style="font-weight:400;font-size:12px">' + (ob.type === 'cross' ? 'Héroes en la orilla norte: ' + n + '/' + hs.length : 'Que ningún enemigo llegue a la orilla norte') + '</span>';
  };
  H.objIntro = function () {
    var ob = TT.Encounters.cur && TT.Encounters.cur.objective; if (!ob) return;
    var e = objEl('objIntro', 'position:fixed;left:50%;top:30%;transform:translateX(-50%);z-index:30;background:rgba(30,18,8,.96);color:#f3e2b0;border:3px solid #c9a24a;border-radius:10px;padding:16px 20px;font:15px/1.4 sans-serif;text-align:center;width:min(86vw,360px)');
    e.innerHTML = '<div style="color:#ffd978;font-weight:700;font-size:18px;margin-bottom:6px">' + (ob.type === 'cross' ? 'Misión: cruzar el río' : 'Misión: aguantar') + '</div>' +
      (ob.type === 'cross' ? 'Llevad a <b>todos los héroes vivos</b> a la orilla norte antes de que acabe la <b>ronda ' + ob.rounds + '</b>. Si no, es derrota. (También ganáis si derrotáis a todos los enemigos.)' : 'Resistid hasta que acabe la <b>ronda ' + ob.rounds + '</b> sin que <b>ningún enemigo</b> cruce a vuestra orilla norte.') +
      '<br><button id="objOk" style="margin-top:10px;padding:8px 22px;font:700 15px sans-serif;border-radius:6px;border:2px solid #c9a24a;background:#6a4a2c;color:#ffd978">Entendido</button>';
    e.style.display = 'block'; var go = function () { e.style.display = 'none'; }; document.getElementById('objOk').onclick = go; setTimeout(go, 9000);
  };

  H.turnLine = function () {
    var T = TT.Turns, u = T.cur;
    var ob = TT.Encounters.cur && TT.Encounters.cur.objective, tag = ob ? ' <i class="obj">' + (ob.type === 'cross' ? 'Cruzar' : 'Aguantar') + ' ' + Math.min(T.round, ob.rounds) + '/' + ob.rounds + '</i> ' : '';
    return '<span class="rd">R' + T.round + '</span>' + tag + '<b class="' + u.side + '">' + u.name + '</b>';
  };

  var icoCache = {};
  function pic(k, make) { if (!icoCache[k]) { try { icoCache[k] = make(); } catch (e) { icoCache[k] = ''; } } return icoCache[k] ? '<img class="ic big" src="' + icoCache[k] + '" alt="">' : ''; }   // make() devuelve una data URL
  function ic(t) { return '<img class="ic" src="' + TT.Icons.url(t) + '" alt="">' + TT.TypeNames[t]; }
  // Estados activos y recargas, como etiquetas.
  function st(u) {
    var a = [];
    if (u.taunt > 0) a.push('Provoca ' + u.taunt);
    if (u.slow > 0) a.push('Lento');
    Object.keys(u.cd).forEach(function (k) { if (u.cd[k] > 0) a.push(TT.Skills[k].name + ' ⟳' + u.cd[k]); });
    return a.map(function (x) { return '<span class="tag">' + x + '</span>'; }).join('');
  }
  function n2(x) { return String(+x.toFixed(2)).replace('.', ','); }
  function dots(n, max) { var o = ''; for (var i = 0; i < max; i++) o += i < n ? '●' : '○'; return o; }

  // Tarjeta compacta: nombre, HP, estadísticas, Potenciar, estados y (enemigos) escudos y debilidades.
  H.card = function (u) {
    var s = u.st, c = M.get(u.x, u.y), pc = Math.max(0, Math.round(100 * u.hp / u.maxHp));
    var o = '<div class="row"><b class="' + u.side + '">' + u.name + '</b> <span class="dim">' + SIDE[u.side] + ' · ' +
      M.label(u.x, u.y) + ' · alt ' + Math.max(0, c.h) + '</span></div>' +
      '<div class="hp"><i><b class="' + (pc < 35 ? 'low' : '') + '" style="width:' + pc + '%"></b></i>' + u.hp + '/' + u.maxHp + '</div>' +
      '<div class="chips">' + ['at', 'mg', 'df', 'rs', 'vl', 'mv'].map(function (k) { return '<span>' + k.toUpperCase() + ' <b>' + s[k] + '</b></span>'; }).join('') + '</div>' +
      '<div class="row pot">' + pic('boost', function () { return TT.LP ? TT.Icons.boostUrl() : TT.Icons.boost(3).toDataURL(); }) + 'Potenciar <span class="gold">' + dots(u.boost, TT.Bal.boostMax) + '</span>' + st(u) + '</div>';
    if (u.shieldMax) {
      o += '<div class="row">' + (u.broken ? '<b class="broken">ROTO</b> <span class="dim">sin turno · ×1,5</span>' : pic('shield', function () { return TT.LP ? TT.Icons.shieldUrl(TT.PAL.state.shield) : TT.Icons.shield(TT.PAL.state.shield, 3).toDataURL(); }) + 'Escudos <b>' + u.shield + '/' + u.shieldMax + '</b>') +
        ' · Débil: ' + u.weak.map(function (t) { return u.known[t] ? ic(t) : '<b>?</b>'; }).join(' ') + '</div>';
    }
    if (u.trait && TT.Mech && TT.Mech.TRAITS[u.trait]) o += '<div class="row dim">✦ ' + TT.Mech.TRAITS[u.trait] + '</div>';
    return o;
  };

  // Resumen de combate: daño hecho y recibido por cada héroe y quién ha caído.
  H.stats = function () {
    var hs = TT.Units.list.filter(function (u) { return u.side === 'hero'; }); if (!hs.length) return '';
    return '<table class="sum"><tr><th></th><th>Daño hecho</th><th>Recibido</th><th></th></tr>' + hs.map(function (u) {
      return '<tr><td>' + u.name + '</td><td>' + (u.dealt || 0) + '</td><td>' + (u.taken || 0) + '</td><td>' + (u.hp > 0 ? Math.round(100 * u.hp / u.maxHp) + ' %' : '<b class="lose">Caído</b>') + '</td></tr>';
    }).join('') + '</table>';
  };

  // Pantalla de fin de batalla.
  H.end = function (winner, rounds, alive) {
    var el = $('end'), win = winner === 'hero';
    var extra = TT.Encounters.cur.fromRun ? TT.Run.summaryHtml(TT.Run.finish(win)) : '';
    el.innerHTML = '<h2 class="' + (win ? 'win' : 'lose') + '">' + (win ? '¡Victoria!' : 'Derrota') + '</h2>' +
      '<p>' + (TT.Encounters.cur.objective ? (win ? (TT.Encounters.cur.objective.type === 'cross' ? 'Habéis cruzado el río.' : 'Habéis resistido: nadie ha cruzado.') : (TT.Encounters.cur.objective.type === 'cross' ? 'No habéis cruzado a tiempo.' : 'Los enemigos han cruzado el río.')) : (win ? 'Los enemigos han caído.' : 'Los héroes han caído.')) + '</p>' + extra +
      H.stats() + '<p>Rondas: <b>' + rounds + '</b> · Héroes en pie: <b>' + alive + '/' + TT.Encounters.cur.heroes.length + '</b></p>' +
      '<button id="again">' + ((TT.Encounters.cur.fromStory || TT.Encounters.cur.fromRun) ? (win ? 'Continuar' : TT.Encounters.cur.fromRun ? 'Reintentar el nivel' : 'Volver al pueblo') : 'Jugar de nuevo') + '</button>' +
      (TT.Encounters.cur.test ? '<br><button id="toTitle">Volver al inicio</button>' : '');
    if ($('toTitle')) $('toTitle').addEventListener('click', function () { el.hidden = true; TT.Scenes.go('title'); });
    el.hidden = false;
    $('again').addEventListener('click', function () {
      if (TT.Encounters.cur.fromRun) return TT.Run.after(win);
      if (TT.Encounters.cur.fromStory) return TT.Story.after(TT.Encounters.cur.id, win);
      try { sessionStorage.setItem('tt_retry', '1'); } catch (e) {} location.reload();
    });
  };

  H.tile = function (c) { return '<b>' + M.label(c.x, c.y) + '</b> · ' + TILE[c.type] + ' · altura ' + Math.max(0, c.h); };

  var SHAPE = { burst: 'área 3×3', cross: 'cruz', line: 'línea', around: 'alrededor' };

  // Descripción corta de una habilidad (alcance, forma, recarga).
  H.skillHint = function (sk) {
    var a = [];
    if (sk.type) a.push(TT.TypeNames[sk.type]);
    if (sk.shape !== 'self' && sk.shape !== 'around') a.push('alc. ' + sk.range + (sk.melee ? '' : '+'));
    if (SHAPE[sk.shape]) a.push(SHAPE[sk.shape]);
    if (sk.cd) a.push('rec. ' + sk.cd);
    return '<b>' + sk.name + '</b> · ' + a.join(' · ');
  };

  function line(e, att) {
    var u = e.u, n = '<b>' + u.name + '</b>: ';
    if (e.kind === 'heal') return n + '+' + e.amt + ' (' + u.hp + '→' + Math.min(u.maxHp, u.hp + e.amt) + ')';
    if (e.kind === 'revive') return n + 'revive con ' + e.amt + ' PV';
    if (e.kind === 'bless') return n + '+1 Potenciar';
    var r = e.r, m = [];
    if (r.dl !== 0) m.push('Altura ' + pct(r.mH - 1));
    if (r.orient !== 'front') m.push(ORIENT[r.orient]);
    if (u.broken) m.push('Roto ×1,5');
    if (r.capped) m.push('tope ×3,5');
    var wk = u.known[r.type] && TT.Combat.hitsWeak(u, r.type)           // solo si ya se conoce la debilidad
      ? ' · ' + ic(r.type) + '<b>¡Débil!</b>' + (u.shield === 1 ? ' → <b>¡Rotura!</b>' : '') : '';
    return n + '<b>' + r.dmg + '</b> (' + u.hp + '→' + r.hpAfter + ')' + (r.kill ? ' <b>¡cae!</b>' : '') +
      (m.length ? ' · ' + m.join(' · ') : '') + wk;
  }

  // Previsualización exacta antes de confirmar: una línea por objetivo afectado.
  H.preview = function (att, sk, effects, spend, extra) {
    var out = [H.skillHint(sk)];
    if (!effects.length && !extra) out.push('Sin objetivos en la zona.');
    effects.forEach(function (e) { out.push(line(e, att)); });
    if (extra) out.push(extra);
    if (sk.kind !== 'taunt' && sk.kind !== 'bless')
      out.push('Potenciar ' + spend + '/' + att.boost + (spend ? ' (×' + n2(1 + TT.Bal.boostPer * spend) + ')' : ''));
    return out.join('<br>');
  };

})();
// FIN DE ARCHIVO
