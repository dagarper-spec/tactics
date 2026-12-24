// Fondo del menú de inicio: paisaje al atardecer (SVG generado una vez) + brasas animadas en un canvas. Solo vista.
window.TT = window.TT || {};
(function () {
  var seed = 11; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function ridge(y0, a, st, ph, col, op) { var p = 'M-1600 1100 L-1600 ' + y0, x; for (x = -1600; x <= 2600; x += st) p += ' L' + x + ' ' + (y0 + Math.sin(x * 0.006 + ph) * a + Math.sin(x * 0.019 + ph * 2) * a * 0.4).toFixed(1); return '<path d="' + p + ' L2600 1100Z" fill="' + col + '"' + (op ? ' opacity="' + op + '"' : '') + '/>'; }
  function pines(x0, x1, yb, n, col) { var s = '', i; for (i = 0; i < n; i++) { var x = x0 + rnd() * (x1 - x0), h = 38 + rnd() * 50, w = h * 0.38; s += '<path d="M' + x.toFixed(0) + ' ' + (yb - h).toFixed(0) + ' l' + w.toFixed(0) + ' ' + (h * 0.55).toFixed(0) + ' l-' + (w * 0.5).toFixed(0) + ' 0 l' + (w * 0.7).toFixed(0) + ' ' + (h * 0.45).toFixed(0) + ' l-' + (w * 2.4).toFixed(0) + ' 0 l' + (w * 0.7).toFixed(0) + ' -' + (h * 0.45).toFixed(0) + ' l-' + (w * 0.5).toFixed(0) + ' 0Z" fill="' + col + '"/>'; } return s; }
  function svg() {
    var s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMax meet" width="100%" height="100%" style="overflow:visible"><defs>',
      '<linearGradient id="tbs" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="700"><stop offset="0" stop-color="#2c2660"/><stop offset=".35" stop-color="#6a4a90"/><stop offset=".55" stop-color="#d27a78"/><stop offset=".68" stop-color="#f6b878"/></linearGradient>',
      '<radialGradient id="tbm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff2cc"/><stop offset=".4" stop-color="#ffc888" stop-opacity=".7"/><stop offset="1" stop-color="#ff9a68" stop-opacity="0"/></radialGradient>',
      '<linearGradient id="tbw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a888"/><stop offset="1" stop-color="#5a4a8a"/></linearGradient>',
      '<filter id="tbb"><feGaussianBlur stdDeviation="10"/></filter></defs>',
      '<rect x="-3000" y="-3000" width="7000" height="4100" fill="url(#tbs)"/>'], i;
    for (i = 0; i < 160; i++) s.push('<circle cx="' + (-700 + rnd() * 2400).toFixed(0) + '" cy="' + (-1200 + rnd() * 1530).toFixed(0) + '" r="' + (0.6 + rnd() * 1.4).toFixed(1) + '" fill="#fff" opacity="' + (0.3 + rnd() * 0.6).toFixed(2) + '"/>');
    s.push('<circle cx="700" cy="470" r="240" fill="url(#tbm)"/><circle cx="700" cy="470" r="70" fill="#ffe9bd"/><circle cx="700" cy="470" r="150" fill="none" stroke="#ffe0a8" stroke-width="2" opacity=".5"/><circle cx="700" cy="470" r="140" fill="none" stroke="#ffe0a8" stroke-width="1" stroke-dasharray="2 10" opacity=".45"/>');
    for (i = 0; i < 7; i++) s.push('<ellipse cx="' + (rnd() * 1000).toFixed(0) + '" cy="' + (200 + rnd() * 330).toFixed(0) + '" rx="' + (160 + rnd() * 260).toFixed(0) + '" ry="' + (6 + rnd() * 10).toFixed(0) + '" fill="' + (rnd() < 0.5 ? '#ffd0a0' : '#4a3a78') + '" opacity="' + (0.25 + rnd() * 0.25).toFixed(2) + '" filter="url(#tbb)"/>');
    s.push(ridge(610, 38, 14, 1, '#7a5a96', 0.9), ridge(650, 34, 14, 2.5, '#5a4684'));
    // torre del reloj en la colina izquierda
    s.push('<g transform="translate(190 590)"><path d="M-30 90 L-22 -110 L22 -110 L30 90Z" fill="#2c2250"/><path d="M-34 -110 L0 -170 L34 -110Z" fill="#241a44"/><rect x="-40" y="-122" width="80" height="14" fill="#2c2250"/><circle cx="0" cy="-70" r="17" fill="#ffd890"/><circle cx="0" cy="-70" r="17" fill="none" stroke="#7a4a2a" stroke-width="2"/><path d="M0 -70 L0 -82 M0 -70 L8 -66" stroke="#5a3418" stroke-width="2"/><rect x="-5" y="-30" width="10" height="18" fill="#ffc070" opacity=".85"/><rect x="-5" y="10" width="10" height="18" fill="#ffc070" opacity=".7"/><path d="M-70 92 L-30 60 L30 60 L80 92Z" fill="#2c2250"/></g>');
    s.push(ridge(700, 30, 12, 4, '#3d3068'), pines(520, 1700, 705, 60, '#2c2455'), pines(-700, 180, 712, 26, '#2c2455'));
    // río con reflejo y puente
    s.push('<path d="M470 1100 C500 930 440 860 560 790 C640 745 700 735 760 700 L810 706 C730 745 680 770 640 808 C560 870 640 980 700 1100Z" fill="url(#tbw)" opacity=".95"/>');
    for (i = 0; i < 9; i++) s.push('<path d="M' + (540 + rnd() * 140).toFixed(0) + ' ' + (880 + rnd() * 200).toFixed(0) + ' l' + (24 + rnd() * 30).toFixed(0) + ' 0" stroke="#ffe0b8" stroke-width="2" opacity=".55"/>');
    s.push('<path d="M540 856 Q630 818 722 846 L722 858 Q630 832 540 870Z" fill="#3a2a58"/><path d="M548 872 l0 24 M600 850 l0 24 M660 848 l0 24 M712 860 l0 24" stroke="#3a2a58" stroke-width="5"/>');
    s.push(ridge(930, 26, 14, 0.3, '#241b46'), pines(-700, 330, 960, 24, '#1a1336'), pines(760, 1700, 975, 22, '#1a1336'));
    // fogata abajo a la izquierda
    s.push('<ellipse cx="160" cy="980" rx="110" ry="30" fill="#ff9a48" opacity=".35" filter="url(#tbb)"/><path d="M146 985 q4 -34 14 -46 q8 16 12 46Z" fill="#ff8a30"/><path d="M152 985 q4 -18 9 -26 q5 10 7 26Z" fill="#ffe27a"/>');
    s.push('</svg>'); return s.join('');
  }
  var T = TT.TitleBG = {};
  T.build = function () {
    var h = document.getElementById('home'); if (!h || document.getElementById('tbg')) return;
    var d = document.createElement('div'); d.id = 'tbg'; d.innerHTML = svg(); h.insertBefore(d, h.firstChild);
    var cv = document.createElement('canvas'); cv.id = 'tbe'; h.insertBefore(cv, d.nextSibling);
    var cx = cv.getContext('2d'), P = [], i, W = 0, H = 0, last = 0;
    function size() { W = cv.width = h.clientWidth || innerWidth; H = cv.height = h.clientHeight || innerHeight; }
    size(); window.addEventListener('resize', size);
    for (i = 0; i < 46; i++) P.push({ x: Math.random(), y: Math.random(), v: 0.02 + Math.random() * 0.05, r: 0.8 + Math.random() * 2, p: Math.random() * 6 });
    function frame(now) {
      requestAnimationFrame(frame); if (document.body.className.indexOf('scene-title') < 0) return;
      var dt = Math.min(0.1, (now - last) / 1000); last = now; cx.clearRect(0, 0, W, H);
      P.forEach(function (q) { q.y -= q.v * dt; q.p += dt; if (q.y < -0.02) { q.y = 1.02; q.x = Math.random(); } cx.fillStyle = 'rgba(255,' + (150 + (q.r * 30 | 0)) + ',80,' + (0.35 + 0.35 * Math.sin(q.p * 3)) + ')'; cx.beginPath(); cx.arc((q.x + Math.sin(q.p) * 0.01) * W, q.y * H, q.r, 0, 6.3); cx.fill(); });
    }
    requestAnimationFrame(frame);
  };
})();
// FIN DE ARCHIVO
