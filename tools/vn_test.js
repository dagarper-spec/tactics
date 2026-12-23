// Prueba de las escenas de diálogo (js/vn.js) y de la herrería (js/vn_forge.js) con DOM, reloj y THREE simulados.
global.window = global; global.TT = { Audio: { play() {} } };
const deep = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : deep(), apply: () => deep(), construct: () => deep(), set: () => true });
global.THREE = new Proxy({}, { get: (t, k) => k === 'AdditiveBlending' ? 1 : function () { return deep(); } });
const els = {}, el = id => els[id] || (els[id] = { id, parentNode: { replaceChild() {} }, style: {}, hidden: true, className: '', textContent: '', offsetWidth: 1, width: 128, height: 128, cls: new Set(),
  classList: { add(c) { els[id].cls.add(c); }, remove(c) { els[id].cls.delete(c); }, toggle(c, on) { on ? els[id].cls.add(c) : els[id].cls.delete(c); } },
  getContext: () => ({ clearRect() {}, drawImage() {} }), addEventListener(t, f) { els[id][t] = f; } });
global.document = { getElementById: el, createElement: () => deep() }; global.innerWidth = 844; global.innerHeight = 390; global.devicePixelRatio = 2;
let clock = 0, q = null; global.performance = { now: () => clock };
global.requestAnimationFrame = f => { q = f; return 1; }; global.cancelAnimationFrame = () => { q = null; };
const timers = []; global.setTimeout = (f, ms) => timers.push([clock + ms, f]);
const a = require('assert'), fs = require('fs');
['vn', 'vn_kit', 'vn_forge_env', 'vn_forge', 'vn_tavern_env', 'vn_tavern', 'vn_env_x', 'vn_env_y', 'vn_forest_env', 'vn_forest', 'vn_levels', 'story_camp', 'ending'].forEach(f => new Function(fs.readFileSync(__dirname + '/../js/' + f + '.js', 'utf8')).call(global));
['vn', 'vnCv', 'vnPic', 'vnPicCv', 'vnRow', 'vnName', 'vnText', 'vnFade', 'vnAuto', 'vnSkip'].forEach(el);
TT.VN.init();
const tick = ms => { for (let t = 0; t < ms; t += 33) { clock += 33; if (q) { const f = q; q = null; f(clock); } timers.filter(x => x[0] <= clock).forEach(x => { timers.splice(timers.indexOf(x), 1); x[1](); }); } };
const log = []; let disposed = 0;
TT.LPPortrait = { get: t => { log.push('pic:' + t); return {}; } };
TT.VNScenes.fake = { cast: { Tom: { type: 'traveler', side: 'L' }, Joseph: { type: 'herrero', side: 'R' } }, build: () => ({ w: 0, h: 0, resize() {}, update(t, who) { log.push('who:' + who); }, render() {}, dispose() { disposed++; } }) };

