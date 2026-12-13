// Escena del mapa de la run: pisos de abajo arriba, nodos tocables y líneas SVG. Solo DOM.
window.TT = window.TT || {};
(function () {
  function $(id) { return document.getElementById(id); }
  var ICON = { battle: '⚔', elite: '☠', rest: '♨', chest: '▣', shop: '⚖', camp: '⛺', boss: '♛' };
  var NAME = { battle: 'Batalla', elite: 'Élite', rest: 'Descanso', chest: 'Cofre', shop: 'Mercader', camp: 'Hoguera', boss: 'Jefe' };

  var note = '';
  function draw() {
    var run = TT.Run.cur(), m = run.map, av = TT.RunMap.avail(run).map(function (n) { return n.id; }), box = $('mapBox'), F = m.floors;
    var MA = TT.MapArt, W = MA.W, H = F * MA.STEP + MA.PAD, html = '', id, n;
    for (id in m.nodes) { n = m.nodes[id]; var p = MA.pos(n, F), cls = 'mn ' + n.type + (av.indexOf(id) >= 0 ? ' av' : '') + (run.node === id ? ' cur' : '') + (n.floor < run.floor || (run.node && n.floor === run.floor && run.node !== id) ? ' past' : '');
      html += '<button class="' + cls + '" data-id="' + id + '" style="left:' + (p.x / W * 100).toFixed(2) + '%;top:' + (p.y / H * 100).toFixed(2) + '%" title="' + NAME[n.type] + '">' + ICON[n.type] + '</button>'; }
    box.style.aspectRatio = W + ' / ' + H;
    box.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '">' + MA.svg(m, F, run.node) + '</svg>' + html;
    $('mapGold').textContent = TT.Run.gold() + ' monedas';
    $('mapParty').textContent = TT.Run.party().map(function (i) { return TT.Party.get(i).name; }).join(' · ');
    $('mapMsg').textContent = note || (run.node ? 'Piso ' + run.floor + ' de ' + F : 'Elige tu primer camino');
    Array.prototype.forEach.call(box.querySelectorAll('.mn.av'), function (b) { b.onclick = function () { pick(b.getAttribute('data-id')); }; });
    var sc = $('mapScroll'); sc.scrollTop = sc.scrollHeight;
  }
  function pick(id) {
    var run = TT.Run.cur(), n = TT.RunMap.choose(run, id); if (!n) return;
    TT.Audio.play('ui_confirm');
    note = TT.Run.onNode(n); if (note === null) { note = ''; return; }
    draw();
  }

  TT.Scenes.add('map', {
    three: false,
    enter: function () {
      var run = TT.Run.cur(); if (!run) return TT.Scenes.go('area', { id: 'village' }, true);
      if (!run.map) { run.map = TT.RunMap.gen((Math.random() * 4294967296) >>> 0, run.level); TT.Run.save(); }
      note = TT.Run.toast; TT.Run.toast = '';
      if (run.pending) { var pn = run.map.nodes[run.pending]; return TT.Run.onNode(pn); }       // batalla sin terminar (recarga): se repite
      draw();
    }
  });
})();
// FIN DE ARCHIVO
