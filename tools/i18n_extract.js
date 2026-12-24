// Extrae literales de texto en español de js/*.js (para traducir). Uso: node tools/i18n_extract.js > /tmp/strings.json
var fs = require('fs'), path = require('path'), out = {}, dir = __dirname + '/../js';
var ES = /[áéíóúñ¿¡Ñ]|\b(el|la|los|las|un|una|de|del|que|con|para|por|tu|tus|se|te|es|en|no|si|y|a|al|lo|más|ya|mi|su)\b/i;
fs.readdirSync(dir).filter(f => /\.js$/.test(f)).forEach(function (f) {
  var s = fs.readFileSync(dir + '/' + f, 'utf8').replace(/\/\/[^\n]*/g, function (m, i) { return m; });
  var re = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g, m;
  while ((m = re.exec(s))) {
    var t = (m[1] !== undefined ? m[1] : m[2]).replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, '\n');
    if (t.length < 2 || /^[\w\-\/.:#?=&%,;()\[\]{}*+<>!@$^|~` ]*$/.test(t) && !/[áéíóúñ]/i.test(t) && !/ /.test(t) && !/^[A-ZÁÉÍÓÚÑ]/.test(t)) continue;
    if (/^(https?:|js\/|img\/|audio\/|#|\.|[a-z_]+:[a-z0-9_ ;:.#%()-]+$)/i.test(t)) continue;
    if (!/[a-záéíóúñ]{3}/i.test(t)) continue; if (!ES.test(t) && !(/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+( [a-záéíóúñA-Z]+)*[.!?:]?$/.test(t))) continue;
    if (/^[<\/]/.test(t) && !/>[^<]*[a-záéíóú]{3}/i.test(t)) continue;
    (out[t] = out[t] || []).push(f);
  }
});
var keys = Object.keys(out); console.error(keys.length + ' cadenas, ' + keys.join('').length + ' caracteres');
console.log(JSON.stringify(keys.map(function (k) { return { es: k, f: out[k][0] }; }), null, 0));
