// Historia: guion de las escenas de diálogo como datos + progreso (hechos guardados en TT.Save.flag). Las escenas se muestran con TT.VN (js/vn.js).
// Guion: SCRIPT[escena] = [['Quién', 'texto'], ...]. De momento solo está la herrería (texto provisional «xxxxxx»); el resto de la historia se reescribirá.
window.TT = window.TT || {};
(function () {
  var Sy = TT.Story = {};

  var SCRIPT = Object.assign({}, TT.StoryLevels || {}, {
    forge: [['Joseph', 'Has vuelto a intentarlo, ¿verdad? Tienes arena hasta en las orejas.'], ['Tom', 'Sí, Joseph. Necesito algo nuevo con lo que poder vencer. Siempre que caigo acabo aquí.'],
      ['Joseph', 'Es muy difícil llegar a la torre. Hay muchos peligros antes de subir, y más si vas solo y sin armadura.'],
      ['Joseph', 'Toma, la armadura de tu padre, limpia y ajustada. Y este amuleto: si caes en la batalla, empezarás de nuevo al inicio de la zona, no desde cero.'], ['Tom', 'Gracias, Joseph. Con esto llegaré más lejos.'],
      ['Joseph', 'Cada batalla que ganes te dará EXP y monedas. Con la EXP subes de nivel, y las monedas las puedes gastar en las cabañas y en las hogueras que encontrarás por el camino.'],
      ['Joseph', 'Ah… y pásate por la taberna de Ann. Tiene cosas que contarte.'], ['Joseph', '¡Mucha suerte, Tom!']],
    forest1: [['Ann', 'Aquí termina el pueblo, Tom. Desde este punto el camino es solo vuestro.'], ['Ann', 'Y tú, cuida de él, ¿vale? Tiene más valor que sentido común.'],
      ['Tom', 'Volveré con David, Ann. Esta vez llegaré a la torre.'], ['Ann', 'Que el reloj no te robe la esperanza. Os guardaré la mesa más caliente de la taberna.'],
      ['John', '¡Eh, vosotros! ¿Vais hacia el bosque?'], ['Tom', 'Hacia la torre del reloj. ¿Quién eres?'],
      ['John', 'Me llamo John. Cazo por esta zona, y llevo semanas viendo humo y sombras que no son del bosque.'], ['Tom', 'Entonces conoces el camino.'],
      ['John', 'Conozco sus peligros. Y no suelo viajar con extraños, menos aún hacia Malakor.'], ['Ann', 'Tom no es un extraño. Es de los que no se rinden: lleva meses intentándolo.'],
      ['John', 'Mmm… Un arquero solo dura poco en estos árboles. Pero un grupo sin arquero no pasa del primer recodo.'], ['John', 'Está bien. Iré con vosotros, al menos mientras el camino lo permita.'],
      ['Tom', 'Con tres es mucho más fácil que con dos. Bienvenido, John.'], ['Ann', 'Id con cuidado. ¡Y volved a comer!']],
    tracks: [['John', 'Alto. Mira el barro, Tom.'], ['Tom', 'Huellas… grandes y muy pesadas.'], ['John', 'Botas con clavos y una raya de hacha arrastrada. Orcos, y no uno solo: una partida entera.'],
      ['Tom', '¿Aquí? Los orcos nunca bajaban hasta este camino.'], ['John', 'Algo los empuja hacia el sur. Y las de en medio son más hondas: alguien muy grande los dirige.'],
      ['John', 'Las huellas siguen camino adelante. Tienen un día, no más.'], ['Tom', 'Entonces el siguiente camino no es seguro.'],
      ['John', 'Ni de lejos. Habrá emboscadas y no podremos confiar en el bosque.'], ['Tom', 'Primero hay que cruzar el paso. Su capitán nos espera.'],
      ['John', 'Pues arco listo y cabeza fría. Después del paso, los orcos.'], ['Tom', 'Vamos. No pienso rendirme ahora.']],
    clock: [['John', 'Cayó. Respira, Tom, ya está.'], ['Tom', 'Un cabecilla bandido más, de los que Malakor paga… Pero ¿qué es eso que brilla entre sus cosas?'],
      ['John', 'Un reloj de arena. Está roto… y mira, la arena no cae: se queda en el aire.'], ['', 'Un susurro sale del cristal roto, como si viniera desde muy muy lejos.'],
      ['Voz', 'Tom…'], ['Tom', 'Esa voz… ¡David!'], ['John', '¿Tu hermano? ¿Está ahí dentro?'], ['Voz', 'Tom… sigo aquí… no tardes…'],
      ['Tom', 'Aguanta, David. Voy a por ti.'], ['', 'El cristal se deshace en arena y la voz se apaga.'],
      ['John', 'No sé qué es esto, pero tu hermano está vivo. Eso lo cambia todo.'], ['Tom', 'Entonces no hay vuelta atrás. Vamos al siguiente camino.']],
    tavern: [['Ann', 'Siéntate antes de caerte, Tom. Joseph ya me ha dicho que vuelves a subir.'], ['Tom', 'Sí, Ann. He vuelto a caer. Cada vez llego un poco más lejos, pero el reloj de Malakor siempre gana.'],
      ['Ann', 'Malakor guarda cada alma en su arena, pero tu hermano David sigue ahí dentro. Mientras tú lo intentes, David no está perdido.'], ['Tom', 'A veces pienso que no soy suficiente. Cada vez que caigo, David se queda un poco más solo.'],
      ['Ann', 'No te rindas, Tom. Sigue intentándolo y llegarás a recuperar a tu hermano. Toma una poción y un explosivo, invita la casa: úsalos cuando el combate se ponga feo.'], ['Tom', 'Gracias, Ann. No sé qué haría sin ti ni sin este pueblo.'],
      ['Ann', 'Y no subas solo. Escoge un compañero de los que beben aquí: con alguien a tu lado la aventura será mucho más fácil.'], ['Tom', 'Lo haré. Rescataré a David, aunque tenga que intentarlo mil veces.']]
  });

  function F(k, v) { return TT.Save.flag(k, v); }
  function go(enc) { TT.Scenes.go('battle', { enc: enc, story: true }); }

  // Texto de objetivo actual (se muestra bajo el nombre de la zona).
  Sy.goal = function () {
    var up = TT.EqKit && TT.EqKit.pending() ? ' · Tienes mejoras pendientes en tu casa.' : '';
    if (!F('armor')) return 'Objetivo: entra en la herrería.' + up;
    if (!TT.Run.active()) return 'Objetivo: elige un compañero en la taberna.' + up;
    return 'Objetivo: sal del pueblo por el sur.' + up;
  };

  // Al entrar en una zona. Tras la Escena Cero Tom ya está en el pueblo: no hay más introducción.
  Sy.enter = function (id, done) { if (done) done(); };

  // Hablar con un NPC: true si el guion se encarga (si no, se usa su frase de siempre, el menú o la tienda).
  // La primera vez, el herrero (Joseph) tiene la escena de la herrería (al acabar Tom se pone la armadura y recibe el amuleto) y la tabernera (Ann) la de la taberna.
  function gift() { var m = TT.Save.data.meta; m.cons = m.cons || {}; m.cons.potion = (m.cons.potion || 0) + 1; m.cons.bomb = (m.cons.bomb || 0) + 1; TT.Save.commit(); }
  Sy.talk = function (n, done, dress) {
    if (n.id === 'herrero' && !F('armor')) {
      F('armor', 1); F('amulet', 1);
      TT.VN.play('forge', SCRIPT.forge, function () { dress(); if (done) done(); });
      return true;
    }
    if (n.id === 'tabernera' && !F('tavern')) {                      // primera vez que se toca la taberna: Tom y Ann
      F('tavern', 1);
      TT.VN.play('tavern', SCRIPT.tavern, function () { gift(); if (done) done(); });   // Ann regala una poción y un explosivo
      return true;
    }
    return false;
  };

  // Al abrir el mapa de una run en el nivel 1: John se une al grupo (la primera vez, con su escena). done() al terminar.
  Sy.runStart = function (done) {
    var r = TT.Run.cur && TT.Run.cur(); done = done || function () {};
    if (!r || (r.level || 'forest') !== 'forest' || r.floor !== 0 || r.node || r.party.indexOf('archer') >= 0) return done();
    var join = function () { TT.Run.recruit('archer'); done(); };
    if (!F('sForest1')) { F('sForest1', 1); TT.VN.play('forest1', SCRIPT.forest1, join); } else join();
  };
  // Escena previa al jefe del nivel (la primera vez). Devuelve true si empieza una escena (done se llama al acabar).
  // Escenas por nivel: antes del jefe (BI) y tras el jefe (AB). Cada una se ve una sola vez (flag 's'+id). Tras la torre: 'malakor1' antes de Malakor y 'ending' al vencerle.
  var BI = { forest: 'tracks', road2: 'orcs', grave: 'graves', cavern: 'cavern', tower: 'tower' }, AB = { forest: 'clock', road2: 'gorthak', grave: 'valdrek', cavern: 'ghostend' };
  function once(id, done) { var old = { tracks: 'sTracks', clock: 'sClock' }[id]; if (!SCRIPT[id] || F('s_' + (id.indexOf('fourth') === 0 ? 'fourth' : id)) || (old && F(old))) return false; F('s_' + (id.indexOf('fourth') === 0 ? 'fourth' : id), 1); TT.VN.play(id, SCRIPT[id], done); return true; }
  // Escena previa al jefe del nivel (la primera vez). Devuelve true si empieza una escena (done se llama al acabar).
  Sy.bossIntro = function (level, done) { return once(BI[level || 'forest'], done); };
  // Escena tras vencer al jefe del nivel (la primera vez). En la torre: 'malakor1' tras el coloso y 'ending' tras Malakor (run.flags.malakor = 'fighting' mientras se le combate).
  Sy.afterBoss = function (level, done) {
    level = level || 'forest';
    if (level === 'tower') { var r = TT.Run.cur && TT.Run.cur(); var fin = !!(r && r.flags && r.flags.malakor === 'fighting'); return once(fin ? 'ending' : 'malakor1', fin && TT.Ending ? function () { TT.Ending.play(done); } : done); }
    return once(AB[level], done);
  };

  // Al unirse el cuarto héroe (Helen o Martha, en una cabaña): escena de bienvenida la primera vez. Devuelve true si empieza una escena.
  Sy.fourth = function (id, done) { var r = TT.Run.cur && TT.Run.cur(); return !!(r && r.party.length >= 4) && once(id === 'mage' ? 'fourthM' : 'fourthC', done); };

  // Escena de hoguera al descansar (la siguiente sin ver, según quién viaje en el grupo). Devuelve true si empieza una escena.
  Sy.camp = function (done) { var id = TT.StoryCamp && TT.StoryCamp.pick(function (k) { return F('s_' + k); }); return id ? once(id, done) : false; };

  // Lista de escenas para el módulo de pruebas (cada una: id, nombre, play(done)). Añadir aquí las nuevas escenas.
  Sy.scenes = [
    { id: 'intro', name: 'Clip inicial', play: function (done) { if (TT.Intro && TT.Intro.available()) TT.Intro.play(done); else done(); } },
    { id: 'tavern', name: 'Taberna (Tom y Ann)', play: function (done) { TT.VN.play('tavern', SCRIPT.tavern, done); } },
    { id: 'forest1', name: 'Bosque: despedida y John', play: function (done) { TT.VN.play('forest1', SCRIPT.forest1, done); } },
    { id: 'tracks', name: 'Bosque: huellas de orco', play: function (done) { TT.VN.play('tracks', SCRIPT.tracks, done); } },
    { id: 'clock', name: 'Bosque: el reloj roto', play: function (done) { TT.VN.play('clock', SCRIPT.clock, done); } },
    { id: 'orcs', name: 'Orcos: el campamento', play: function (done) { TT.VN.play('orcs', SCRIPT.orcs, done); } },
    { id: 'gorthak', name: 'Orcos: tras Gorthak', play: function (done) { TT.VN.play('gorthak', SCRIPT.gorthak, done); } },
    { id: 'graves', name: 'Cementerio: la niebla', play: function (done) { TT.VN.play('graves', SCRIPT.graves, done); } },
    { id: 'valdrek', name: 'Cementerio: tras Valdrek', play: function (done) { TT.VN.play('valdrek', SCRIPT.valdrek, done); } },
    { id: 'cavern', name: 'Cueva: los espectros', play: function (done) { TT.VN.play('cavern', SCRIPT.cavern, done); } },
    { id: 'ghostend', name: 'Cueva: el hijo de Malakor', play: function (done) { TT.VN.play('ghostend', SCRIPT.ghostend, done); } },
    { id: 'tower', name: 'Torre: la puerta', play: function (done) { TT.VN.play('tower', SCRIPT.tower, done); } },
    { id: 'malakor1', name: 'Torre: Malakor', play: function (done) { TT.VN.play('malakor1', SCRIPT.malakor1, done); } },
    { id: 'ending', name: 'Final: David vuelve', play: function (done) { TT.VN.play('ending', SCRIPT.ending, done); } },
    { id: 'fourthM', name: 'Helen se une', play: function (done) { TT.VN.play('fourthM', SCRIPT.fourthM, done); } },
    { id: 'fourthC', name: 'Martha se une', play: function (done) { TT.VN.play('fourthC', SCRIPT.fourthC, done); } },
    { id: 'forge', name: 'Herrería (Tom y Joseph)', play: function (done) { TT.VN.play('forge', SCRIPT.forge, done); } }
  ];
  Sy.scenes.push({ id: 'endclip', name: 'Clip final', play: function (done) { if (TT.Ending) TT.Ending.play(done); else done(); } });
  ['camp1', 'camp2', 'camp3', 'camp4', 'camp5'].forEach(function (id) { Sy.scenes.push({ id: id, name: 'Hoguera ' + id.slice(4), play: function (done) { TT.VN.play(id, SCRIPT[id], done); } }); });

  // Objetos de la casa: de momento sin texto.
  Sy.spot = function (id, done, dress) { if (done) done(); };

  // Salida del pueblo: devuelve un mensaje si aún no se puede; si no, abre el mapa de la run.
  Sy.exit = function () {
    if (!F('armor')) return 'Aún no estoy listo. Debería pasar por la herrería.';
    if (!TT.Run.active()) return 'Antes de partir debería elegir un compañero en la taberna.';
    TT.Scenes.go('map'); return null;
  };

  // Elegir compañero de la run al hablar con un compañero en la taberna.
  Sy.recruitMenu = function (n, done) {
    var cur = TT.Run.active() ? TT.Run.cur().party[1] : null;
    TT.Menu.show({ title: n.name, html: '<p>' + n.line + '</p><p class="dim">' + n.role + '</p>' + TT.Menu.card(n.recruit) + (cur ? '<p class="dim">Compañero elegido: ' + TT.Party.get(cur).name + '</p>' : ''),
      buttons: [{ label: cur === n.recruit ? 'Ya viaja contigo' : 'Viajar con ' + n.name, main: cur !== n.recruit, fn: function () { TT.Run.begin(n.recruit); if (done) done(); } }, { label: 'Cerrar', fn: function () { if (done) done(); } }] });
  };

  // Botón del panel de fin de batalla (Continuar / Reintentar) en las batallas de historia antiguas.
  Sy.after = function (enc, win) {
    document.getElementById('end').hidden = true;
    if (!win) return go(enc);
    if (enc === 'ambush1') { F('b1', 1); go('ambush2'); }
    else { F(enc === 'ambush2' ? 'b2' : 'river', 1); TT.Scenes.go('area', { id: 'village', spawn: 'x' }); }
  };
})();
// FIN DE ARCHIVO
