// Qué ocurre en cada nodo del mapa: batallas generadas por piso, descanso, cofre, botín y vuelta al pueblo. Sin vista (usa Scenes para cambiar de pantalla).
window.TT = window.TT || {};
(function () {
  var R = TT.Run, HSLOT = [[4, 7], [2, 7], [3, 8], [5, 8]], ESLOT = [[3, 2], [5, 2], [4, 1], [2, 1], [5, 1], [4, 2]];
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function sc(m, k) { var o = {}; ['hp', 'at', 'mg'].forEach(function (s) { o[s] = +(m * (k && k[s] || 1)).toFixed(2); }); return o; }

  // Encuentro de un nodo: héroes = grupo de la run; enemigos según piso y tipo (batalla / élite / jefe).
  R.makeEnc = function (n) {
    var f = n.floor, m = 0.5 + 0.04 * f, list = [];
    if (n.type === 'boss') list = [['captain', sc(m, { hp: 2, at: 1.25 })], ['sorcerer', sc(m, { hp: 1.3 })], ['crossbow', sc(m, { hp: 1.3 })], ['crossbow', sc(m, { hp: 1.3 })]];
    else {
      var pool = f >= 3 ? ['soldier', 'crossbow', 'sorcerer'] : ['soldier', 'crossbow'], c = f <= 4 ? 2 : 3, i;
      for (i = 0; i < c; i++) list.push([rnd(pool), sc(m)]);
      if (n.type === 'elite') list.push(['captain', sc(m, { hp: 1.1 })]);
    }
    var cnt = {}, tot = {}; list.forEach(function (e) { tot[e[0]] = (tot[e[0]] || 0) + 1; });
    return {
      id: 'run' + n.id, name: n.type === 'boss' ? 'El jefe del paso' : n.type === 'elite' ? 'Emboscada de élite' : 'Combate en el camino', run: true,
      heroes: R.party().map(function (id, i) { return { id: id, x: HSLOT[i][0], y: HSLOT[i][1] }; }),
      enemies: list.map(function (e, i) { cnt[e[0]] = (cnt[e[0]] || 0) + 1; return { type: e[0], id: tot[e[0]] > 1 ? e[0] + cnt[e[0]] : undefined, x: ESLOT[i][0], y: ESLOT[i][1], mod: e[1] }; })
    };
  };
  R.hpFrac = function (id) { var r = R.cur(); return r && r.hp && r.hp[id] !== undefined ? r.hp[id] : 1; };
  R.toast = '';

  // Campamento (nodo Hoguera): subir de nivel y activar habilidades (la ventana de la casa) y comprar (tienda del mercader). Cada ventana vuelve a este menú al cerrarse.
  R.campMenu = function () {
    TT.Menu.show({ title: 'Hoguera', html: '<p>El grupo descansa y recupera toda la vida.</p><p class="dim">Aquí puedes subir de nivel, activar habilidades y comprar.</p>', buttons: [
      { label: 'Niveles y habilidades', main: true, fn: function () { TT.HouseUI.open(R.campMenu, { camp: true }); } },
      { label: 'Tienda', main: true, fn: function () { TT.ShopUI.open(R.campMenu, { cons: true }); } },
      { label: 'Seguir el camino' }] });
  };

  // Se llama al tocar un nodo. Devuelve null si cambia de escena (batalla) o un mensaje para mostrar en el mapa.
  R.onNode = function (n) {
    var run = R.cur(), g;
    if (n.type === 'battle' || n.type === 'elite' || n.type === 'boss') {
      run.pending = n.id; R.save(); TT.Encounters.list.run = R.makeEnc(n); TT.Scenes.go('battle', { enc: 'run', run: true }); return null;
    }
    if (n.type === 'rest') { R.party().forEach(function (id) { run.hp[id] = 1; }); R.save(); return 'Descansáis junto al fuego: el grupo se recupera por completo.'; }
    if (n.type === 'chest') {
      if (Math.random() < 0.25 && TT.Relics.offer(run).length) { var rid = TT.Relics.offer(run)[0]; TT.Relics.take(run, rid); R.save(); return 'El cofre guarda una reliquia: ' + TT.Relics.defs[rid].name + ' (' + TT.Relics.defs[rid].desc + ').'; }
      if (Math.random() < 0.6) { var ids = Object.keys(TT.Items), it = rnd(ids); R.addItem(it); return 'El cofre guarda: ' + TT.Items[it].name + ' (a la mochila).'; }
      g = 40 + 10 * n.floor; R.addGold(g); return 'El cofre guarda ' + g + ' monedas.';
    }
    if (n.type === 'shop') { TT.ShopUI.open(null, { cons: true }); return 'Mercader ambulante: compra y mejora lo que necesites.'; }
    R.party().forEach(function (id) { run.hp[id] = 1; }); R.save();             // Hoguera: cura todo y abre el menú de campamento
    R.campMenu();
    return 'Descansáis en la hoguera: el grupo recupera toda la vida.';
  };

  // Fin de una batalla de la run (la llama HUD.end): vida que pasa a la siguiente, XP, oro y subidas. Devuelve el resumen para mostrarlo.
  R.finish = function (win) {
    var run = R.cur(), node = run.map.nodes[run.pending], res = { win: win, gold: 0, xp: 0, ups: [], boss: node.type === 'boss' };
    TT.Units.list.forEach(function (u) { if (u.side === 'hero') { var f = u.hp > 0 ? u.hp / u.maxHp : 0; run.hp[u.id] = win ? Math.min(1, Math.max(0.4, f + 0.4 + TT.Relics.sum('heal'))) : f; } });   // al ganar se recuperan 40 % (los caídos vuelven al 40 %)
    if (win) {
      res.gold = node.type === 'boss' ? 250 : node.type === 'elite' ? 50 + 10 * node.floor : 20 + 8 * node.floor + Math.floor(Math.random() * 10);
      res.xp = node.type === 'elite' ? 60 : 20 + 4 * node.floor;
      res.gold = Math.round(res.gold * (1 + TT.Relics.sum('gold'))); res.xp = Math.round(res.xp * (1 + TT.Relics.sum('xp'))); R.addGold(res.gold);
      R.party().forEach(function (id) { if (TT.Party.addXp(id, res.xp)) res.ups.push(TT.Party.get(id).name + ' ya puede subir de nivel (en la Hoguera o en la Casa)'); });
      if (node.type === 'elite') TT.Relics.offer(run);   // la élite da a elegir 1 de 3 reliquias al continuar
      if (!res.boss) run.pending = null;
    }
    res.total = run.earned; R.save(); return res;
  };
  R.summaryHtml = function (r) {
    return (r.win ? '<p>Botín: <b>+' + r.gold + '</b> monedas · <b>+' + r.xp + '</b> XP para todo el grupo</p>' + (r.ups.length ? '<p class="win">' + r.ups.join('<br>') + '</p><p class="dim">Sube de nivel y activa habilidades en tu Casa.</p>' : '') : '') +
      '<p class="dim">Oro ganado en esta expedición: ' + r.total + '. Nada se pierde: nivel, equipo y monedas se conservan.</p>';
  };

  // Menú de elección de reliquia (tras una élite): 1 de 3.
  R.relicPick = function (next) {
    var run = R.cur(), D = TT.Relics.defs;
    TT.Menu.show({ title: 'Botín de élite', html: '<p>Entre los restos encontráis reliquias. Elige <b>una</b>:</p><p class="dim">Duran toda la run.</p>',
      buttons: TT.Relics.offer(run).map(function (id) { return { label: D[id].name + ' — ' + D[id].desc, fn: function () { TT.Relics.take(run, id); R.save(); next(); } }; }) });
  };

  // Botón del panel de fin de batalla en la run.
  R.after = function (win) {
    var run = R.cur(), node = run.map.nodes[run.pending];
    document.getElementById('end').hidden = true;
    if (!win) { R.lastEnd = R.end(false); R.toast = ''; R.wake = true; return TT.Scenes.go('area', { id: 'house' }); }
    if (node && node.type === 'boss') { R.end(true); R.finale = true; return TT.Scenes.go('area', { id: 'village', spawn: 'x' }); }
    var go = function () { R.toast = 'Seguís adelante. Elige tu próximo camino.'; TT.Scenes.go('map'); };
    if (run.relicOffer) return R.relicPick(go);
    go();
  };
})();
// FIN DE ARCHIVO
