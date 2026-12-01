// Qué ocurre en cada nodo del mapa: batallas generadas por piso, descanso, cofre, botín y vuelta al pueblo. Sin vista (usa Scenes para cambiar de pantalla).
window.TT = window.TT || {};
(function () {
  var R = TT.Run, HSLOT = [[4, 7], [2, 7], [3, 8], [5, 8]], ESLOT = [[3, 2], [5, 2], [4, 1], [2, 1], [5, 1], [4, 2]];
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function sc(m, k) { var o = {}; ['hp', 'at', 'mg'].forEach(function (s) { o[s] = +(m * (k && k[s] || 1)).toFixed(2); }); return o; }

  // Encuentro de un nodo: héroes = grupo de la run; enemigos según piso y tipo (batalla / élite / jefe).
  R.makeEnc = function (n) {
    var f = n.floor, m = 0.75 + 0.06 * f, list = [];
    if (n.type === 'boss') list = [['captain', sc(m, { hp: 2, at: 1.25 })], ['sorcerer', sc(m, { hp: 1.3 })], ['crossbow', sc(m, { hp: 1.3 })], ['crossbow', sc(m, { hp: 1.3 })]];
    else {
      var pool = f >= 3 ? ['soldier', 'crossbow', 'sorcerer'] : ['soldier', 'crossbow'], c = f <= 2 ? 2 : f <= 5 ? 3 : 4, i;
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

  // Se llama al tocar un nodo. Devuelve null si cambia de escena (batalla) o un mensaje para mostrar en el mapa.
  R.onNode = function (n) {
    var run = R.cur(), g;
    if (n.type === 'battle' || n.type === 'elite' || n.type === 'boss') {
      run.pending = n.id; R.save(); TT.Encounters.list.run = R.makeEnc(n); TT.Scenes.go('battle', { enc: 'run', run: true }); return null;
    }
    if (n.type === 'rest') { R.party().forEach(function (id) { run.hp[id] = 1; }); R.save(); return 'Descansáis junto al fuego: el grupo se recupera por completo.'; }
    if (n.type === 'chest') {
      if (Math.random() < 0.6) { var ids = Object.keys(TT.Items), it = rnd(ids); R.addItem(it); return 'El cofre guarda: ' + TT.Items[it].name + ' (a la mochila).'; }
      g = 20 + 6 * n.floor; R.addGold(g); return 'El cofre guarda ' + g + ' monedas.';
    }
    if (n.type === 'shop') return 'Un mercader ambulante (la tienda llega en el siguiente hito).';
    return 'La hoguera (el campamento llega en un hito posterior).';
  };

  // Botón del panel de fin de batalla en la run: guarda la vida de cada héroe, da el botín y sigue o termina.
  R.after = function (win) {
    var run = R.cur(), node = run.map.nodes[run.pending], g;
    document.getElementById('end').hidden = true;
    TT.Units.list.forEach(function (u) { if (u.side === 'hero') run.hp[u.id] = u.hp > 0 ? Math.max(0.1, u.hp / u.maxHp) : 0.35; });
    if (!win) { R.end(false); R.toast = ''; return TT.Scenes.go('area', { id: 'house' }); }
    g = node.type === 'boss' ? 100 : node.type === 'elite' ? 30 + 6 * node.floor : 10 + 4 * node.floor + Math.floor(Math.random() * 6);
    R.addGold(g); run.pending = null; R.save();
    var xp = node.type === 'elite' ? 45 : 15 + 3 * node.floor, ups = [];
    R.party().forEach(function (id) { if (TT.Party.addXp(id, xp)) ups.push(TT.Party.get(id).name + ' sube a nivel ' + TT.Party.get(id).level); });
    if (node.type === 'boss') { R.end(true); return TT.Scenes.go('area', { id: 'village', spawn: 'x' }); }
    R.toast = 'Victoria. +' + g + ' monedas, +' + xp + ' XP.' + (ups.length ? ' ' + ups.join('. ') + '.' : ''); TT.Scenes.go('map');
  };
})();
// FIN DE ARCHIVO
