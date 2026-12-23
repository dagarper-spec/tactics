// Clip final del juego (tras vencer a Malakor): 8 planos con las escenas 3D de diálogo (bosque, taberna), subtítulos, fundidos, FIN, créditos y una escena tras los créditos.
// TT.Ending.play(done). Música: audio/music_ending.mp3 si existe (si no, la del pueblo). Tocar «Saltar» lo corta. Solo vista.
window.TT = window.TT || {};
(function () {
  var live = false;
  var M = function (k) { return function () { return TT.LPModels[k](true); }; }, P = function (k) { return function () { return TT.LPModels[k](); }; };
  var tom = M('warrior'), david = P('traveler'), john = M('archer'), helen = M('mage'), martha = M('cleric'), ann = P('posadera'), joseph = P('herrero');
  function forest(cfg) { return function (cv) { return TT.VNForest.scene(cv, Object.assign({ cam: [6.0, 1.6, 1.0], noM2: true }, cfg)); }; }
  // d = duración (s); who = [[t, quién]] mueve la cámara y hace llegar a David; sub = [[desde, hasta, texto]]; fin = rótulo FIN al final.
  var SH = [
    { d: 9, sub: [[1.2, 8, 'El tiempo volvió a correr.']], make: forest({ mood: 'dawn', env: { clock: [0, 0.6] }, cam: [7.5, 2.2, 1.2], cast: {} }) },
    { d: 11, who: [[0, 'David'], [5, 'Tom'], [8, 'David']], sub: [[2, 10, 'Tom y David volvieron juntos a casa.']],
      make: forest({ mood: 'dawn', cast: { Tom: { m: tom, p: [-1.1, 0.4, 0.9] }, David: { m: david, p: [1.0, 0.4, -0.9], walk: [7, 0] } } }) },
    { d: 11, who: [[0, 'Ann'], [4, 'David'], [7, 'Joseph']], sub: [[1.5, 10, 'Ann y Joseph los esperaban con la puerta abierta.']],
      make: forest({ mood: 'dawn', cam: [6.5, 1.6, 1.0], cast: { Ann: { m: ann, p: [-3.0, 0.3, 1.0] }, Tom: { m: tom, p: [-0.7, 0.5, 0.5] }, David: { m: david, p: [0.6, 0.5, -0.5] }, Joseph: { m: joseph, p: [2.8, 0.2, -1.0] } } }) },
    { d: 13, who: [[0, 'John'], [4.3, 'Helen'], [8.6, 'Martha']], sub: [[0.5, 4, 'John colgó el arco.'], [4.5, 8.5, 'Helen enseñó a los niños a ver la luz.'], [8.9, 12.5, 'Martha durmió un día entero.']],
      make: forest({ mood: 'dusk', cam: [6.5, 1.5, 1.0], cast: { John: { m: john, p: [-2.4, 0.3, 0.8] }, Helen: { m: helen, p: [0, 0.3, 0] }, Martha: { m: martha, p: [2.4, 0.3, -0.8], crouch: true } } }) },
    { d: 9, who: [[0, 'Ann'], [4, 'Tom']], sub: [[1, 8, 'Y brindaron por los que llegaron.']], make: function (cv) { return TT.VNScenes.tavern.build(cv); } },
    { d: 8, sub: [], fin: true, make: forest({ mood: 'night', env: { clock: [0, 0.6] }, cam: [5.0, 1.2, 0.8], cast: {} }) },
    { d: 5, credits: ['CENIZA Y ARENA', 'Tom · David · John · Helen · Martha', 'Gracias por jugar'] },
    { d: 6, sub: [], make: forest({ mood: 'night', env: { clock: [0, 0.6] }, cam: [4.6, 1.1, 0.7], cast: {} }) }
  ];

  function pick(l, t) { var w = null; (l || []).forEach(function (x) { if (t >= x[0]) w = x[1]; }); return w; }
  TT.Ending = {
    shots: SH,
    available: function () { return !!(window.THREE && TT.VNForest && TT.VNScenes && TT.VNScenes.tavern && TT.LPModels && TT.LPModels.warrior); },
    play: function (done) {
      if (live || !TT.Ending.available()) { if (done) done(); return; }
      live = true; var A = TT.Audio, root = document.createElement('div'), cv = null, S = null, i = -1, t0 = 0, raf = 0, over = false;
      root.id = 'ending'; root.style.cssText = 'position:fixed;inset:0;z-index:60;background:#000;color:#f0e6d0;font-family:Georgia,serif;touch-action:manipulation';
      root.innerHTML = '<div id="enS" style="position:absolute;left:0;right:0;bottom:12%;text-align:center;font-size:clamp(16px,4.2vw,26px);padding:0 8%;text-shadow:0 2px 8px #000;z-index:3"></div>' +
        '<div id="enF" style="position:absolute;inset:0;display:grid;place-items:center;font-size:clamp(46px,16vw,110px);letter-spacing:.3em;opacity:0;z-index:3;text-shadow:0 0 30px #ff9a3a"></div>' +
        '<div id="enB" style="position:absolute;inset:0;background:#000;z-index:4;pointer-events:none"></div>' +
        '<button id="enK" style="position:absolute;top:max(12px,env(safe-area-inset-top));right:12px;z-index:5;background:#0008;color:#ddd;border:1px solid #888;padding:8px 14px;font:inherit">Saltar</button>';
      document.body.appendChild(root);
      var $ = function (id) { return root.querySelector('#' + id); };
      function fresh() { var n = document.createElement('canvas'); n.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:1'; if (cv) root.replaceChild(n, cv); else root.insertBefore(n, root.firstChild); cv = n; return n; }
      function free() { if (S) { try { S.dispose(); } catch (e) {} S = null; } }
      function next() {
        free(); i++; if (i >= SH.length) return end(); var sh = SH[i]; t0 = performance.now();
        if (sh.make) { try { S = sh.make(fresh()); if (S) S.resize(innerWidth, innerHeight); } catch (e) { S = null; if (window.console) console.warn('Ending: plano', i, e); } }
        else if (cv) { root.removeChild(cv); cv = null; }
        $('enF').style.opacity = 0; $('enS').textContent = ''; $('enF').innerHTML = sh.credits ? '<div style="text-align:center;font-size:clamp(18px,4.6vw,30px);letter-spacing:.12em;line-height:2.4;opacity:1">' + sh.credits.map(function (x, k) { return k ? x : '<b style="font-size:1.8em">' + x + '</b>'; }).join('<br>') + '</div>' : '';
        if (sh.credits) $('enF').style.opacity = 1;
      }
      function end() {
        if (over) return; over = true; cancelAnimationFrame(raf); free(); window.removeEventListener('resize', rs);
        if (A && A.stopMusic) A.stopMusic(); root.parentNode && root.parentNode.removeChild(root); live = false; if (done) done();
      }
      function rs() { if (S) S.resize(innerWidth, innerHeight); }
      function tick() {
        if (over) return; raf = requestAnimationFrame(tick);
        var sh = SH[i], t = (performance.now() - t0) / 1000, k = Math.min(1, t / 0.7, Math.max(0, (sh.d - t) / 0.7));
        if (S) { S.update(t, pick(sh.who, t)); S.render(); }
        $('enB').style.opacity = 1 - Math.max(0, k);
        var s = ''; (sh.sub || []).forEach(function (x) { if (t >= x[0] && t < x[1]) s = x[2]; }); if ($('enS').textContent !== s) $('enS').textContent = s;
        if (sh.fin) { $('enF').textContent = 'FIN'; $('enF').style.opacity = Math.max(0, Math.min(1, (t - (sh.d - 4.5)) / 1.5)); }
        if (t >= sh.d) next();
      }
      $('enK').onclick = end; window.addEventListener('resize', rs);
      if (A) { A.stopAmbient && A.stopAmbient(); A.playMusic('music_ending', false); setTimeout(function () { if (!over && A.ctx && !A.bufs.music_ending) A.playMusic('music_town', true); }, 2500); }
      next(); raf = requestAnimationFrame(tick);
    }
  };
})();
// FIN DE ARCHIVO
