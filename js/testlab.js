// Módulo de pruebas (botón «Probar batalla» del título): escenario, héroes (cantidad y nivel) y enemigos (ejército, arquetipo y nivel). Construye un encuentro 'lab' y lo lanza.
// Para añadir un ejército: una entrada en TT.Lab.armies; para otro escenario: una en TT.Lab.scenarios y otra en MAPS (js/mapdata.js). La configuración se recuerda (localStorage tt_lab). Lógica + ventana DOM; sin THREE.
window.TT = window.TT || {};
(function () {
  var L = TT.Lab = {
    scenarios: [{ id: 'river', name: 'El paso del río' }, { id: 'hills', name: 'El Altozano' }, { id: 'forest', name: 'El claro del bosque' }, { id: 'orcridge', name: 'La loma de los orcos' }, { id: 'crypt', name: 'La cripta olvidada' }, { id: 'graves', name: 'El camposanto' }, { id: 'cavern', name: 'La caverna' }, { id: 'hall', name: 'La sala de la torre' }, { id: 'bonehill', name: 'La colina de los huesos' }, { id: 'glade', name: 'El claro de la horda' }, { id: 'ravine', name: 'El barranco' }, { id: 'stump', name: 'El tocón gigante' }, { id: 'chapel', name: 'La capilla en ruinas' }, { id: 'mausoleum', name: 'El mausoleo' }, { id: 'dunes', name: 'Las dunas' }, { id: 'ruins', name: 'Las ruinas' }, { id: 'canyon', name: 'El cañón' }, { id: 'quarry', name: 'La cantera' }],
    armies: [
      { id: 'human', name: 'Humanos', t: { boss: 'banditboss', final: 'malakor', soldier: 'soldier', captain: 'captain', archer: 'crossbow', mage: 'sorcerer' } },
      { id: 'orc', name: 'Orcos', t: { soldier: 'orcsoldier', captain: 'orccaptain', boss: 'orcboss', archer: 'orcarcher', mage: 'orcshaman' } },
      { id: 'skel', name: 'Esqueletos', t: { soldier: 'skelsoldier', captain: 'skelcaptain', boss: 'skelboss', archer: 'skelarcher', mage: 'skelmage' } },
      { id: 'ghost', name: 'Espectros', t: { soldier: 'ghostsoldier', captain: 'ghostcaptain', boss: 'ghostboss', archer: 'ghostarcher', mage: 'ghostmage' } },
      { id: 'golem', name: 'Gólems de arena', t: { soldier: 'golemsoldier', captain: 'golemcaptain', boss: 'golemboss', archer: 'golemarcher', mage: 'golemmage' } }
    ],
    levels: [{ id: 'forest', name: 'Nivel 1 · El camino' }, { id: 'road2', name: 'Nivel 2 · El bosque (orcos)' }, { id: 'grave', name: 'Nivel 3 · El cementerio (esqueletos)' }, { id: 'cavern', name: 'Nivel 4 · La caverna (espectros)' }, { id: 'tower', name: 'Nivel 5 · La torre (golems, provisional)' }],   // niveles de la run; los de la torre vendrán después
    arch: [['boss', 'Jefe'], ['final', 'Malakor'], ['soldier', 'Soldado'], ['captain', 'Capitán'], ['archer', 'Arquero'], ['mage', 'Mago']],
    HLV: 8, ELV: 10, MAXE: 8
  };
  var HSLOT = { warrior: [4, 7], archer: [2, 7], mage: [3, 8], cleric: [5, 8] }, HNAME = { warrior: 'Tom', archer: 'John', mage: 'Helen', cleric: 'Martha' };
  var ESLOT = [[4, 2], [2, 2], [3, 1], [5, 1], [3, 2], [5, 2], [4, 1], [2, 1]];              // casillas del norte, por orden de entrada
  function $(id) { return document.getElementById(id); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function def() {
    return { scn: 'river', heroes: { warrior: { on: true, lv: 1 }, archer: { on: true, lv: 1 }, mage: { on: true, lv: 1 }, cleric: { on: true, lv: 1 } },
      enemies: [{ a: 'human', k: 'captain', lv: 1 }, { a: 'human', k: 'soldier', lv: 1 }, { a: 'human', k: 'mage', lv: 1 }, { a: 'human', k: 'archer', lv: 1 }] };
  }
  L.load = function () { try { var c = JSON.parse(localStorage.getItem('tt_lab')); if (c && c.heroes && c.enemies) return c; } catch (e) {} return def(); };
  L.save = function (c) { try { localStorage.setItem('tt_lab', JSON.stringify(c)); } catch (e) {} };

  // Nivel de enemigo -> multiplicadores sobre TT.Defs (el nivel 1 es la base ya equilibrada).
  L.mod = function (lv) { var n = lv - 1; return { hp: 1 + 0.14 * n, at: 1 + 0.09 * n, mg: 1 + 0.09 * n, df: 1 + 0.07 * n, rs: 1 + 0.07 * n }; };

  // Configuración -> encuentro de TT.Encounters.
  L.build = function (c) {
    var heroes = [], enemies = [], cnt = {};
    Object.keys(HSLOT).forEach(function (id) { var h = c.heroes[id]; if (h && h.on) heroes.push({ id: id, x: HSLOT[id][0], y: HSLOT[id][1], lv: clamp(h.lv, 1, L.HLV) }); });
    if (!heroes.length) heroes.push({ id: 'warrior', x: 4, y: 7, lv: 1 });
    c.enemies.slice(0, L.MAXE).forEach(function (e, i) {
      var ar = L.armies.filter(function (a) { return a.id === e.a; })[0] || L.armies[0], type = ar.t[e.k] || ar.t.soldier, lv = clamp(e.lv, 1, L.ELV);
      cnt[type] = (cnt[type] || 0) + 1;
      enemies.push({ type: type, id: type + cnt[type], x: ESLOT[i][0], y: ESLOT[i][1], lv: lv, mod: L.mod(lv) });
    });
    return { id: 'lab', name: 'Prueba: ' + (L.scenarios.filter(function (s) { return s.id === c.scn; })[0] || L.scenarios[0]).name, scn: c.scn, map: c.scn, heroes: heroes, enemies: enemies };
  };

  function stepper(act, i, lv) { return '<span class="lbs"><button class="mini" data-a="' + act + '" data-i="' + i + '" data-d="-1">−</button><b>Nv ' + lv + '</b><button class="mini" data-a="' + act + '" data-i="' + i + '" data-d="1">+</button></span>'; }
  function opts(list, sel) { return list.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === sel ? ' selected' : '') + '>' + o[1] + '</option>'; }).join(''); }
  // Grupo para entrar a un nivel: Tom primero y los héroes activados en la configuración (máx. 4).
  L.levelParty = function (c) { var p = ['warrior']; ['archer', 'mage', 'cleric'].forEach(function (id) { if (c.heroes[id] && c.heroes[id].on && p.length < 4) p.push(id); }); if (p.length < 2) p.push('archer'); return p; };
  // Empieza una run nueva en el nivel elegido (el progreso permanente se conserva) y abre su mapa.
  L.level = function (id, c, skip) {
    if (['forest', 'road2', 'grave', 'cavern', 'tower'].indexOf(id) < 0) return false;
    if (!TT.Save.exists()) { TT.Save.fresh(); TT.Party.load(); }
    var party = L.levelParty(c), r = TT.Run.start(party[1]); r.party = party; r.level = id; party.forEach(function (h) { TT.Save.data.meta.seen[h] = true; }); TT.Save.commit(); TT.Menu.close(); if (!skip) TT.Scenes.go('map'); return true;
  };
  // Va directo al combate contra el jefe final del nivel (run nueva en ese nivel, sin pasar por el mapa).
  L.boss = function (id, c) {
    var mal = id === 'malakor'; if (mal) id = 'tower';
    if (!L.level(id, c, true)) return false;
    TT.Run.cur().flags = TT.Run.cur().flags || {}; TT.Run.cur().flags.malakor = mal ? 'fighting' : null;
    var run = TT.Run.cur(); run.map = TT.RunMap.gen((Math.random() * 4294967296) >>> 0, id); TT.Run.save();
    var bn = Object.keys(run.map.nodes).map(function (k) { return run.map.nodes[k]; }).filter(function (n) { return n.type === 'boss'; })[0];
    TT.Menu.close(); TT.Run.onNode(bn); return true;
  };
  function html(c) {
    var h = '<div class="lbh">Niveles <span class="dim">(mapa de la run)</span></div><div class="lbr">' + L.levels.map(function (l) { return '<button class="mini" data-a="lvl" data-i="' + l.id + '"' + (l.soon ? ' disabled' : '') + '>' + l.name + '</button>'; }).join('') + '<button class="mini" data-a="boss" data-i="malakor">Malakor (final)</button></div>';
    h += '<div class="lbh">Jefes finales <span class="dim">(batalla directa)</span></div><div class="lbr">' + L.levels.map(function (l) { return '<button class="mini" data-a="boss" data-i="' + l.id + '">' + l.name.replace(/^Nivel (\d) · /, '$1 · ') + '</button>'; }).join('') + '</div>';
    h += '<div class="lbh">Escenas de historia</div><div class="lbr">' + ((TT.Story && TT.Story.scenes) || []).map(function (s) { return '<button class="mini" data-a="scene" data-i="' + s.id + '">▶ ' + s.name + '</button>'; }).join('') + '</div>';
    h += '<div class="lbh">Escenario</div><div><select data-s="scn">' + opts(L.scenarios.map(function (s) { return [s.id, s.name]; }), c.scn) + '</select></div>';
    h += '<div class="lbh">Héroes <span class="dim">(' + Object.keys(c.heroes).filter(function (k) { return c.heroes[k].on; }).length + ')</span> <span class="lbs">todos <button class="mini" data-a="hall" data-d="-1">−</button><button class="mini" data-a="hall" data-d="1">+</button></span></div>';
    Object.keys(HSLOT).forEach(function (id) { var x = c.heroes[id]; h += '<div class="lbr"><button class="mini' + (x.on ? ' on' : '') + '" data-a="hon" data-i="' + id + '">' + (x.on ? '✔ ' : '') + HNAME[id] + '</button>' + stepper('hlv', id, x.lv) + '</div>'; });
    h += '<div class="lbh">Enemigos <span class="dim">(' + c.enemies.length + '/' + L.MAXE + ')</span> <span class="lbs">todos <button class="mini" data-a="eall" data-d="-1">−</button><button class="mini" data-a="eall" data-d="1">+</button></span></div>';
    c.enemies.forEach(function (e, i) {
      h += '<div class="lbr lbe"><select data-s="ea" data-i="' + i + '">' + opts(L.armies.map(function (a) { return [a.id, a.name]; }), e.a) + '</select><select data-s="ek" data-i="' + i + '">' + opts(L.arch, e.k) + '</select>' + stepper('elv', i, e.lv) + '<button class="mini" data-a="edel" data-i="' + i + '">✕</button></div>';
    });
    h += '<div class="lbr"><button class="mini" data-a="eadd"' + (c.enemies.length >= L.MAXE ? ' disabled' : '') + '>+ Enemigo</button><button class="mini" data-a="efull"' + (c.enemies.length > L.MAXE - 4 ? ' disabled' : '') + '>+ Ejército completo (4)</button><button class="mini" data-a="eclear">Vaciar</button></div>';
    return h;
  }

  L.open = function () {
    var c = L.load(), body;
    function render() { var t = body.scrollTop; body.innerHTML = html(c); body.scrollTop = t; L.save(c); }
    TT.Menu.show({ title: 'Módulo de pruebas', cls: 'lab', html: '', buttons: [{ label: '¡A luchar!', main: true, fn: function () { if (!c.enemies.length) return false; L.save(c); TT.Encounters.list.lab = L.build(c); TT.Scenes.go('battle', { enc: 'lab' }); } }, { label: 'Cancelar' }] });
    body = $('menuBody');
    body.onclick = function (ev) {
      var b = ev.target.closest && ev.target.closest('[data-a]'); if (!b || b.disabled) return;
      var a = b.getAttribute('data-a'), i = b.getAttribute('data-i'), d = +b.getAttribute('data-d') || 0;
      if (a === 'lvl') { L.save(c); L.level(i, c); return; }
      if (a === 'scene') { var sc = TT.Story.scenes.filter(function (x) { return x.id === i; })[0]; if (sc) { L.save(c); TT.Menu.close(); sc.play(function () { L.open(); }); } return; }
      if (a === 'boss') { L.save(c); L.boss(i, c); return; }
      if (a === 'hon') c.heroes[i].on = !c.heroes[i].on;
      else if (a === 'hlv') c.heroes[i].lv = clamp(c.heroes[i].lv + d, 1, L.HLV);
      else if (a === 'hall') Object.keys(c.heroes).forEach(function (k) { c.heroes[k].lv = clamp(c.heroes[k].lv + d, 1, L.HLV); });
      else if (a === 'elv') c.enemies[i].lv = clamp(c.enemies[i].lv + d, 1, L.ELV);
      else if (a === 'eall') c.enemies.forEach(function (e) { e.lv = clamp(e.lv + d, 1, L.ELV); });
      else if (a === 'edel') c.enemies.splice(+i, 1);
      else if (a === 'eadd') { var l = c.enemies[c.enemies.length - 1] || { a: 'human', k: 'soldier', lv: 1 }; c.enemies.push({ a: l.a, k: l.k, lv: l.lv }); }
      else if (a === 'efull') { var q = c.enemies[c.enemies.length - 1] || { a: 'human', lv: 1 }; L.arch.forEach(function (k) { c.enemies.push({ a: q.a, k: k[0], lv: q.lv }); }); }
      else if (a === 'eclear') c.enemies = [];
      render();
    };
    body.onchange = function (ev) {
      var s = ev.target.getAttribute('data-s'), i = +ev.target.getAttribute('data-i'); if (!s) return;
      if (s === 'scn') c.scn = ev.target.value; else if (s === 'ea') c.enemies[i].a = ev.target.value; else if (s === 'ek') c.enemies[i].k = ev.target.value;
      render();
    };
    render();
  };
})();
// FIN DE ARCHIVO
