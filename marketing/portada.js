// Genera la portada de «Ceniza y arena» (SVG -> PNG con Playwright). Uso: node portada.js [salida_dir]
var fs = require('fs'), out = process.argv[2] || '.', EN = process.argv[3] === 'en', TITLE = EN ? 'ASH AND SAND' : 'CENIZA Y ARENA', SUB = EN ? 'TURN-BASED TACTICS · ROGUELIKE' : 'TÁCTICA POR TURNOS · ROGUELIKE', SUF = EN ? '-en' : '';
var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
function dune(y0, amp, step, x0, x1, ph) { var p = 'M' + x0 + ' 2600 L' + x0 + ' ' + y0; for (var x = x0; x <= x1; x += step) { var y = y0 + Math.sin(x * 0.006 + ph) * amp + Math.sin(x * 0.017 + ph * 2) * amp * 0.35; p += ' L' + x + ' ' + y.toFixed(1); } return p + ' L' + x1 + ' 2600 Z'; }
function ridge(y0, amp, step, x0, x1, ph) { var p = ''; for (var x = x0; x <= x1; x += step) { var y = y0 + Math.sin(x * 0.006 + ph) * amp + Math.sin(x * 0.017 + ph * 2) * amp * 0.35; p += (p ? ' L' : 'M') + x + ' ' + y.toFixed(1); } return p; }
function scene(W, H, vx, vy) {
  var cx = 630, s = [], i, a;
  s.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vx + ' ' + vy + ' ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">');
  s.push('<defs>' +
    '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07050f"/><stop offset=".3" stop-color="#2a1030"/><stop offset=".52" stop-color="#8c2a22"/><stop offset=".62" stop-color="#e0702c"/><stop offset=".7" stop-color="#ffc060"/></linearGradient>' +
    '<radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff2c0"/><stop offset=".25" stop-color="#ffb450"/><stop offset=".55" stop-color="#e0502a" stop-opacity=".7"/><stop offset="1" stop-color="#8c2a22" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd890" stop-opacity=".5"/><stop offset=".35" stop-color="#fff0c8" stop-opacity=".12"/><stop offset=".7" stop-color="#ffb060" stop-opacity=".18"/><stop offset="1" stop-color="#ffd890" stop-opacity=".55"/></linearGradient>' +
    '<linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#d98a34"/></linearGradient>' +
    '<linearGradient id="brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a0"/><stop offset=".5" stop-color="#b9772a"/><stop offset="1" stop-color="#5a3512"/></linearGradient>' +
    '<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6cf"/><stop offset=".45" stop-color="#f1b24a"/><stop offset=".55" stop-color="#d98a2a"/><stop offset="1" stop-color="#7a3d14"/></linearGradient>' +
    '<radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient>' +
    '<filter id="bl4"><feGaussianBlur stdDeviation="4"/></filter><filter id="bl12"><feGaussianBlur stdDeviation="12"/></filter><filter id="bl30"><feGaussianBlur stdDeviation="30"/></filter><filter id="bl1"><feGaussianBlur stdDeviation="1.2"/></filter>' +
    '<clipPath id="up"><path d="M520 130 C520 225 600 275 621 330 L639 330 C660 275 740 225 740 130 Z"/></clipPath>' +
    '<clipPath id="lo"><path d="M621 330 C600 385 520 435 520 530 L740 530 C740 435 660 385 639 330 Z"/></clipPath>' +
    '</defs>');
  s.push('<rect x="-900" y="-900" width="3200" height="4200" fill="url(#sky)"/>');
  for (i = 0; i < 70; i++) s.push('<circle cx="' + (-300 + rnd() * 1900).toFixed(0) + '" cy="' + (rnd() * 330).toFixed(0) + '" r="' + (0.5 + rnd() * 1.3).toFixed(1) + '" fill="#ffe9c8" opacity="' + (0.25 + rnd() * 0.6).toFixed(2) + '"/>');
  // sol eclipsado
  s.push('<circle cx="' + cx + '" cy="340" r="470" fill="url(#sun)" opacity=".9" filter="url(#bl30)"/>');
  s.push('<circle cx="' + cx + '" cy="330" r="250" fill="url(#sun)"/>');
  s.push('<circle cx="' + cx + '" cy="330" r="150" fill="#0a0610"/><circle cx="' + cx + '" cy="330" r="152" fill="none" stroke="#ffd890" stroke-width="3" opacity=".9" filter="url(#bl1)"/>');
  // estrías de ceniza
  for (i = 0; i < 16; i++) { var yy = 120 + rnd() * 420, xx = -300 + rnd() * 1700, ww = 300 + rnd() * 700; s.push('<ellipse cx="' + xx.toFixed(0) + '" cy="' + yy.toFixed(0) + '" rx="' + ww.toFixed(0) + '" ry="' + (6 + rnd() * 16).toFixed(0) + '" fill="' + (rnd() < 0.5 ? '#1b0a1c' : '#5a1c20') + '" opacity="' + (0.18 + rnd() * 0.3).toFixed(2) + '" filter="url(#bl12)"/>'); }
  // reloj: anillo con marcas
  s.push('<g opacity=".8"><circle cx="' + cx + '" cy="330" r="330" fill="none" stroke="#ffcf7a" stroke-width="2.5" opacity=".7"/><circle cx="' + cx + '" cy="330" r="318" fill="none" stroke="#ffcf7a" stroke-width="1" opacity=".5"/>');
  for (i = 0; i < 60; i++) { a = i * Math.PI / 30; var big = i % 5 === 0, r1 = big ? 288 : 304; s.push('<line x1="' + (cx + Math.cos(a) * r1).toFixed(1) + '" y1="' + (330 + Math.sin(a) * r1).toFixed(1) + '" x2="' + (cx + Math.cos(a) * 318).toFixed(1) + '" y2="' + (330 + Math.sin(a) * 318).toFixed(1) + '" stroke="#ffd98a" stroke-width="' + (big ? 4 : 1.5) + '" opacity="' + (big ? 0.95 : 0.55) + '"/>'); }
  s.push('<line x1="' + cx + '" y1="330" x2="' + (cx + 150) + '" y2="' + (330 - 150) + '" stroke="#ffd98a" stroke-width="4" opacity=".6"/><line x1="' + cx + '" y1="330" x2="' + (cx - 40) + '" y2="' + (330 - 215) + '" stroke="#ffd98a" stroke-width="3" opacity=".6"/></g>');
  // dunas lejanas y ruinas
  s.push('<path d="' + dune(585, 22, 20, -900, 2200, 1) + '" fill="#6a2418"/>');
  s.push('<path d="' + dune(612, 26, 20, -900, 2200, 2.2) + '" fill="#3c1420"/>');
  s.push('<g fill="#2a0f1a"><path d="M180 612 l0-60 l12-14 l12 14 l0 60Z"/><path d="M1020 606 l0-44 l8 0 l0-18 l14 0 l0 18 l8 0 l0 44Z"/><path d="M1110 610 l0-30 l30-14 l0 44Z"/><path d="M60 614 l10-34 l12 8 l10-22 l8 48Z"/></g>');
  // reloj de arena gigante
  s.push('<ellipse cx="' + cx + '" cy="540" rx="190" ry="26" fill="#ffb450" opacity=".35" filter="url(#bl12)"/>');
  s.push('<path d="M520 130 C520 225 600 275 621 330 L639 330 C660 275 740 225 740 130 Z" fill="#150a14" opacity=".55"/><path d="M621 330 C600 385 520 435 520 530 L740 530 C740 435 660 385 639 330 Z" fill="#150a14" opacity=".55"/>');
  s.push('<g clip-path="url(#up)"><path d="M520 215 Q630 250 740 215 L740 340 L520 340Z" fill="url(#sand)"/><path d="M520 215 Q630 250 740 215" fill="none" stroke="#fff3c0" stroke-width="3" opacity=".8"/></g>');
  s.push('<g clip-path="url(#lo)"><path d="M520 530 L520 500 Q580 480 630 400 Q680 480 740 500 L740 530Z" fill="url(#sand)"/><path d="M630 400 Q580 480 520 500" fill="none" stroke="#fff3c0" stroke-width="2" opacity=".7"/></g>');
  s.push('<line x1="630" y1="326" x2="630" y2="402" stroke="#ffe9a8" stroke-width="5" opacity=".95"/><line x1="630" y1="326" x2="630" y2="402" stroke="#fff" stroke-width="1.6"/><line x1="630" y1="326" x2="630" y2="402" stroke="#ffcf6a" stroke-width="14" opacity=".4" filter="url(#bl4)"/>');
  for (i = 0; i < 26; i++) s.push('<circle cx="' + (630 + (rnd() - 0.5) * 14).toFixed(1) + '" cy="' + (330 + rnd() * 72).toFixed(0) + '" r="' + (0.8 + rnd() * 1.4).toFixed(1) + '" fill="#fff0c0"/>');
  s.push('<path d="M520 130 C520 225 600 275 621 330 L639 330 C660 275 740 225 740 130 Z" fill="url(#glass)" stroke="#ffd890" stroke-width="3"/><path d="M621 330 C600 385 520 435 520 530 L740 530 C740 435 660 385 639 330 Z" fill="url(#glass)" stroke="#ffd890" stroke-width="3"/>');
  s.push('<path d="M545 150 C548 215 600 262 616 300" fill="none" stroke="#fff" stroke-width="5" opacity=".55" stroke-linecap="round"/><path d="M700 160 L690 205 L706 228 L694 262" fill="none" stroke="#2a1008" stroke-width="2.2" opacity=".85"/><path d="M570 470 L584 440 L574 420" fill="none" stroke="#2a1008" stroke-width="2" opacity=".8"/>');
  [[490, 98, 280, 34, 1], [486, 530, 288, 38, 1]].forEach(function (b) { s.push('<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="6" fill="url(#brass)" stroke="#3a210a" stroke-width="3"/><rect x="' + (b[0] + 10) + '" y="' + (b[1] + 8) + '" width="' + (b[2] - 20) + '" height="5" fill="#ffeab0" opacity=".6"/>'); });
  [506, 754].forEach(function (x) { s.push('<rect x="' + (x - 6) + '" y="130" width="12" height="400" fill="url(#brass)" stroke="#3a210a" stroke-width="2"/>'); for (var k = 0; k < 7; k++) s.push('<rect x="' + (x - 9) + '" y="' + (150 + k * 55) + '" width="18" height="8" rx="3" fill="#e0a850" stroke="#3a210a" stroke-width="1.5"/>'); });
  s.push('<circle cx="' + cx + '" cy="82" r="14" fill="url(#brass)" stroke="#3a210a" stroke-width="3"/>');
  // dunas medias y primer plano
  s.push('<path d="' + dune(640, 30, 20, -900, 2200, 3.4) + '" fill="#2a0f1c"/><path d="' + ridge(640, 30, 20, -900, 2200, 3.4) + '" fill="none" stroke="#ff9a48" stroke-width="3" opacity=".55"/>');
  s.push('<path d="' + dune(715, 24, 20, -900, 2200, 5) + '" fill="#160812"/><path d="' + ridge(715, 24, 20, -900, 2200, 5) + '" fill="none" stroke="#ff8a3a" stroke-width="3" opacity=".7"/>');
  // héroes (siluetas a contraluz)
  var rim = '#ff9a48';
  function hero(x, y, k, body) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')" fill="#0b0610" stroke="' + rim + '" stroke-width="2.2" stroke-linejoin="round">' + body + '</g>'; }
  var warrior = '<path d="M0 -183 q-14 0 -14 14 q0 12 14 16 q14 -4 14 -16 q0 -14 -14 -14Z"/><path d="M-2 -183 q-6 -26 20 -22 q-14 4 -10 22Z"/><path d="M-38 -148 q38 -20 76 0 l-6 26 l-64 0Z"/><path d="M-26 -124 l52 0 l6 66 l-64 0Z"/><path d="M-28 -60 l26 0 l-2 60 l-20 0Z"/><path d="M2 -60 l26 0 l-4 60 l-20 0Z"/><path d="M22 -146 q64 22 58 146 q-22 -64 -56 -84Z"/><path d="M-70 -134 q-10 46 12 82 q30 -16 28 -82Z"/><path d="M40 -116 l6 0 l0 112 l-6 0Z"/><path d="M26 -120 l34 0 l0 8 l-34 0Z"/><circle cx="43" cy="-126" r="6"/>';
  var archer = '<path d="M0 -176 q-22 4 -24 30 l8 12 l32 0 l8 -12 q-2 -26 -24 -30Z"/><path d="M-22 -134 l44 0 l22 140 l-88 0Z"/><path d="M-26 -120 q80 -30 90 40 q-30 -10 -68 -4Z"/><path d="M40 -190 q40 80 0 180" fill="none" stroke="#0b0610" stroke-width="5"/><path d="M40 -190 q40 80 0 180" fill="none" stroke="' + rim + '" stroke-width="1.5"/><path d="M40 -190 L40 -10" fill="none" stroke="#ffcf9a" stroke-width="1"/><path d="M-62 -128 q30 -18 76 0 l0 10 q-40 -16 -76 0Z"/>';
  var mage = '<path d="M0 -204 l-22 52 l44 0Z"/><path d="M-30 -152 l60 0 l-8 0 l0 12 l-44 0Z"/><path d="M-20 -140 l40 0 l30 146 l-100 0Z"/><path d="M-4 -140 q60 20 84 90 q-40 -40 -80 -40Z"/><path d="M44 -160 l5 0 l2 170 l-9 0Z"/><circle cx="46" cy="-170" r="12" fill="#7fe7ff" stroke="#e8ffff"/>';
  var cleric = '<path d="M0 -178 q-20 0 -20 22 l0 12 l40 0 l0 -12 q0 -22 -20 -22Z"/><path d="M-26 -140 l52 0 l26 146 l-104 0Z"/><path d="M26 -130 q50 14 70 80 q-40 -30 -66 -34Z"/><path d="M-48 -150 l5 0 l0 156 l-9 0Z"/><circle cx="-45" cy="-166" r="13" fill="#ffe08a" stroke="#fff6d0"/><path d="M-45 -176 l0 20 M-55 -166 l20 0" stroke="#7a3d14" stroke-width="3"/>';
  var K = 1.55, HY = 752, mx = 735, cxh = 865;
  s.push('<ellipse cx="' + cx + '" cy="745" rx="400" ry="26" fill="#ff9a48" opacity=".25" filter="url(#bl12)"/>');
  s.push(hero(405, HY, K, warrior) + hero(545, HY + 4, K * 0.96, archer) + hero(mx, HY + 4, K * 1.0, mage) + hero(cxh, HY, K * 1.02, cleric));
  s.push('<circle cx="' + (mx + 46 * K) + '" cy="' + (HY + 4 - 170 * K) + '" r="46" fill="#7fe7ff" opacity=".55" filter="url(#bl12)"/><circle cx="' + (mx + 46 * K) + '" cy="' + (HY + 4 - 170 * K) + '" r="16" fill="#cffaff" opacity=".7" filter="url(#bl4)"/>');
  s.push('<circle cx="' + (cxh - 45 * K * 1.02) + '" cy="' + (HY - 166 * K * 1.02) + '" r="50" fill="#ffd060" opacity=".55" filter="url(#bl12)"/><circle cx="' + (cxh - 45 * K * 1.02) + '" cy="' + (HY - 166 * K * 1.02) + '" r="16" fill="#fff2b0" opacity=".7" filter="url(#bl4)"/>');
  s.push('<path d="' + dune(775, 18, 20, -900, 2200, 0.5) + '" fill="#0a040c"/><path d="' + ridge(775, 18, 20, -900, 2200, 0.5) + '" fill="none" stroke="#c9602a" stroke-width="2.5" opacity=".6"/>');
  // brasas y ceniza
  for (i = 0; i < 160; i++) { var ex = -250 + rnd() * 1760, ey = rnd() * 900, er = 0.8 + rnd() * 2.6, hot = rnd() < 0.55; s.push('<circle cx="' + ex.toFixed(0) + '" cy="' + ey.toFixed(0) + '" r="' + er.toFixed(1) + '" fill="' + (hot ? '#ffb050' : '#cfc0b8') + '" opacity="' + (hot ? 0.5 + rnd() * 0.5 : 0.2 + rnd() * 0.3).toFixed(2) + '"' + (er > 2.2 ? ' filter="url(#bl1)"' : '') + '/>'); }
  // título
  var T = 'font-family="Cardo,Crimson Text,Georgia,serif" font-weight="700" text-anchor="middle"';
  s.push('<text x="' + cx + '" y="898" ' + T + ' font-size="104" letter-spacing="7" fill="#ff7a28" opacity=".55" filter="url(#bl12)">' + TITLE + '</text>');
  s.push('<text x="' + cx + '" y="898" ' + T + ' font-size="104" letter-spacing="7" fill="#1a0a06" stroke="#1a0a06" stroke-width="14" stroke-linejoin="round">' + TITLE + '</text>');
  s.push('<text x="' + cx + '" y="898" ' + T + ' font-size="104" letter-spacing="7" fill="url(#gold)" stroke="#5a2c0e" stroke-width="2">' + TITLE + '</text>');
  s.push('<text x="' + cx + '" y="898" ' + T + ' font-size="104" letter-spacing="7" fill="none" stroke="#fff3c0" stroke-width="1" opacity=".55" transform="translate(0 -2)">' + TITLE + '</text>');
  s.push('<line x1="70" y1="958" x2="190" y2="958" stroke="#e9b860" stroke-width="2" opacity=".8"/><line x1="1070" y1="958" x2="1190" y2="958" stroke="#e9b860" stroke-width="2" opacity=".8"/><path d="M206 958 l10-8 l10 8 l-10 8Z M1034 958 l10-8 l10 8 l-10 8Z" fill="#e9b860"/>');
  s.push('<text x="' + cx + '" y="968" ' + T + ' font-size="29" letter-spacing="6" fill="#f3d79a" font-weight="400">' + SUB + '</text>');
  s.push('<rect x="-900" y="-900" width="3200" height="4200" fill="url(#vig)"/></svg>');
  return s.join('');
}
fs.writeFileSync(out + '/portada' + SUF + '.svg', scene(1260, 1000, 0, 0));
fs.writeFileSync(out + '/banner' + SUF + '.svg', scene(1920, 1080, -330, -40));
fs.writeFileSync(out + '/vertical' + SUF + '.svg', scene(1260, 2240, 0, -560));
