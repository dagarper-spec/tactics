// Prueba de la Escena Cero con un THREE falso (proxy que acepta todo) y reloj/DOM simulados: fin natural, saltar y que el render se libere.
global.window = global; global.TT = {};
const deep = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : k === 'count' ? 0 : deep(), apply: () => deep(), construct: () => deep(), set: () => true });
const made = [];
global.THREE = new Proxy({}, { get: (t, k) => k === 'WebGLRenderer' ? function () { const r = deep(); made.push(r); return r; } : k === 'AdditiveBlending' || k === 'DoubleSide' ? 1 : function () { return deep(); } });
const els = {}; const el = id => els[id] || (els[id] = { id, style: {}, hidden: true, classList: { add() {}, remove() {}, toggle() {} }, offsetWidth: 1 });
global.document = { getElementById: el }; global.devicePixelRatio = 2; global.innerWidth = 390; global.innerHeight = 780; global.addEventListener = () => {}; global.removeEventListener = () => {};
let clock = 0, q = null; global.performance = { now: () => clock };
global.requestAnimationFrame = f => { q = f; return 1; }; global.cancelAnimationFrame = () => { q = null; };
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
const full = run(0); assert.ok(full.clock >= 39500 && full.clock < 41000, 'dura ' + full.clock); assert.equal(Object.keys(full.seen).length, 5, 'cinco subtítulos');
const sk = run(12000); assert.ok(sk.clock < 12600, 'saltar corta el clip: ' + sk.clock);
assert.equal(TT.Intro.play(() => { throw new Error('no debería'); }) === undefined, true);   // sin romper
console.log('INTRO OK');
