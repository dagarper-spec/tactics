// Qué ocurre en cada nodo del mapa: batallas generadas por piso, descanso, cofre, botín y vuelta al pueblo. Sin vista (usa Scenes para cambiar de pantalla).
window.TT = window.TT || {};
(function () {
  var R = TT.Run, HSLOT = [[4, 7], [2, 7], [3, 8], [5, 8]], HNORTH = [[4, 2], [3, 2], [5, 2], [2, 2]], ESOUTH = [[3, 7], [5, 7], [4, 8], [2, 8], [5, 8], [4, 7]], ESLOT = [[3, 2], [5, 2], [4, 1], [2, 1], [5, 1], [4, 2]];
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function sc(m, k) { var o = {}; ['hp', 'at', 'mg'].forEach(function (s) { o[s] = +(m * (k && k[s] || 1)).toFixed(2); }); return o; }

  // Encuentro de un nodo: héroes = grupo de la run; enemigos según piso y tipo (batalla / élite / jefe).
  // Escenario de cada batalla (camino 2: siempre «La loma de los orcos»): tras cruzar el río del mapa (pisos 6-7 del bosque) = «El paso del río»; el resto alterna El Altozano y El claro del bosque.
  R.mapFor = function (n) {
    var lv = R.cur() && R.cur().level, nearRiver = (!lv || lv === 'forest') && n.floor >= 5 && n.floor <= 7;
    function pk(list) { var h = ((R.cur().map && R.cur().map.seed || 7) >>> 0) + n.floor * 131, s = String(n.id), k; for (k = 0; k < s.length; k++) h = (Math.imul(h ^ s.charCodeAt(k), 2654435761) + 0x9e3779b9) >>> 0; return list[(h >>> 7) % list.length]; }   // aleatorio pero estable por nodo
    if (lv === 'road2') return pk(TT.Map.sets.road2);                      // el bosque: 4 escenarios (la loma de los orcos y 3 más)
    if (lv === 'tower') {                                                    // la torre de arena: 4 escenarios de desierto, aleatorios pero estables por nodo
      var ht = ((R.cur().map && R.cur().map.seed || 7) >>> 0) + n.floor * 131, st = String(n.id), kt;
      for (kt = 0; kt < st.length; kt++) ht = (Math.imul(ht ^ st.charCodeAt(kt), 2654435761) + 0x9e3779b9) >>> 0;
      return TT.Map.desert[(ht >>> 7) % TT.Map.desert.length];
    }
    if (lv === 'cavern') return 'cavern';                                   // la caverna de los espectros: un solo escenario
    if (lv === 'grave') {                                                    // el cementerio: 3 escenarios oscuros, aleatorios pero estables por nodo
      var hg = ((R.cur().map && R.cur().map.seed || 7) >>> 0) + n.floor * 131, sg = String(n.id), kg;
      for (kg = 0; kg < sg.length; kg++) hg = (Math.imul(hg ^ sg.charCodeAt(kg), 2654435761) + 0x9e3779b9) >>> 0;
      return pk(TT.Map.sets.grave);
    }
    if (nearRiver) return 'river';
    var h = (R.cur().map && R.cur().map.seed || 7) >>> 0, str = String(n.id), k;                    // aleatorio pero estable (si se recarga, la misma batalla repite escenario)
    for (k = 0; k < str.length; k++) h = (Math.imul(h ^ str.charCodeAt(k), 2654435761) + 0x9e3779b9) >>> 0;
    return ['hills', 'forest'][(h >>> 7) % 2];
  };
  R.xpFor = function (n) { var B = TT.Bal; return n.type === 'elite' ? B.xpElite : B.xpBase + B.xpFloor * n.floor; };
  // Cuántos enemigos: depende del tamaño del grupo (con 2 héroes no se juega contra 4). Pisos 1-4: 2 (3 con 4 héroes); pisos 5+: uno por héroe. La élite cambia un enemigo normal por un capitán.
  R.enemyCount = function (f, np) { return f <= 4 ? Math.max(2, np - 1) : Math.max(2, np); };
  // Nivel medio de los héroes del grupo (para que los enemigos escalen con él).
  function avgLv() { var p = R.party(), s = 0; p.forEach(function (id) { var r = TT.Party && TT.Party.get(id); s += r && r.level || 1; }); return p.length ? s / p.length : 1; }
  R.avgLv = avgLv;
  R.makeEnc = function (n) {
    var run0 = function () { return R.cur() || { flags: {} }; };
    var f = n.floor, B = TT.Bal, m = B.enemyBase + B.enemyFloor * f, np = R.party().length, list = [], lvl = R.cur() && R.cur().level, orcs = lvl === 'road2', skel = lvl === 'grave', ghost = lvl === 'cavern', tower = lvl === 'tower';   // «El camino 2»: orcos (más duros, stats algo reducidos)
    m += (B.lvOff[lvl || 'forest'] || 0) + (B.diffOff[R.diff()] || 0) + B.perHero * Math.max(0, np - 2) + B.perLv * Math.max(0, avgLv() - B.lvRef);   // más héroes = enemigos algo más fuertes; if (orcs) m *= B.orcMul; if (skel) m *= B.skelMul;
    if (n.type === 'boss') {                                                                              // el jefe crece con el grupo: capitán + hechicero (+ ballesteros)
      list = [['captain', sc(m, { hp: B.bossHp, at: B.bossAt })], ['sorcerer', sc(m, { hp: 1.15 })], ['crossbow', sc(m, { hp: 1.15 })], ['crossbow', sc(m, { hp: 1.15 })]].slice(0, np >= 4 ? 4 : 3);
      var up = 1 + 0.12 * Math.max(0, np - 2); list.forEach(function (e) { e[1].hp = +(e[1].hp * up).toFixed(2); });   // más héroes = jefe algo más duro
    } else {
      var pool = f >= 3 ? ['soldier', 'crossbow', 'sorcerer'] : ['soldier', 'crossbow'], c = R.enemyCount(f, np), i;
      if (n.type === 'elite') c = Math.max(1, c - 1);
      for (i = 0; i < c; i++) list.push([rnd(pool), sc(m)]);
      if (n.type === 'elite') list.push(['captain', sc(m, { hp: 1.1 })]);
    }
    if (skel) { var SM = { soldier: 'skelsoldier', crossbow: 'skelarcher', sorcerer: 'skelmage', captain: 'skelcaptain' }; list.forEach(function (e) { e[0] = SM[e[0]]; }); if (n.type === 'boss') list[0][0] = 'skelboss'; }
    if (tower) { var GL = { soldier: 'golemsoldier', crossbow: 'golemarcher', sorcerer: 'golemmage', captain: 'golemcaptain' }; list.forEach(function (e) { e[0] = GL[e[0]]; }); if (n.type === 'boss') list[0][0] = 'golemboss'; if (n.type === 'boss' && run0().flags.malakor === 'fighting') list.forEach(function (e, i) { e[0] = ['malakor', 'captain', 'sorcerer', 'crossbow'][i]; }); }   // Malakor con su propio ejército
    if (ghost) { var GM = { soldier: 'ghostsoldier', crossbow: 'ghostarcher', sorcerer: 'ghostmage', captain: 'ghostcaptain' }; list.forEach(function (e) { e[0] = GM[e[0]]; }); if (n.type === 'boss') list[0][0] = 'ghostboss'; }
    if (orcs) { var OM = { soldier: 'orcsoldier', crossbow: 'orcarcher', sorcerer: 'orcshaman', captain: 'orccaptain' }; list.forEach(function (e) { e[0] = OM[e[0]]; }); if (n.type === 'boss') list[0][0] = 'orcboss'; }
    if (!orcs && !skel && !ghost && !tower && n.type === 'boss') list[0][0] = 'banditboss';   // nivel 1: jefe bandido
    var cnt = {}, tot = {}; list.forEach(function (e) { tot[e[0]] = (tot[e[0]] || 0) + 1; });
    var mp = R.mapFor(n), sp = R.spawn && R.spawn(mp, list.length, n.id + ':' + (R.cur().map && R.cur().map.seed) + ':' + (R.cur().deaths || 0) + ':' + Math.floor(Math.random() * 1e6));
    var rv = mp === 'river' && (!lvl || lvl === 'forest') && n.type !== 'boss', ob = rv && n.floor === 5 ? { type: 'cross', rounds: 5, line: 3 } : rv && n.floor === 6 ? { type: 'hold', rounds: 5, line: 3 } : null;   // misión del río: A (piso 5) cruzar; B (piso 6) aguantar con los héroes ya en la orilla norte
    var hsl = ob && ob.type === 'hold' ? HNORTH : HSLOT, esl = ob && ob.type === 'hold' ? ESOUTH : (sp || ESLOT);
    return {
      objective: ob,
      id: 'run' + n.id, map: mp, name: n.type === 'boss' ? (orcs ? 'El señor de la horda' : skel ? 'El rey de los huesos' : ghost ? 'El señor de los espectros' : tower ? (run0().flags.malakor === 'fighting' ? 'Malakor, el Cronomante' : 'El coloso de la torre') : run0().flags.malakor === 'fighting' ? 'Malakor, el Cronomante' : 'El rey de los bandidos') : n.type === 'elite' ? 'Emboscada de élite' : 'Combate en el camino', run: true,
      heroes: R.party().map(function (id, i) { return { id: id, x: hsl[i][0], y: hsl[i][1] }; }),
      enemies: list.map(function (e, i) { cnt[e[0]] = (cnt[e[0]] || 0) + 1; return { type: e[0], id: tot[e[0]] > 1 ? e[0] + cnt[e[0]] : undefined, x: esl[i][0], y: esl[i][1], mod: e[1] }; })
    };
  };
  R.hpFrac = function (id) { var r = R.cur(); return r && r.hp && r.hp[id] !== undefined ? r.hp[id] : 1; };
  R.toast = '';

  // Se llama al tocar un nodo. Devuelve null si cambia de escena (batalla) o un mensaje para mostrar en el mapa.
  R.onNode = function (n) {
    var run = R.cur(), g;
    if (n.type === 'battle' || n.type === 'elite' || n.type === 'boss') {
      var fight = function () { run.pending = n.id; R.save(); TT.Encounters.list.run = R.makeEnc(n); TT.Scenes.go('battle', { enc: 'run', run: true }); };
      if (n.type === 'boss' && TT.Story && TT.Story.bossIntro && TT.Story.bossIntro(run.level, fight)) return null;   // escena previa al jefe
      fight(); return null;
    }
    if (n.type === 'rest') { R.party().forEach(function (id) { run.hp[id] = 1; }); R.save(); return 'Descansáis junto al fuego: el grupo se recupera por completo.'; }
    if (n.type === 'chest') {
      if (Math.random() < 0.25 && TT.Relics.offer(run).length) { var rid = TT.Relics.offer(run)[0]; TT.Relics.take(run, rid); R.save(); return 'El cofre guarda una reliquia: ' + TT.Relics.defs[rid].name + ' (' + TT.Relics.defs[rid].desc + ').'; }
      if (Math.random() < 0.6) { var ids = Object.keys(TT.Items), it = rnd(ids); R.addItem(it); return 'El cofre guarda: ' + TT.Items[it].name + ' (a la mochila).'; }
      g = 40 + 10 * n.floor; R.addGold(g); return 'El cofre guarda ' + g + ' monedas.';
    }
    if (n.type === 'shop') { TT.ShopUI.open(null, { cart: true, cons: true }); return 'Carro del herrero: armas, armaduras, mejoras y consumibles.'; }                   // = herrería del pueblo
    if (n.type === 'inn') { TT.TavernUI.open(null, { inn: true }); return 'Cabaña: elige compañero y compra consumibles.'; }       // = taberna del pueblo
    R.party().forEach(function (id) { run.hp[id] = 1; }); R.save();             // Hoguera = la casa (niveles, habilidades, dones y equipo) + cura total
    var openCamp = function () { TT.HouseUI.open(null, { camp: true }); };
    run.flags = run.flags || {}; var cf = 'c' + n.id, told = run.flags[cf]; run.flags[cf] = 1;      // la charla de hoguera, solo la primera vez en cada hoguera
    if (told || !(TT.Story && TT.Story.camp && TT.Story.camp(openCamp))) openCamp();
    return 'Descansáis en la hoguera: el grupo recupera toda la vida y los caídos se levantan.';
  };

  // Fin de una batalla de la run (la llama HUD.end): vida que pasa a la siguiente, XP, oro y subidas. Devuelve el resumen para mostrarlo.
  R.finish = function (win) {
    var run = R.cur(), node = run.map.nodes[run.pending], res = { win: win, gold: 0, xp: 0, ups: [], boss: node.type === 'boss' };
    TT.Units.list.forEach(function (u) { if (u.side === 'hero') { var f = u.hp > 0 ? u.hp / u.maxHp : 0; run.hp[u.id] = f <= 0 ? 0 : win ? Math.min(1, Math.max(0.4, f + 0.4 + TT.Relics.sum('heal'))) : f; } });   // al ganar los vivos recuperan 40 %; los caídos siguen caídos hasta la próxima hoguera
    if (win) {
      res.gold = node.type === 'boss' ? 250 : node.type === 'elite' ? 50 + 10 * node.floor : 20 + 8 * node.floor + Math.floor(Math.random() * 10);
      res.xp = Math.round(R.xpFor(node) * (TT.Bal.diffRew[R.diff()] || 1));
      res.gold = Math.round(res.gold * (TT.Bal.diffRew[R.diff()] || 1) * (1 + TT.Relics.sum('gold'))); res.xp = Math.round(res.xp * (1 + TT.Relics.sum('xp'))); R.addGold(res.gold);
      R.party().forEach(function (id) { if (TT.Party.addXp(id, res.xp)) res.ups.push(TT.Party.get(id).name + ' ya puede subir de nivel (en la hoguera)'); });
      if (node.type === 'elite') TT.Relics.offer(run);   // la élite da a elegir 1 de 3 reliquias al continuar
      if (!res.boss) run.pending = null;
    }
    res.total = run.earned; R.save(); return res;
  };
  R.summaryHtml = function (r) {
    return (r.win ? '<p>Botín: <b>+' + r.gold + '</b> monedas · <b>+' + r.xp + '</b> XP para todo el grupo</p>' + (r.ups.length ? '<p class="win">' + r.ups.join('<br>') + '</p><p class="dim">Sube de nivel y activa habilidades en la hoguera.</p>' : '') : '') +
      '<p class="dim">Oro ganado en esta expedición: ' + r.total + '.</p>';
  };

  // Menú de elección de reliquia (tras una élite): 1 de 3.
  R.relicPick = function (next) {
    var run = R.cur(), D = TT.Relics.defs;
    var offer = TT.Relics.offer(run);
    if (!offer.length) {                                    // ya tienes todas las reliquias: botín en monedas (antes el menú salía vacío y bloqueaba el juego)
      R.addGold(120); run.relicOffer = null; R.save();
      TT.Menu.show({ title: 'Botín de élite', html: '<p>Ya tenéis todas las reliquias. Entre los restos encontráis <b>120</b> monedas.</p>', buttons: [{ label: 'Continuar', fn: function () { next(); } }] }); return;
    }
    TT.Menu.show({ title: 'Botín de élite', html: '<p>Entre los restos encontráis reliquias. Elige <b>una</b>:</p><p class="dim">Duran toda la run.</p>',
      buttons: offer.map(function (id) { return { label: D[id].name + ' — ' + D[id].desc, fn: function () { TT.Relics.take(run, id); R.save(); next(); } }; }) });
  };

  // Botón del panel de fin de batalla en la run.
  R.LEVELS = [{ id: 'forest', name: 'El camino' }, { id: 'road2', name: 'El bosque' }, { id: 'grave', name: 'El cementerio' }, { id: 'cavern', name: 'La caverna' }, { id: 'tower', name: 'La torre' }];
  // Pasa la misma run al nivel siguiente (mismo grupo, reliquias y banderas; vida al máximo; mapa nuevo). Devuelve el nivel o null si era el último.
  R.nextLevel = function (run) {
    var i = 0; R.LEVELS.forEach(function (l, k) { if (l.id === (run.level || 'forest')) i = k; });
    var nx = R.LEVELS[i + 1]; if (!nx) return null;
    run.level = nx.id; run.map = null; run.floor = 0; run.node = null; run.pending = null; run.hp = {}; run.relicOffer = null; R.save(); return nx;
  };
  R.after = function (win) {
    var run = R.cur(), node = run.map.nodes[run.pending];
    document.getElementById('end').hidden = true;
    if (!win) { var rn = R.cur(), lv = R.LEVELS.filter(function (l) { return l.id === (rn.level || 'forest'); })[0]; TT.Save.data.meta.deaths++;   // derrota: se reinicia el nivel actual (no el pueblo); se conserva todo lo conseguido
      rn.flags.malakor = null; rn.floor = 0; rn.node = null; rn.pending = null; rn.hp = {}; rn.relicOffer = null; R.save(); R.toast = 'Los héroes han caído. Volvéis al inicio de ' + lv.name + '.'; return TT.Scenes.go('map'); }
    if (node && node.type === 'boss') {
      var lvBoss = run.level, endBoss = function () {
      var nx = R.nextLevel(run);                                                                         // al vencer al jefe se sigue en el siguiente nivel (camino → bosque → torre)
      if (nx) { R.toast = 'Has llegado a ' + nx.name + '. Los héroes recuperan fuerzas.'; TT.Scenes.go('map'); setTimeout(function () { if (TT.HouseUI) TT.HouseUI.open(null, { camp: true }); }, 700); return; }   // hoguera de descanso entre niveles
      if (lvBoss === 'tower' && run.flags.malakor !== 'fighting') { run.flags.malakor = 'fighting'; R.save(); R.toast = 'Malakor aguarda en lo alto del reloj…'; TT.Encounters.list.run = R.makeEnc(node); return TT.Scenes.go('battle', { enc: 'run', run: true }); }   // súper jefe final
      run.flags.malakor = 'done'; R.end(true); return TT.Scenes.go('title');   // fin del juego: vuelta a la pantalla de inicio
      };
      if (TT.Story && TT.Story.afterBoss && TT.Story.afterBoss(lvBoss, endBoss)) return;   // escena tras el jefe
      return endBoss();
    }
    var go = function () { R.toast = 'Seguís adelante. Elige tu próximo camino.'; TT.Scenes.go('map'); };
    if (run.relicOffer) return R.relicPick(go);
    go();
  };
})();
// FIN DE ARCHIVO
