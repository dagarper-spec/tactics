// Escenas de hoguera: los héroes cuentan su historia junto al fuego. Se ven una sola vez cada una, al descansar en una hoguera (TT.Story.camp).
// Guion en TT.StoryLevels (lo recoge story.js); escenas visuales con la hoguera 3D de vn_forest_env.js. TT.StoryCamp.pick(visto) elige la siguiente según quién esté en el grupo.
window.TT = window.TT || {};
TT.VNScenes = TT.VNScenes || {};
TT.StoryLevels = Object.assign(TT.StoryLevels || {}, {
  camp1: [['John', 'Hacía tiempo que no oía solo el fuego y nada más. Ni pasos, ni tambores.'], ['Tom', 'Siempre vas con un ojo abierto, ¿no?'],
    ['John', 'Costumbre. Mi aldea estaba en el linde del bosque. Cuando las sombras empezaron a bajar de la torre, en una semana se quedó vacía.'], ['John', 'Unos huyeron. Otros se durmieron una noche y ya no despertaron. Desde entonces cazo solo.'],
    ['Tom', 'Lo siento, John.'], ['John', 'No lo cuento para que lo sientas. Lo cuento para que sepas por qué no me rindo contigo. ¿Y tú? Nunca has dicho cómo empezó lo tuyo.'],
    ['Tom', 'Con mi hermano David. Nuestro padre nos dejó su armadura y poco más, así que desde pequeños nos teníamos el uno al otro.'],
    ['Tom', 'Un día pasamos cerca de la torre del reloj. Sonó una campana, el aire se quedó quieto… y cuando volvió a correr, David ya no estaba.'], ['John', 'Y llevas la armadura de tu padre para traerlo de vuelta.'],
    ['Tom', 'Para eso. No pienso volver a quedarme solo.'], ['John', 'Entonces dormiremos por turnos. Yo primero.']],
  camp2: [['Helen', 'Mirad el humo del fuego: sube recto. Aquí el aire todavía respeta el tiempo.'], ['Tom', '¿El tiempo? Hablas de él como si fuera un animal.'],
    ['Helen', 'Es casi eso. Mis maestros me enseñaron que no es una línea, es una cuerda. Se puede tensar, aflojar… o romper.'], ['Helen', 'Subieron a la torre hace años para frenar lo que Malakor había empezado. Dejaron una nota: «Si la arena se queda quieta en el aire, el reloj se está rompiendo».'],
    ['Tom', 'La vimos. En el reloj roto del capitán bandido. Y salió la voz de mi hermano.'], ['Helen', 'Entonces David no está muerto: está atrapado entre dos instantes. Y a quien está así se le puede llamar.'],
    ['John', '¿Y sacarlo?'], ['Helen', 'Eso depende de quien sujeta la cuerda. Y por eso he subido con vosotros.'], ['Tom', 'Gracias, Helen. Es la primera vez que alguien me da una razón y no solo ánimo.']],
  camp3: [['Martha', 'Quitaos las botas. Los pies mojados matan más gente que las espadas.'], ['John', 'Habla la clériga.'], ['Martha', 'Habla la que llevó cuenta de los que bajaron de la torre. Eran muchos más los que subían.'],
    ['Tom', '¿Por qué curas, Martha? Podrías estar a salvo en el templo.'], ['Martha', 'Crecí allí. Aprendí que la luz sagrada no se guarda para mañana: se gasta hoy, sobre quien sangra.'],
    ['Martha', 'Los que vuelven de la torre tienen la mirada vacía, como si no supieran cuánto han estado fuera. Alguien debe estar al otro lado cuando regresen.'], ['Tom', 'Con David será igual. Quiero que haya alguien esperándole.'],
    ['Martha', 'Lo habrá. Yo me encargo de que llegue entero, y tú de que llegue vivo.'], ['John', 'Trato hecho. Y yo vigilo el trato.']],
  camp4: [['Tom', 'A veces, al despertar en el pueblo tras caer, me pregunto cuánto tiempo ha pasado fuera para David.'], ['John', 'El amuleto te devuelve a casa, pero no te quita lo aprendido. Cada intento llegas más lejos.'],
    ['Tom', 'Y si el día que llegue es tarde…'], ['John', 'Entonces habrá merecido la pena intentarlo. No he visto a nadie rendirse y acabar mejor.'],
    ['Tom', 'Tienes razón. Mañana, un poco más cerca.'], ['John', 'Eso siempre. Ahora duerme: el fuego se apaga solo, pero yo no.']],
  camp5: [['Martha', 'Una última cosa antes de dormir: ¿qué haréis cuando todo esto termine?'], ['John', 'Colgar el arco una semana entera. Y comer sin mirar de reojo el bosque.'],
    ['Helen', 'Abrir una escuela de magia sin torres. Y enseñar que el tiempo se cuida, no se doblega.'], ['Martha', 'Yo dormiré un día entero. Y luego curaré a quien llame a la puerta, como siempre.'],
    ['Tom', 'Yo recuperaré con David todo el tiempo perdido. Y os invitaré a todos a comer.'], ['John', 'Pagas tú.'], ['Tom', 'Pago yo.'], ['Helen', 'Entonces brindo con esta agua: por David… y porque lleguemos todos.'],
    ['Martha', 'Por llegar todos.']]
});
(function () {
  var CAST = { Tom: { type: 'warrior', side: 'L' }, John: { type: 'archer', side: 'R' }, Helen: { type: 'mage', side: 'R' }, Martha: { type: 'cleric', side: 'R' } };
  function party() { var r = TT.Run && TT.Run.cur && TT.Run.cur(); return r && r.party ? r.party : []; }
  function build(cv) {
    var L = TT.LPModels, p = party(), cast = { Tom: { m: function () { return L.warrior(true); }, p: [-1.9, 0.5, 0.8] }, John: { m: function () { return L.archer(true); }, p: [1.8, 0.4, -0.7] } };
    if (p.indexOf('mage') >= 0) cast.Helen = { m: function () { return L.mage(true); }, p: [-0.2, -0.2, 0.2] };
    if (p.indexOf('cleric') >= 0) cast.Martha = { m: function () { return L.cleric(true); }, p: [3.4, 0.9, -1.0] };
    return TT.VNForest.scene(cv, { mood: 'night', env: { fire: [0.3, 1.7], kind: { road2: 'orcs', grave: 'grave', cavern: 'cavern', tower: 'tower' }[(TT.Run.cur() || {}).level] }, cam: [6.0, 1.6, 1.0], cast: cast, noM2: true });
  }
  ['camp1', 'camp2', 'camp3', 'camp4', 'camp5'].forEach(function (id) { TT.VNScenes[id] = { cast: CAST, build: build }; });
  // Siguiente escena de hoguera sin ver (seen(id) -> true si ya se vio) según quién viaja con Tom.
  TT.StoryCamp = {
    pick: function (seen) {
      var p = party(), m = p.indexOf('mage') >= 0, c = p.indexOf('cleric') >= 0;
      var order = [['camp1', true], ['camp2', m], ['camp3', c], ['camp4', true], ['camp5', m && c]];
      for (var i = 0; i < order.length; i++) if (order[i][1] && !seen(order[i][0])) return order[i][0];
      return null;
    }
  };
})();
// FIN DE ARCHIVO
