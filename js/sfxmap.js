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
  var base = A.play;
  A.play = function (name, vol) { var al = ALIAS[name]; base.call(A, al ? al[Math.floor(Math.random() * al.length)] : name, vol); };
  // Suena al lanzar la habilidad; dl = retardo de su animación (el sonido sale a mitad, cuando se suelta el golpe o el disparo).
  A.skillSfx = function (id, dl) {
    var l = SK[id]; if (!l) return;
    setTimeout(function () { l.forEach(function (e, i) { setTimeout(function () { A.play(e[0], e[1]); }, i * 70); }); }, Math.min((dl || 0) * 500, 350));
  };
})();
// FIN DE ARCHIVO
