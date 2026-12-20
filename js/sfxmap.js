// Efectos extra (Kenney, CC0): variantes al azar por nombre lógico y sonidos por habilidad. Solo audio; si falta un archivo no suena.
window.TT = window.TT || {};
(function () {
  var A = TT.Audio; if (!A) return;
  var ALIAS = {"arrow":["k_arrow1","k_arrow2","k_arrow3"],"bolt":["k_bolt1","k_bolt2"],"boom":["k_boom1","k_boom2","k_boom3"],"rumble":["k_rumble1","k_rumble2","k_rumble3"],"potion":["k_potion1","k_potion2","k_potion3","k_potion4"],"revive":["k_revive1"],"summon":["k_summon1","k_summon2","k_summon3"],"bell":["k_bell1","k_bell2","k_bell3"],"slice":["k_slice1","k_slice2"],"chop":["k_chop1"],"mining":["k_mining1","k_mining2","k_mining3"],"plate":["k_plate1","k_plate2","k_plate3"],"zap":["k_zap1","k_zap2","k_zap3","k_zap4"],"coin":["k_coin1","k_coin2"],"door_open":["k_door_open1","k_door_open2"],"door_close":["k_door_close1","k_door_close2","k_door_close3","k_door_close4"],"hit_light":["k_hit_light1","k_hit_light2","k_hit_light3"]};
  var SK = {                                   // habilidad -> [[sonido, volumen]...]
    shot: [['arrow', 0.8]], aimed: [['arrow', 0.9]], rain: [['arrow', 0.8]], arrow: [['arrow', 0.8]], bonearrow: [['arrow', 0.7]], ghostarrow: [['arrow', 0.5], ['zap', 0.25]],
    bolt: [['bolt', 0.9]], bomb: [['boom', 1], ['rumble', 0.9]], potion: [['potion', 0.9]], elixir: [['revive', 0.9], ['potion', 0.6]],
    kingcut: [['slice', 0.9]], soulwail: [['bell', 0.6], ['zap', 0.35]], titanhammer: [['mining', 1], ['plate', 0.8]], quake: [['plate', 1], ['rumble', 1]],
    bandaxe: [['chop', 1], ['slice', 0.5]], knives: [['slice', 0.8], ['slice', 0.6]], ashbolt: [['zap', 0.8]], ashstorm: [['zap', 0.7], ['rumble', 0.9]]
  };
  Object.keys(ALIAS).forEach(function (k) { ALIAS[k].forEach(function (n) { if (A.NAMES.indexOf(n) < 0) A.NAMES.push(n); }); });
  // Ambiente de fondo (viento, goteo…) en bucle bajo la música, por nivel. Se carga al hacer falta; se corta al volver al pueblo o al acabar la batalla.
  var AMB = { forest: 'amb_forest', road2: 'amb_forest', grave: 'amb_grave', cavern: 'amb_cavern', tower: 'amb_tower' }, amb = null;
  A.stopAmbient = function () {
    A.ambWant = null; if (!amb || !A.ctx) { amb = null; return; }
    var c = amb, t = A.ctx.currentTime; amb = null; c.g.gain.cancelScheduledValues(t); c.g.gain.setValueAtTime(c.g.gain.value, t); c.g.gain.linearRampToValueAtTime(0, t + 0.8);
    try { c.s.stop(t + 0.85); } catch (e) {}
  };
  A.ambient = function (name, vol) {
    A.ambWant = name; A.ambVol = vol === undefined ? 0.4 : vol; if (!A.ctx || !A.enabled) return;
    if (amb && amb.n === name) return;
    var b = A.bufs[name]; if (!b) { A.load(name); return; }
    if (amb) { var o = amb; amb = null; o.g.gain.linearRampToValueAtTime(0, A.ctx.currentTime + 0.8); try { o.s.stop(A.ctx.currentTime + 0.85); } catch (e) {} }
    var s = A.ctx.createBufferSource(), g = A.ctx.createGain(); s.buffer = b; s.loop = true;
    g.gain.value = 0; g.gain.linearRampToValueAtTime(A.ambVol, A.ctx.currentTime + 1.5); s.connect(g); g.connect(A.gS); s.start(); amb = { s: s, g: g, n: name };
  };
  A.levelAmbient = function () { var r = TT.Save && TT.Save.data && TT.Save.data.run, n = r && AMB[r.level || 'forest']; if (n) A.ambient(n, 0.4); else A.stopAmbient(); };
  var pm = A.playMusic;
  A.playMusic = function (name, loop) { if (/town|victory|defeat/.test(name)) A.stopAmbient(); return pm.call(A, name, loop); };
  var base = A.play;
  A.play = function (name, vol) { var al = ALIAS[name]; base.call(A, al ? al[Math.floor(Math.random() * al.length)] : name, vol); };
  // Suena al lanzar la habilidad; dl = retardo de su animación (el sonido sale a mitad, cuando se suelta el golpe o el disparo).
  A.skillSfx = function (id, dl) {
    var l = SK[id]; if (!l) return;
    setTimeout(function () { l.forEach(function (e, i) { setTimeout(function () { A.play(e[0], e[1]); }, i * 70); }); }, Math.min((dl || 0) * 500, 350));
  };
})();
// FIN DE ARCHIVO
