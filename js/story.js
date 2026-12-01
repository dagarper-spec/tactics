// Guion del prólogo como datos + lógica de progreso (hechos guardados en TT.Save.flag). Sin dependencias de vista salvo TT.Dialog y TT.Scenes.
// Líneas: ['Quién', 'texto'] · ['', 'narración']. Hechos: intro, armor, rumor, b1, b2, river.
window.TT = window.TT || {};
(function () {
  var TYPE = { Herrero: 'herrero', David: 'warrior', Helen: 'archer', Marta: 'mage', Clara: 'cleric', Tabernera: 'posadera' };
  var Sy = TT.Story = {};

  var T = {
    intro: [['', 'Una mañana tranquila en la Aldea del Paso.'], ['David', 'Hoy es la feria de caballos, al otro lado del río. Siempre he querido verla.'],
      ['David', 'El camino no es seguro. Mi padre dejó su armadura en la herrería, creo: iré a ver al herrero.']],
    smith: [['', 'El herrero se seca las manos en el delantal y sonríe al ver a David.'], ['Herrero', 'David, hijo de mi viejo amigo. Tu padre dejó su armadura en mi fragua y me pidió que te la diera cuando la necesitaras.'],
      ['', 'David se pone la armadura de su padre.'], ['David', 'Pesa más de lo que recordaba... pero me queda bien.'],
      ['Herrero', 'Y llévate esto: un amuleto antiguo. Dicen que mientras lo lleves la muerte no será el final. Si caes tú y los tuyos, despertarás aquí, en tu casa.'],
      ['David', 'Gracias, herrero. Cuidaré de los dos.']],
    chest: [['David', 'El cofre de mi padre está vacío. Se lo dejaría todo al herrero.']],
    chest2: [['David', 'Ya llevo la armadura de mi padre.']],
    bar1: [['Tabernera', 'Vaya, el hijo de la casa del camino, con la armadura de su padre.'], ['David', 'Voy a la feria de caballos. ¿Sabes algo del camino?'],
      ['Tabernera', 'Mala cosa. Unos bandidos asaltan a los viajeros en el bosque, antes del río. Los manda un capitán, dicen.'],
      ['Tabernera', 'Ve con cuidado, y no vayas solo si puedes evitarlo.'], ['David', 'Gracias. Estaré atento.']],
    bar2: [['Tabernera', 'Cuidado en el camino, David. Y vuelve de una pieza.']],
    bar_tax: [['Tabernera', 'David, ven un momento. Toma, una poción de vida. Te hará falta.'], ['', 'La tabernera le entrega a David una poción de vida.'],
      ['David', 'Gracias. Pero... el pueblo está muy callado hoy.'], ['Tabernera', 'Tranquilo por fuera, hijo. El malvado rey no deja de subir los impuestos: cada mes piden más y apenas nos queda para comer.'],
      ['Tabernera', 'Casi nadie viene ya a beber. Con lo poco que nos dejan, esta aldea no puede sobrevivir.'], ['David', 'Eso no puede seguir así.'], ['Tabernera', 'Si cruzas el paso, acuérdate de esta gente.']],
    bar_potion: [['Tabernera', 'Toma, otra poción para el camino. Que no te falte.'], ['', 'La tabernera le entrega a David una poción de vida.']],
    pre1: [['', 'Al llegar al bosque, David oye gritos y el choque de las armas.'], ['Helen', '¡Atrás! ¡Una flecha más y os arrepentiréis!'], ['Marta', '¡Helen, son demasiados!'], ['David', '¡Aguantad! ¡Voy a ayudaros!']],
    post1: [['Helen', 'Gracias, forastero. Nos habrían desplumado. Me llamo Helen.'], ['Marta', 'Y yo Marta. Algo de magia y poca suerte, hoy.'], ['David', 'Soy David. Voy a la feria de caballos, al otro lado del río.'],
      ['Helen', 'Nosotras también. Mejor ir juntos, ¿no?'], ['Marta', 'Más seguros, sí. Vamos.']],
    pre2: [['', 'Poco después, el camino vuelve a cerrarse: los bandidos no han terminado.'], ['Clara', '¡Ayuda! ¡Que alguien me ayude!'], ['David', 'Hay una mujer más allá. ¡Adelante!']],
    post2: [['Clara', 'Me llamo Clara, soy clériga. Os debo la vida. Dejadme acompañaros: sé curar heridas.'], ['Helen', 'Cuantos más seamos, mejor.'], ['David', 'Bienvenida, Clara. Sigamos hacia el río.']],
    pre3: [['', 'El río está cerca. Un capitán y su gente bloquean el paso.'], ['David', 'Es aquí. ¡Que nadie se quede atrás!']],
    post3: [['', 'El paso queda libre. Al otro lado del río, la feria de caballos espera.'], ['David', 'Lo hemos conseguido... Esto es solo el principio.']]
  };

  function L(k) { return T[k].map(function (p) { return { w: p[0], t: TYPE[p[0]], s: p[1] }; }); }
  function F(k, v) { return TT.Save.flag(k, v); }
  function go(enc) { TT.Scenes.go('battle', { enc: enc, story: true }); }
  function play(k, done) { TT.Dialog.play(L(k), done); }

  // Texto de objetivo actual (se muestra bajo el nombre de la zona).
  Sy.goal = function () {
    if (!F('armor')) return 'Objetivo: habla con el herrero en la tienda.';
    if (!TT.Run.active()) return 'Objetivo: elige un compañero en la taberna.';
    return 'Objetivo: sal del pueblo por el sur.';
  };

  // Al entrar en una zona (primera vez en casa: introducción).
  Sy.enter = function (id, done) {
    if (id === 'house' && !F('intro')) { F('intro', 1); play('intro', done); } else if (done) done();
  };

  // Hablar con un NPC: true si el guion se encarga (si no, se usa su frase de siempre).
  Sy.talk = function (n, done, dress) {
    if (F('armor') && TT.Memories && TT.Memories.react(n, done)) return true;
    function gift(then) { if (TT.Run.active()) { TT.Run.giveCons('potion'); TT.Run.flag('potion', 1); } else F('potionPending', 1); if (then) then(); }
    if (n.id === 'herrero' && !F('armor')) { F('armor', 1); F('amulet', 1); play('smith', function () { dress(); if (done) done(); }); return true; }
    if (n.id === 'tabernera') {
      if (!F('tax')) { F('tax', 1); play('bar_tax', function () { gift(done); }); }
      else if (TT.Run.active() && !TT.Run.flag('potion')) play('bar_potion', function () { gift(done); });
      else play('bar2', done);
      return true;
    }
    return false;
  };

  // Objetos de la casa. dress() se llama cuando David se pone la armadura.
  Sy.spot = function (id, done, dress) {
    if (id !== 'chest') return done && done();
    play(F('armor') ? 'chest2' : 'chest', done);
  };

  // Salida del pueblo hacia el río: devuelve un mensaje si aún no se puede; si no, empieza la batalla que toque.
  Sy.exit = function () {
    // Roguelike: salir del pueblo empieza la run (compañero por defecto hasta el hito D) o vuelve al mapa.
    if (!F('armor')) return 'Aún no estoy listo. Debería ir a ver al herrero.';
    if (!TT.Run.active()) return 'Antes de partir debería elegir un compañero en la taberna.';
    TT.Scenes.go('map'); return null;
  };

  // Elegir compañero de la run al hablar con Helen, Marta o Clara en la taberna.
  Sy.recruitMenu = function (n, done) {
    var cur = TT.Run.active() ? TT.Run.cur().party[1] : null;
    TT.Menu.show({ title: n.name, html: '<p>' + n.line + '</p><p class="dim">' + n.role + '</p>' + TT.Menu.card(n.recruit) + (cur ? '<p class="dim">Compañero elegido: ' + TT.Party.get(cur).name + '</p>' : ''),
      buttons: [{ label: cur === n.recruit ? 'Ya viaja contigo' : 'Viajar con ' + n.name, main: cur !== n.recruit, fn: function () { TT.Run.begin(n.recruit); if (done) done(); } }, { label: 'Cerrar', fn: function () { if (done) done(); } }] });
  };
  Sy.exitOld = function () {
    if (!F('armor')) return 'Aún no estoy listo. Debería ponerme la armadura de mi padre.';
    if (!F('rumor')) return 'Antes de partir debería preguntar en la taberna si saben algo del camino.';
    if (!F('b1')) { play('pre1', function () { go('ambush1'); }); return null; }
    if (!F('b2')) { play('pre2', function () { go('ambush2'); }); return null; }
    if (!F('river')) { play('pre3', function () { go('river'); }); return null; }
    return 'Continuará: aquí termina esta parte de la historia.';
  };

  // Botón del panel de fin de batalla (Continuar / Reintentar).
  Sy.after = function (enc, win) {
    document.getElementById('end').hidden = true;
    if (!win) return go(enc);
    if (enc === 'ambush1') { F('b1', 1); TT.Dialog.play(L('post1').concat(L('pre2')), function () { go('ambush2'); }); }
    else if (enc === 'ambush2') { F('b2', 1); play('post2', function () { TT.Scenes.go('area', { id: 'village', spawn: 'x' }); }); }
    else { F('river', 1); play('post3', function () { TT.Scenes.go('area', { id: 'village', spawn: 'x' }); }); }
  };
})();
// FIN DE ARCHIVO
