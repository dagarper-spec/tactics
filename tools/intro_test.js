// Prueba de la Escena Cero con un THREE falso (proxy que acepta todo) y reloj/DOM simulados: fin natural, saltar y que el render se libere.
global.window = global; global.TT = {};
const deep = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : k === 'count' ? 0 : deep(), apply: () => deep(), construct: () => deep(), set: () => true });
const made = [];
global.THREE = new Proxy({}, { get: (t, k) => k === 'WebGLRenderer' ? function () { const r = deep(); made.push(r); return r; } : k === 'AdditiveBlending' || k === 'DoubleSide' ? 1 : function () { return deep(); } });
const els = {}; const el = id => els[id] || (els[id] = { id, parentNode: { replaceChild() {} }, style: {}, hidden: true, classList: { add() {}, remove() {}, toggle() {} }, offsetWidth: 1 });
global.document = { getElementById: el, createElement: () => deep() }; global.devicePixelRatio = 2; global.innerWidth = 390; global.innerHeight = 780; global.addEventListener = () => {}; global.removeEventListener = () => {};
let clock = 0, q = null; global.performance = { now: () => clock };
global.requestAnimationFrame = f => { q = f; return 1; }; global.cancelAnimationFrame = () => { q = null; };
const auds = []; global.Audio = function (src) { const a = { src, paused: true, volume: 1, muted: false, currentTime: 0, play() { this.paused = false; this.started = (this.started || 0) + 1; return Promise.resolve(); }, pause() { this.paused = true; }, addEventListener() {}, removeEventListener() {} }; auds.push(a); return a; };
const timers = []; global.setTimeout = (f, ms) => timers.push([clock + ms, f]);
const assert = require('assert'), fs = require('fs');
['lpm_tomas', 'intro_scene', 'intro'].forEach(f => new Function(fs.readFileSync(__dirname + '/../js/' + f + '.js', 'utf8')).call(global));
['intro', 'introCv', 'introBlack', 'introFlash', 'introGrain', 'introSub', 'introSkip'].forEach(el);
assert.ok(TT.Intro.available(), 'disponible');
function run(skipAt) {
  clock = 0; let n = 0; els.introSkip.onclick = null; made.length = 0; timers.length = 0;
  TT.Intro.play(() => n++); assert.equal(els.intro.hidden, false); assert.equal(n, 0);
  const seen = {};
  while (q && clock < 60000) {
    if (skipAt && clock >= skipAt && els.introSkip.onclick) els.introSkip.onclick();
    clock += 33; const f = q; q = null; f(clock);
    timers.filter(t => t[0] <= clock).forEach(t => { timers.splice(timers.indexOf(t), 1); t[1](); });
    if (els.introSub.innerHTML) seen[els.introSub.innerHTML.replace(/<[^>]*>/g, '|')] = 1;
  }
  timers.forEach(t => t[1]()); assert.equal(n, 1, 'done una sola vez'); assert.equal(els.intro.hidden, true, 'oculto');
  return { clock, seen };
}
const full = run(0); assert.ok(full.clock >= 40900 && full.clock < 42000, 'dura ' + full.clock); assert.equal(Object.keys(full.seen).length, 5, 'cinco subtítulos');
const mu = auds[0]; assert.ok(/music_intro\.mp3$/.test(mu.src) && mu.started === 1 && mu.paused && mu.volume < .05, 'música: suena una vez, termina parada y a volumen ~0');
TT.Audio = { enabled: false }; run(0); assert.equal(mu.muted, true, 'respeta Sonido desactivado'); delete TT.Audio;
const sk = run(12000); assert.ok(sk.clock < 12600, 'saltar corta el clip: ' + sk.clock); assert.ok(mu.paused, 'saltar para la música'); assert.equal(auds.length, 1, 'un solo elemento de audio reutilizado');
assert.equal(TT.Intro.play(() => { throw new Error('no debería'); }) === undefined, true);   // sin romper
console.log('INTRO OK');
