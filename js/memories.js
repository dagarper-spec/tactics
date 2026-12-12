// Recuerdos y finales: escenas (TT.Cine) que se desbloquean al morir, reacciones de los NPC y final del acto 1. Datos + lógica de guion.
window.TT = window.TT || {};
(function () {
  var M = TT.Memories = {}; TT.CINE_OFF = true;                       // escenas post-batalla desactivadas (se retomarán): poner false para reactivarlas
  var DARK = '#0c0a18,#2a2540', RED = '#1a0a0e,#4a1c26', WARM = '#1a120a,#4a3418', COLD = '#080e1a,#1c3550';
  function F(k, v) { return TT.Save.flag(k, v); }

  // Un recuerdo por muerte (la 1.ª muerte = recuerdo 1...). Después de los 6 solo se muestra la escena de caída.
  var MEM = [
    [{ bg: RED, who: ['warrior'], s: 'Al despertar, la armadura de mi padre aún late, como si tuviera corazón.' },
     { bg: RED, who: ['warrior'], name: 'Tom', s: 'No es mi pulso. Es suyo... o de algo que él dejó dentro.' }],
    [{ bg: WARM, who: ['warrior', 'herrero'], name: 'Joseph', s: 'Déjame ver ese acero, muchacho... Esto no salió de mi fragua.' },
     { bg: WARM, who: ['warrior', 'herrero'], name: 'Joseph', s: 'Lo forjaron para cerrar un pacto. Tu padre sabía lo que hacía.' }],
    [{ bg: WARM, who: ['posadera'], name: 'Ann', s: 'Tu padre se sentaba en esa mesa, la noche antes de partir.' },
     { bg: WARM, who: ['posadera', 'warrior'], name: 'Ann', s: 'Dijo que volvería. Por ti, Tom. Siempre por ti.' }],
    [{ bg: DARK, who: ['archer', 'mage', 'cleric'], name: 'John', s: 'Esta no es la primera vez que nos vemos, ¿verdad?' },
     { bg: DARK, who: ['archer', 'mage', 'cleric'], name: 'Martha', s: 'Tengo recuerdos de un camino que aún no hemos recorrido. Y de ti, cayendo.' }],
    [{ bg: COLD, who: ['warrior'], s: 'Lo recuerdo todo: mi padre selló un pacto en el paso.' },
     { bg: COLD, who: ['warrior'], s: 'Su hijo no moriría de verdad. A cambio, la aldea quedaría atrapada mientras el paso siguiera cerrado.' }],
    [{ bg: RED, who: ['captain'], s: 'El jefe del paso lleva una armadura gemela de la mía.' },
     { bg: RED, who: ['warrior', 'captain'], name: 'Tom', s: 'Es mi padre. Atado al mismo pacto. Tengo que llegar hasta él.' }]
  ];

  // Escena al caer en la run: el amuleto, el resumen y, si toca, el recuerdo nuevo.
  M.wake = function (res, done) {
    var fr = [{ bg: DARK, who: ['warrior'], flash: true, s: 'El amuleto brilla y todo se vuelve blanco. Caes en el piso ' + res.floor + '; conservas todo lo que llevas.' }];
    if (res.memory && MEM[res.memory - 1]) fr = fr.concat(MEM[res.memory - 1]);
    TT.Cine.play(fr, done);
  };

  // Final del acto 1: el jefe del paso cae.
  M.finale = function (done) {
    TT.Cine.play([
      { bg: RED, who: ['warrior', 'captain'], s: 'Tom y el jefe del paso cruzan sus armas por última vez.' },
      { bg: COLD, who: ['warrior'], s: 'El jefe baja la espada. La armadura que late en el pecho de Tom se queda quieta.' },
      { bg: COLD, who: ['captain'], name: 'Padre', s: 'Perdóname, hijo. Era la única forma de que volvieras. El pacto se rompe y el amuleto se apaga.' },
      { bg: WARM, who: ['warrior', 'herrero', 'posadera'], s: 'Al amanecer, la aldea respira. Pero el rey sigue más allá del paso... Esto es solo el principio.' }
    ], done);
  };

  M.count = MEM.length;
})();
// FIN DE ARCHIVO
