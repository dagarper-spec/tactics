// Teaser de ~30 s (arte + texto + música del juego). Uso: node marketing/trailer.js <dir_trabajo> [fps]
// Genera <dir>/frames/f%04d.png y <dir>/teaser.mp4 con ffmpeg. Requiere playwright y ffmpeg.
var fs = require('fs'), path = require('path'), cp = require('child_process'), { chromium } = require('playwright');
var dir = path.resolve(process.argv[2] || '.'), FPS = +process.argv[3] || 24, DUR = 30, W = 1280, H = 720, root = path.resolve(__dirname, '..');
var banner = fs.readFileSync(dir + '/banner-en.svg', 'utf8').replace(/width="1920" height="1080"/, 'width="1920" height="1080" style="display:block"');
var html = '<body style="margin:0;background:#000;width:' + W + 'px;height:' + H + 'px;overflow:hidden;position:relative;font-family:Cardo,Georgia,serif">' +
  '<div id="s1" style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0">' + banner + '</div>' +
  '<div id="home" style="position:absolute;left:0;top:0;width:' + W + 'px;height:' + H + 'px;opacity:0"></div>' +
  '<canvas id="cv" width="' + W + '" height="' + H + '" style="position:absolute;left:0;top:0"></canvas>' +
  '<div id="vig" style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 55%,rgba(0,0,0,.7))"></div>' +
  '<div id="tx" style="position:absolute;left:0;right:0;position:absolute;top:38%;text-align:center;color:#ffe9b8;font-size:50px;line-height:1.15;letter-spacing:.05em;text-shadow:0 0 24px rgba(255,150,60,.9),0 3px 6px #000;opacity:0;padding:0 8%"></div>' +
  '<div id="tt" style="position:absolute;inset:0;opacity:0;background:#0a040c"><div style="position:absolute;left:0;right:0;top:27%;text-align:center;font-weight:700;font-size:118px;letter-spacing:.07em;background:linear-gradient(#fff6cf,#f1b24a 50%,#c97a2a);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 0 22px rgba(255,120,40,.8)) drop-shadow(0 5px 6px #000)">ASH AND SAND</div><div style="position:absolute;left:0;right:0;top:55%;text-align:center;color:#f3d79a;font-size:30px;letter-spacing:.3em">TURN-BASED TACTICS · ROGUELIKE</div><div id="cta" style="position:absolute;left:0;right:0;top:72%;text-align:center;color:#fff;font-size:36px;letter-spacing:.12em;text-shadow:0 0 14px rgba(255,170,70,.9)">PLAY FREE ON ITCH.IO</div></div>' +
  '<div style="position:absolute;left:0;right:0;top:0;height:42px;background:#000"></div><div style="position:absolute;left:0;right:0;bottom:0;height:42px;background:#000"></div>' +
  '<div id="fade" style="position:absolute;inset:0;background:#000;opacity:1"></div></body>';
var BEATS = [[1.0, 5.8, 'The sand<br>never stops.', 'left:5%;width:32%;text-align:left;top:34%'], [8.0, 13.2, 'A village vanished.<br>A tower keeps its secret.', 'left:0;width:100%;text-align:center;top:16%'], [15.0, 20.8, 'Four heroes.<br>One last run.', 'left:64%;width:32%;text-align:left;top:36%']];
(async function () {
  fs.mkdirSync(dir + '/frames', { recursive: true });
  var b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.addScriptTag({ path: root + '/js/titlebg.js' });
  await p.evaluate(function () { window.TT = window.TT || {}; TT.TitleBG.build(); document.querySelectorAll('#tbg,#tbe').forEach(function (e) { e.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%'; }); document.querySelector('#tbe').remove(); });
  await p.evaluate(function (BEATS) {
    var cv = document.getElementById('cv'), cx = cv.getContext('2d'), P = [], i, sd = 5; function r() { sd = sd * 16807 % 2147483647; return sd / 2147483647; }
    for (i = 0; i < 90; i++) P.push({ x: r(), y: r(), v: 0.03 + r() * 0.08, s: 0.8 + r() * 2.6, p: r() * 6 });
    function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
    window.render = function (t) {
      var s1 = document.getElementById('s1'), hm = document.getElementById('home'), tt = document.getElementById('tt'), tx = document.getElementById('tx'), fd = document.getElementById('fade');
      var sc = 1, ox = 0, oy = 0;
      if (t < 7.5) { sc = 0.667 * (1 + 0.1 * t / 7.5); ox = 640 - 960 * sc; oy = 360 - 560 * sc; s1.style.opacity = 1; hm.style.opacity = 0; }
      else if (t < 14.5) { s1.style.opacity = 0; hm.style.opacity = ease((t - 7.2) / 0.6); hm.style.transform = 'translateX(' + (-40 + (t - 7.5) * 12) + 'px) scale(1.12)'; }
      else if (t < 22.2) { var u = (t - 14.5) / 7.7; hm.style.opacity = 1 - ease((t - 14.5) / 0.6); s1.style.opacity = ease((t - 14.3) / 0.6); sc = 0.67 + 1.55 * ease(u); var hx = 960, hy = 370; ox = 640 - hx * sc; oy = 360 - hy * sc; }
      else { s1.style.opacity = 0; hm.style.opacity = 0; }
      s1.style.transform = 'translate(' + ox + 'px,' + oy + 'px) scale(' + sc + ')';
      tt.style.opacity = ease((t - 22.2) / 0.9);
      document.getElementById('cta').style.opacity = ease((t - 25.2) / 0.8);
      var txt = '', a = 0; BEATS.forEach(function (b) { if (t >= b[0] && t <= b[1] && b[2]) { txt = b[2]; tx.style.cssText = tx.style.cssText.replace(/(left|width|text-align|top):[^;]*;?/g, '') + ';' + b[3]; a = Math.min(ease((t - b[0]) / 0.9), ease((b[1] - t) / 0.9)); } });
      tx.innerHTML = txt; tx.style.opacity = a;
      fd.style.opacity = t < 0.8 ? 1 - ease(t / 0.8) : t > 28.6 ? ease((t - 28.6) / 1.4) : 0;
      cx.clearRect(0, 0, 1280, 720);
      P.forEach(function (q) { var y = ((q.y - q.v * t) % 1 + 1) % 1, x = q.x + Math.sin(q.p + t * 0.8) * 0.015, hot = q.s > 1.6; cx.fillStyle = 'rgba(255,' + (140 + (q.s * 25 | 0)) + ',70,' + (0.35 + 0.35 * Math.sin(q.p + t * 3)) + ')'; cx.beginPath(); cx.arc(x * 1280, y * 720, q.s, 0, 6.3); cx.fill(); });
    };
  }, BEATS);
  var N = DUR * FPS; for (var f = 0; f < N; f++) { await p.evaluate(function (t) { window.render(t); }, f / FPS); await p.screenshot({ path: dir + '/frames/f' + String(f + 1).padStart(4, '0') + '.png' }); }
  await b.close();
  var mus = root + '/audio/music_battle.mp3';
  cp.execSync('ffmpeg -v error -y -framerate ' + FPS + ' -i ' + dir + '/frames/f%04d.png -ss 2 -t ' + DUR + ' -i ' + mus + ' -af "afade=t=in:d=1.5,afade=t=out:st=27.5:d=2.5,volume=0.9" -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest ' + dir + '/teaser.mp4', { stdio: 'inherit' });
  console.log('listo', dir + '/teaser.mp4');
})();
