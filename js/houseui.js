// Menú de la Casa: preparar a los cuatro héroes (nivel y EXP, equipo, dones y habilidades). Nivel, equipo y habilidades son permanentes.
// open(done, { field: true }) = versión de campo (mapa de la run): solo equipar; subir de nivel y habilidades se hacen en la casa. Solo DOM.
window.TT = window.TT || {};
(function () {
  var K = TT.EqKit, H = TT.HouseUI = {}, IDS = ['warrior', 'archer', 'mage', 'cleric'], KEYS = ['hp', 'at', 'mg', 'df', 'rs', 'vl', 'mv'], SEL = 'warrior', MSG = '';

  function bonus(q, k) { var b = 0; ['weapon', 'armor'].forEach(function (sl) { var s = q.equip[sl]; if (s) b += TT.Item(s).mod[k] || 0; }); return b; }
  function companion() { var r = TT.Run.cur(); return r && r.party[1]; }

  // Una tarjeta de habilidad: ataque básico, aprendida, aprender (1 punto) o bloqueada.
  function skill(q, id, i, field) {
    var learned = i === 0 || (q.skills || []).indexOf(id) >= 0, can = !learned && !field && (q.sp || 0) > 0;
    var st = i === 0 ? '<span class="hh-tag">Ataque básico</span>' : learned ? '<span class="hh-tag ok">Aprendida</span>' : can ? K.btn('sk', q.id + ':' + id, 'Aprender · 1 ★', true, 'go') : '<span class="hh-tag lock">' + (field ? 'En la casa' : 'Necesita 1 ★') + '</span>';
    return '<div class="hh-sk' + (learned ? ' on' : can ? ' can' : '') + '">' + K.skIcon(id) + '<span><b>' + TT.Skills[id].name + '</b><small>' + K.skDesc(id) + '</small></span>' + st + '</div>';
  }

  H.open = function (done, o) {
    o = o || {}; var ids = (o.camp || o.field) && TT.Run.active() ? TT.Run.party() : IDS;       // en la hoguera / el campo solo salen los héroes del grupo
    if (ids.indexOf(SEL) < 0) SEL = ids[0];
    var field = !!o.field, q = TT.Party.get(SEL), id = SEL, can = TT.Party.canLevel(id), max = q.level >= TT.MAXLV, need = TT.Party.need(q.level), st = TT.Party.stats(q), comp = companion();
    var tabs = '<div class="hh-tabs">' + ids.map(function (h) {
      var x = TT.Party.get(h), n = (x.sp || 0) + (x.pk || 0) + (TT.Party.canLevel(h) ? 1 : 0);
      return '<button class="hh-tab' + (h === id ? ' on' : '') + '" data-hr="' + h + '">' + K.pic(h, 44) + '<b>' + x.name + '</b><small>Nv ' + x.level + '</small>' + (n ? '<i class="hh-dot">' + n + '</i>' : '') + '</button>';
    }).join('') + '</div>';
    var pct = max ? 100 : Math.min(100, Math.round(100 * q.xp / need));
    var lv = field ? '<span class="dim">Sube de nivel en tu casa o en la hoguera</span>' : max ? '<span class="hh-tag ok">Nivel máximo</span>' : K.btn('lv', id, can ? '¡Subir de nivel!' : 'Faltan ' + (need - q.xp) + ' EXP', can, can ? 'go big' : '');
    var card = '<div class="hh-card">' + K.pic(id, 84, 'big') + '<div class="hh-info"><b class="hh-name">' + q.name + '</b><span class="dim">' + K.CLS[q.cls] + ' · Nivel ' + q.level + (comp === id ? ' · viaja contigo' : id === 'warrior' ? ' · protagonista' : '') + '</span>' +
      '<div class="hh-xp"><i style="width:' + pct + '%"></i><span>' + (max ? 'EXP al máximo' : q.xp + ' / ' + need + ' EXP') + '</span></div>' + lv + '</div></div>';
    var stats = '<div class="hh-stats">' + KEYS.map(function (k) { var b = bonus(q, k); return '<div><small>' + K.N[k] + '</small><b>' + st[k] + '</b>' + (b ? '<em class="' + (b > 0 ? 'up' : 'dn') + '">' + (b > 0 ? '+' : '') + b + '</em>' : '') + '</div>'; }).join('') + '</div>';
    var slots = '<div class="hh-slots">' + ['weapon', 'armor'].map(function (sl) {
      var s = q.equip[sl], it = s && TT.Item(s);
      return '<button class="hh-slot" data-sl="' + id + ':' + sl + '">' + (sl === 'armor' ? K.ic(5, 6) : K.ic(0, 8)) + '<span><small>' + K.SL[sl] + '</small><b>' + (it ? it.name : 'Sin equipar') + '</b><small>' + (it ? K.mods(it.mod) : 'Toca para elegir') + '</small></span></button>';
    }).join('') + '</div>';
    var pk = q.pk || 0, PD = TT.Perks.pool, sp = q.sp || 0;
    var pts = '<div class="hh-pts"><span class="' + (sp ? 'on' : '') + '">★ ' + sp + ' punto' + (sp === 1 ? '' : 's') + ' de habilidad</span><span class="' + (pk ? 'on' : '') + '">✦ ' + pk + ' don' + (pk === 1 ? '' : 'es') + '</span></div>';
    var gift = pk > 0 && !field ? '<div class="hh-sec">Elige un don de nivel</div>' + TT.Perks.offer(q).map(function (pid) { return '<button class="perk" data-pk="' + id + ':' + pid + '"><b>' + PD[pid].name + '</b><span class="dim">' + PD[pid].desc + '</span></button>'; }).join('') : '';
    var own = (q.perks || []).length ? '<p class="dim">Dones: ' + q.perks.map(function (pid) { return PD[pid].name; }).join(', ') + '</p>' : '';
    var sks = '<div class="hh-sec">Habilidades</div>' + TT.Kit[q.cls].map(function (s, i) { return skill(q, s, i, field); }).join('');
    var bag = TT.Run.bag(), r = TT.Run.cur(), rl = r && (r.relics || []).length ? '<p class="dim">Reliquias: ' + r.relics.map(function (x) { return TT.Relics.defs[x].name; }).join(', ') + '</p>' : '';
    var foot = '<p class="dim">Mochila: ' + (bag.length ? bag.map(K.nm).join(', ') : 'vacía') + '</p>' + rl + (TT.Save.flag('amulet') ? '<p class="dim">Amuleto del renacer: si el grupo cae, despertáis en el pueblo.</p>' : '');
    TT.Menu.show({ title: field ? 'Equipo' : o.camp ? 'Hoguera: niveles y habilidades' : 'Tu casa', cls: 'wide', html: (MSG ? '<div class="hh-msg">' + MSG + '</div>' : '') + tabs + card + stats + '<div class="hh-sec">Equipo</div>' + slots + (field ? '' : pts) + gift + own + sks + foot,
      buttons: [{ label: 'Cerrar', fn: function () { MSG = ''; if (done) done(); } }],
      after: function (el) {
        MSG = '';
        K.wire(el, { hr: function (v) { SEL = v; H.open(done, o); }, sl: function (v) { H.slot(v.split(':')[0], v.split(':')[1], done, o); },
          lv: function (v) { if (TT.Party.levelUp(v)) MSG = '¡' + TT.Party.get(v).name + ' sube a nivel ' + TT.Party.get(v).level + '! +1 punto de habilidad y 1 don.'; H.open(done, o); },
          pk: function (v) { TT.Perks.pick(v.split(':')[0], v.split(':')[1]); H.open(done, o); },
          sk: function (v) { if (TT.Party.unlock(v.split(':')[0], v.split(':')[1])) MSG = 'Habilidad aprendida: ' + TT.Skills[v.split(':')[1]].name + '.'; H.open(done, o); } });
        var b = el.querySelector('.hh-tab.on'); if (b && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'center' });
      } });
  };

  // Elegir arma o armadura de la mochila para un héroe: muestra cuánto cambia cada estadística.
  H.slot = function (hero, sl, done, o) {
    var q = TT.Party.get(hero), cur = q.equip[sl] && TT.Item(q.equip[sl]);
    function diff(it) { var d = Object.keys(it.mod).concat(cur ? Object.keys(cur.mod) : []).filter(function (k, i, a) { return a.indexOf(k) === i; }).map(function (k) { var v = (it.mod[k] || 0) - (cur ? cur.mod[k] || 0 : 0); return v ? '<em class="' + (v > 0 ? 'up' : 'dn') + '">' + K.N[k] + ' ' + (v > 0 ? '+' : '') + v + '</em>' : ''; }).join(' '); return d || '<span class="dim">sin cambios</span>'; }
    var rows = TT.Run.bag().filter(function (s) { return TT.Item(s).slot === sl; }).map(function (s) {
      var it = TT.Item(s); return '<div class="hh-row">' + K.slotIc(it) + '<span><b>' + it.name + '</b><small>' + K.mods(it.mod) + '</small><small>' + diff(it) + '</small></span>' + K.btn('eq', s, 'Equipar', true, 'go') + '</div>';
    }).join('') || '<p class="dim">No tienes nada para esta ranura en la mochila. Compra equipo en la herrería de Joseph.</p>';
    TT.Menu.show({ title: q.name + ' · ' + K.SL[sl], cls: 'wide', html: '<div class="hh-row now">' + (cur ? K.slotIc(cur) : K.ic(0, 8, 'dimic')) + '<span><small>Equipado ahora</small><b>' + (cur ? cur.name : 'Nada') + '</b><small>' + (cur ? K.mods(cur.mod) : '') + '</small></span>' + (cur ? K.btn('un', 1, 'Quitar') : '') + '</div><div class="hh-sec">En la mochila</div>' + rows,
      buttons: [{ label: 'Volver', fn: function () { H.open(done, o); return false; } }],
      after: function (el) { K.wire(el, { eq: function (s) { TT.Run.equip(hero, s); H.slot(hero, sl, done, o); }, un: function () { TT.Run.unequip(hero, sl); H.slot(hero, sl, done, o); } }); } });
  };
})();
// FIN DE ARCHIVO
