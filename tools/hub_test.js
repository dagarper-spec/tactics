// Prueba de humo del hub low poly con THREE y DOM falsos: entra en la escena, la actualiza, toca edificios y personas y sale.
global.window = global; global.TT = {}; global.location = { search: '' }; global.localStorage = { getItem() { return null; }, setItem() {} };
class V { constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; } set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; } copy(o) { this.x = o.x; this.y = o.y; this.z = o.z; return this; } clone() { return new V(this.x, this.y, this.z); } project() { return this; } setScalar(s) { this.x = this.y = this.z = s; return this; } multiplyScalar(s) { this.x *= s; this.y *= s; this.z *= s; return this; } }
class O { constructor() { this.position = new V(); this.rotation = new V(); this.scale = new V(1, 1, 1); this.children = []; this.userData = {}; this.visible = true; } add(...a) { this.children.push(...a); a.forEach(c => c.parent = this); return this; } remove(c) { this.children = this.children.filter(x => x !== c); } traverse(f) { f(this); this.children.forEach(c => c.traverse && c.traverse(f)); } }
class Mat { constructor(o = {}) { Object.assign(this, o); this.emissive = { h: o.emissive || 0, setHex(h) { this.h = h; }, getHex() { return this.h; } }; this.userData = {}; this.color = { setHex() {} }; } dispose() {} }
class G { dispose() {} }
class Scene extends O { constructor() { super(); this.fog = { near: 0, far: 0 }; this.userData.sun = new O(); this.userData.sun.target = new O(); } }
var hit = null;
global.THREE = { Vector3: V, Group: O, Scene, Mesh: class extends O { constructor(g, m) { super(); this.geometry = g; this.material = m; } }, MeshStandardMaterial: Mat, MeshBasicMaterial: Mat,
  BoxGeometry: G, CylinderGeometry: G, ConeGeometry: G, SphereGeometry: G, IcosahedronGeometry: G, TorusGeometry: G, RingGeometry: G, PlaneGeometry: G, Raycaster: class { setFromCamera() {} intersectObjects(l) { return hit ? [{ object: hit }] : []; } } };
