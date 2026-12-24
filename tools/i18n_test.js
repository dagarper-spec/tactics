// Prueba del traductor: frases enteras, fragmentos concatenados y que no toque nombres ni números.
global.window = global; global.localStorage = { getItem: function (k) { return k === 'tt_lang' ? 'en' : null; }, setItem: function () {} };
global.navigator = { language: 'es' }; global.document = { documentElement: {}, body: null, addEventListener: function () {}, title: '' };
global.TT = {}; ['lang_en1', 'lang_en2', 'lang_en3', 'i18n'].forEach(function (f) { require('../js/' + f + '.js'); });
var a = require('assert'), T = TT.T;
a.equal(T('Cruzar el río'), 'Cross the river'); a.equal(T('Esperar'), 'Wait');
a.ok(/floor 3/.test(T('El amuleto brilla y todo se vuelve blanco. Caes en el piso ') + 3), 'fragmento + número');
a.equal(T('Tom'), 'Tom'); a.equal(T('12 / 40'), '12 / 40');
var left = Object.keys(TT.EN).filter(function (k) { return /[áéíóúñ¿¡]/i.test(T(k)) && !/^[A-Z][a-z]+$/.test(k) && T(k) === k; });
console.log('claves sin traducir:', left.length, left.slice(0, 5));
var bench = Date.now(), i; for (i = 0; i < 300; i++) T('Quedan ' + i + ' rondas para cruzar el río y Tienes: ' + i); console.log('300 frases nuevas:', Date.now() - bench, 'ms');
console.log('I18N OK');
