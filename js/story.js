// Historia: guion de las escenas de diálogo como datos + progreso (hechos guardados en TT.Save.flag). Las escenas se muestran con TT.VN (js/vn.js).
// Guion: SCRIPT[escena] = [['Quién', 'texto'], ...]. De momento solo está la herrería (texto provisional «xxxxxx»); el resto de la historia se reescribirá.
window.TT = window.TT || {};
(function () {
  var Sy = TT.Story = {};

  var SCRIPT = {
    forge: [['Joseph', 'Has vuelto a intentarlo, ¿verdad? Tienes arena hasta en las orejas.'], ['Tom', 'Sí, Joseph. Necesito algo nuevo con lo que poder vencer. Siempre que caigo acabo aquí.'],
      ['Joseph', 'Es muy difícil llegar a la torre. Hay muchos peligros antes de subir, y más si vas solo y sin armadura.'],
      ['Joseph', 'Toma, la armadura de tu padre, limpia y ajustada. Y este amuleto: si caes en la batalla, empezarás de nuevo al inicio de la zona, no desde cero.'], ['Tom', 'Gracias, Joseph. Con esto llegaré más lejos.'],
      ['Joseph', 'Cada batalla que ganes te dará EXP y monedas. Con la EXP subes de nivel, y con las monedas puedo venderte armas o mejorarlas aquí en la fragua.'],
      ['Joseph', 'Ah… y pásate por la taberna de Ann. Tiene cosas que contarte.'], ['Joseph', '¡Mucha suerte, Tom!']],
    tavern: [['Ann', 'Siéntate antes de caerte, Tom. Joseph ya me ha dicho que vuelves a subir.'], ['Tom', 'Sí, Ann. He vuelto a caer. Cada vez llego un poco más lejos, pero el reloj de Malakor siempre gana.'],
      ['Ann', 'Malakor guarda cada alma en su arena, pero tu hermano David sigue ahí dentro. Mientras tú lo intentes, David no está perdido.'], ['Tom', 'A veces pienso que no soy suficiente. Cada vez que caigo, David se queda un poco más solo.'],
      ['Ann', 'No te rindas, Tom. Sigue intentándolo y llegarás a recuperar a tu hermano. Toma una poción y un explosivo, invita la casa: úsalos cuando el combate se ponga feo.'], ['Tom', 'Gracias, Ann. No sé qué haría sin este pueblo.'],
      ['Ann', 'Y no subas solo. Escoge un compañero de los que beben aquí: con alguien a tu lado la aventura será mucho más fácil.'], ['Tom', 'Lo haré. Rescataré a David, aunque tenga que intentarlo mil veces.']]
  };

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

  // Lista de escenas para el módulo de pruebas (cada una: id, nombre, play(done)). Añadir aquí las nuevas escenas.
  Sy.scenes = [
    { id: 'intro', name: 'Clip inicial', play: function (done) { if (TT.Intro && TT.Intro.available()) TT.Intro.play(done); else done(); } },
    { id: 'tavern', name: 'Taberna (Tom y Ann)', play: function (done) { TT.VN.play('tavern', SCRIPT.tavern, done); } },
    { id: 'forge', name: 'Herrería (Tom y Joseph)', play: function (done) { TT.VN.play('forge', SCRIPT.forge, done); } }
  ];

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