var els = {}, el = id => els[id] || (els[id] = { id, style: {}, textContent: '', innerHTML: '', appendChild(c) { }, parentNode: null, getBoundingClientRect() { return { left: 0, top: 0, width: 400, height: 800 }; } });
global.document = { getElementById: el, createElement: () => ({ style: {}, appendChild() {}, parentNode: null }), body: { appendChild(c) { c.parentNode = { removeChild() {} }; } } };
global.window.innerWidth = 400; global.window.innerHeight = 800;
['palette', 'mapdata', 'balance', 'skills', 'party', 'perks', 'relics', 'save', 'encounters', 'units', 'lpm_tomas', 'lpm_guerrero', 'lpm_base', 'lpm_amigos', 'lpm_lia', 'lpm_ann', 'lpm_joseph', 'lpfolk', 'lpchar', 'lpfx', 'lpprops', 'lphub', 'areas', 'scenes', 'story', 'hubwalk', 'hubmove', 'scene_hub'].forEach(f => { try { require('../js/' + f + '.js'); } catch (e) { console.log('carga', f, e.message); throw e; } });
require('./three_extra.js')(THREE);
var a = require('assert'), log = [], tap = null;
TT.Sprites = { shadow() { return { dispose() {} }; } }; TT.Audio = { play(n) { log.push(n); }, playMusic() {}, playThen() {} }; TT.HUD = { text(h) { log.push('hud'); }, buttons() {} };
TT.Cam = { camera: { fov: 30, aspect: 0.5, updateProjectionMatrix() {} }, goal: new V(), target: new V(), bind(e, f) { tap = f; }, update() {}, minDist: 8, maxDist: 26 };
TT.R = { makeScene: () => new Scene(), use() {} }; TT.VN = { open: false, play(id, l, done) { log.push('vn:' + id + ':' + l.length + ':' + l.map(x => x[0]).join('/')); done && done(); } }; TT.Menu = { card: () => '', show(o) { log.push('menu:' + o.title); o.buttons[o.buttons.length - 1].fn(); } }; TT.Cine = {}; TT.ShopUI = { open(cb) { log.push('shop'); cb(); } };
TT.Run = { active: () => false, canPick: () => true, wake: false, finale: false }; TT.Memories = { react: () => false };
a.ok(TT.Hub.handles('house') && TT.Hub.handles('bar') && TT.Hub.handles('village') && !TT.Hub.handles('map'));
TT.HouseUI = { open(d) { log.push('house'); d && d(); } }; TT.ShopUI = { open(d) { log.push('forja'); d && d(); } }; TT.TavernUI = { open(d) { log.push('taberna'); d && d(); } };
TT.Save.fresh && TT.Save.fresh();
var upd = TT.Scenes.defs.hub.enter({}); upd(0.016); upd(0.016);
var pick = u => { hit = u; tap(10, 10); }; var scene = TT.Scenes.defs.hub; a.ok(typeof upd === 'function');
hit = null; tap(5, 5); upd(0.5);
var root = TT.Scenes.defs.hub, find = null;
// busca las cajas de toque en la escena para simularlas
var sc = new Scene(); TT.R.makeScene = () => sc; upd = root.enter({}); var all = []; sc.traverse(o => { if (o.userData.hub || o.userData.person) all.push(o); });
a.equal(all.filter(o => o.userData.hub).length, 4); a.equal(all.filter(o => o.userData.person).length, 5);
var run = n => { for (var i = 0; i < n; i++) upd(0.05); };
all.forEach(o => { pick(o); run(120); });
a.ok(log.indexOf('vn:forge:8:Joseph/Tom/Joseph/Joseph/Tom/Joseph/Joseph/Joseph') >= 0, 'escena de la herrería con 4 diálogos'); a.equal(log.filter(l => l.indexOf('vn:forge') === 0).length, 1, 'herrería solo una vez'); a.equal(log.filter(l => l.indexOf('vn:tavern:8:Ann/Tom') === 0).length, 1, 'taberna: Tom y Ann, una sola vez');
a.ok(log.indexOf('house') >= 0, 'la casa abre su menú'); a.ok(log.indexOf('forja') >= 0 || log.indexOf('vn:forge:8:Joseph/Tom/Joseph/Tom/Joseph/Joseph/Tom/Joseph') >= 0, 'herrería');
console.log(log.filter(l => l !== 'hud' && l !== 'ui_select').join(' | '));
// Con compañero elegido: David anda hasta la salida y el compañero le sigue.
TT.Run = { active: () => true, canPick: () => true, cur: () => ({ party: ['warrior', 'mage'] }), flag: () => 1 }; var out = 0; TT.Story.exit = () => { out++; return 'x'; };
sc = new Scene(); upd = root.enter({}); var ppl = [], gate; sc.traverse(o => { if (o.userData.person) ppl.push(o.userData.person); if (o.userData.hub === 'gate') gate = o; });
var dv = ppl[0], mt = ppl.find(p => p.npc && p.npc.recruit === 'mage'); pick(gate); upd(0.05); a.equal(out, 0, 'primero camina'); run(160);
a.equal(out, 1); a.ok(dv.g.position.z > 10.5, 'David en la salida'); var d = Math.hypot(mt.g.position.x - dv.g.position.x, mt.g.position.z - dv.g.position.z); a.ok(d < 1, 'compañero cerca ' + d);
// Los caminos no atraviesan obstáculos.
var pts = [{ x: 4, z: 6.4 }, { x: 1.8, z: 3.8 }, { x: 3.75, z: 9.3 }, { x: 4.85, z: 3.7 }, { x: 4, z: 10.85 }, { x: 4.9, z: 4.9 }, { x: 7.45, z: 5.35 }, { x: 6.3, z: 6.5 }];
pts.forEach(p => a.ok(TT.HubWalk.free(p.x, p.z), 'destino libre ' + p.x + ',' + p.z));
pts.forEach(f => pts.forEach(t => { if (f === t) return; var from = f; TT.HubWalk.path(f, t).forEach(q => { for (var i = 0; i <= 20; i++) a.ok(TT.HubWalk.free(from.x + (q.x - from.x) * i / 20, from.z + (q.z - from.z) * i / 20) || Math.hypot(from.x - q.x, from.z - q.z) < 0.35, 'atraviesa'); from = q; }); }));
scene.leave();
console.log('HUB OK');