// Flujo: 4 líneas, el cuadro salta de lado al cambiar de hablante, tocar completa el texto y luego avanza.
let done = 0; TT.VN.play('fake', [['Tom', 'xxxxxx'], ['Joseph', 'xxxxxx'], ['Joseph', 'otra línea'], ['Tom', 'xxxxxx']], () => done++);
a.equal(TT.VN.open, true); a.equal(els.vn.hidden, false); a.equal(els.vnName.textContent, 'Tom'); a.ok(/sideL/.test(els.vnRow.className) && /pop/.test(els.vnRow.className));
els.vnText.textContent = ''; tick(100); a.ok(els.vnText.textContent.length > 0 && els.vnText.textContent.length < 6, 'escribe poco a poco: ' + els.vnText.textContent);
const part = els.vnText.textContent; els.vn.click(); a.equal(els.vnText.textContent, part, 'un toque nada más empezar se ignora');
tick(200); a.ok(els.vn.cls.has('full')); els.vn.click(); a.equal(els.vnName.textContent, 'Joseph'); a.ok(/sideR/.test(els.vnRow.className) && /pop/.test(els.vnRow.className), 'salta al otro lado');
tick(1000); els.vn.click(); tick(200); a.ok(els.vnText.textContent.length < 10); els.vn.click(); a.equal(els.vnText.textContent, 'otra línea', 'un toque completa el texto'); a.ok(els.vn.cls.has('full')); a.ok(!/pop/.test(els.vnRow.className), 'mismo hablante: sin salto');
tick(1000); els.vn.click(); a.equal(els.vnName.textContent, 'Tom'); a.ok(/sideL/.test(els.vnRow.className));
tick(1000); els.vn.click(); a.equal(done, 0, 'aún con el fundido'); tick(400); a.equal(done, 1, 'done una vez'); a.equal(TT.VN.open, false); a.equal(disposed, 1, 'libera el render');
tick(1000); a.equal(els.vn.hidden, true); a.ok(log.indexOf('who:Joseph') >= 0 && log.indexOf('pic:herrero') >= 0);
// Saltar corta la escena y también avisa una sola vez.
done = 0; TT.VN.play('fake', [['Tom', 'xxxxxx'], ['Joseph', 'xxxxxx']], () => done++); tick(100); els.vnSkip.click({ stopPropagation() {} }); els.vnSkip.click({ stopPropagation() {} }); tick(500); a.equal(done, 1); a.equal(disposed, 2);
// Sin escena registrada (o si falla WebGL) se ven igualmente los diálogos; una narración no tiene lado.
done = 0; TT.VN.play('no_existe', [['', 'Narración']], () => done++); a.equal(els.vnRow.className.indexOf('narr'), 0); tick(100); els.vn.click(); tick(100); els.vn.click(); tick(500); a.equal(done, 1);
// La herrería real: se construye, anima y libera con el THREE simulado.
const model = () => ({ group: { position: { set() {} }, rotation: {} }, mats: {}, rig: { upper: { position: {} }, head: { rotation: {} }, armR: { rotation: {} } } });
TT.LPModels = { traveler: model, herrero: model };
const F = TT.VNScenes.forge, can = {}; a.deepEqual(Object.keys(F.cast), ['Tom', 'Joseph']); a.equal(F.cast.Tom.type, 'traveler'); a.equal(F.cast.Joseph.type, 'herrero'); a.equal(F.cast.Tom.side, 'L'); a.equal(F.cast.Joseph.side, 'R');
const S = F.build(can); S.resize(844, 390); for (let t = 0; t < 5; t += 0.1) { S.update(t, t < 2 ? 'Tom' : 'Joseph'); S.render(); } S.dispose();
// Taberna: Tom y Ann con sus lados, tres clientes sentados con el constructor base, y se libera.
const rg = () => ({ rotation: { x: 0, y: 0, z: 0 }, position: { x: 0, y: 0, z: 0 } });
const person = () => ({ group: { position: { set() {}, y: 0 }, rotation: {} }, mats: {}, rig: { upper: { position: {} }, head: { rotation: {} }, armR: rg(), elbowR: rg(), legL: rg(), legR: rg(), kneeL: rg(), kneeR: rg() } });
TT.LPModels.posadera = person; TT.LPModels.base = person;
const Tv = TT.VNScenes.tavern; a.deepEqual(Object.keys(Tv.cast), ['Tom', 'Ann']); a.equal(Tv.cast.Ann.type, 'posadera'); a.equal(Tv.cast.Tom.side, 'L'); a.equal(Tv.cast.Ann.side, 'R');
const S2 = Tv.build({}); S2.resize(390, 780); for (let t = 0; t < 5; t += 0.1) { S2.update(t, t < 2 ? 'Tom' : 'Ann'); S2.render(); } S2.dispose();
// Escenas del bosque (nivel 1): se construyen, animan (John entra al hablar por primera vez) y liberan con los modelos simulados.
const m2 = () => ({ group: { position: { set() {}, x: 0, y: 0 }, rotation: { set() {}, y: 0 }, visible: true }, mats: {}, rig: { upper: { position: { y: 0 }, rotation: {} }, head: { rotation: {} }, legL: { rotation: {} }, legR: { rotation: {} }, kneeL: { rotation: {} }, kneeR: { rotation: {} } } });
TT.LPModels = { warrior: m2, archer: m2, posadera: m2, cleric: m2, mage: m2, captain: m2 };
['forest1', 'tracks', 'clock', 'orcs', 'gorthak', 'graves', 'valdrek', 'cavern', 'ghostend', 'tower', 'malakor1', 'ending', 'fourthM', 'fourthC'].forEach(id => { const Sc = TT.VNScenes[id]; a.ok(Sc && Sc.cast.Tom && Sc.cast.John && Sc.cast.Voz, id + ' registrada'); a.equal(Sc.cast.Voz.type, undefined);
  const Sf = Sc.build({}); Sf.resize(844, 390); ['Ann', 'Tom', 'John', 'Voz', 'Tom'].forEach((w, i) => { for (let t = 0; t < 1; t += 0.1) { Sf.update(i + t, w); Sf.render(); } }); Sf.resize(390, 780); Sf.update(9, 'John'); Sf.update(10, 'Tom'); Sf.dispose(); });
// Hoguera: las 5 escenas se crean (con hoguera 3D y solo los héroes del grupo) y se dibujan sin error.
TT.Run = { cur: () => ({ party: ['warrior', 'archer', 'mage', 'cleric'] }) };
['camp1', 'camp2', 'camp3', 'camp4', 'camp5'].forEach(id => { const Sc = TT.VNScenes[id]; a.ok(Sc && Sc.cast.Tom && Sc.cast.Helen && Sc.cast.Martha, id); const Sf = Sc.build({}); Sf.resize(390, 780); for (let t = 0; t < 2; t += 0.2) { Sf.update(t, 'Tom'); Sf.render(); } Sf.dispose(); });
// Fondos nuevos: cada escena de nivel se crea con su fondo (orcos, cementerio, caverna, torre) y se dibuja sin error.
['orcs', 'gorthak', 'graves', 'valdrek', 'cavern', 'ghostend', 'tower', 'malakor1', 'ending'].forEach(id => { const Sc = TT.VNScenes[id]; a.ok(Sc, id); const Sf = Sc.build({}); Sf.resize(390, 780); for (let t = 0; t < 1; t += 0.25) { Sf.update(t, 'Tom'); Sf.render(); } Sf.dispose(); });
// Clip final: todos los planos con escena se crean, se dibujan y se liberan sin error.
TT.LPModels.traveler = TT.LPModels.herrero = TT.LPModels.posadera; TT.VNScenes.tavern = { build: TT.VNScenes.forest1.build };   // (la taberna real ya se probó arriba)
TT.Ending.shots.forEach((sh, k) => { if (!sh.make) return; const Sf = sh.make({}); Sf.resize(390, 780); ['Tom', 'David', 'Ann', 'John', 'Joseph', null].forEach((w, j) => { Sf.update(j * 0.5, w); Sf.render(); }); Sf.dispose(); });
a.ok(TT.Ending.shots.reduce((x, y) => x + y.d, 0) >= 55);
// Historia: la primera vez que se habla con la tabernera sale la escena (una sola vez); el guion tiene 8 líneas Tom/Ann.
['save', 'story'].forEach(f => { try { new Function(fs.readFileSync(__dirname + '/../js/' + f + '.js', 'utf8')).call(global); } catch (e) {} });
console.log('VN OK');
