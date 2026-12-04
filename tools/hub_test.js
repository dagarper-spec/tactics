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
['palette', 'mapdata', 'balance', 'skills', 'party', 'perks', 'relics', 'save', 'encounters', 'units', 'lpchar', 'lpprops', 'lphub', 'areas', 'scenes', 'story', 'scene_hub'].forEach(f => { try { require('../js/' + f + '.js'); } catch (e) { console.log('carga', f, e.message); throw e; } });
var a = require('assert'), log = [], tap = null;
TT.Sprites = { shadow() { return { dispose() {} }; } }; TT.Audio = { play(n) { log.push(n); }, playMusic() {}, playThen() {} }; TT.HUD = { text(h) { log.push('hud'); }, buttons() {} };
TT.Cam = { camera: { fov: 30, aspect: 0.5, updateProjectionMatrix() {} }, goal: new V(), target: new V(), bind(e, f) { tap = f; }, update() {}, minDist: 8, maxDist: 26 };
TT.R = { makeScene: () => new Scene(), use() {} }; TT.Dialog = { play(l, done) { log.push('dlg:' + l[0].s.slice(0, 12)); done && done(); } }; TT.Menu = { card: () => '', show(o) { log.push('menu:' + o.title); o.buttons[o.buttons.length - 1].fn(); } }; TT.Cine = {}; TT.ShopUI = { open(cb) { log.push('shop'); cb(); } };
TT.Run = { active: () => false, canPick: () => true, wake: false, finale: false }; TT.Memories = { react: () => false };
a.ok(TT.Hub.handles('house') && TT.Hub.handles('bar') && TT.Hub.handles('village') && !TT.Hub.handles('map'));
TT.Save.fresh && TT.Save.fresh();
var upd = TT.Scenes.defs.hub.enter({}); upd(0.016); upd(0.016);
var pick = u => { hit = u; tap(10, 10); }; var scene = TT.Scenes.defs.hub; a.ok(typeof upd === 'function');
hit = null; tap(5, 5); upd(0.5);
var root = TT.Scenes.defs.hub, find = null;
// busca las cajas de toque en la escena para simularlas
var sc = new Scene(); TT.R.makeScene = () => sc; upd = root.enter({}); var all = []; sc.traverse(o => { if (o.userData.hub || o.userData.person) all.push(o); });
a.equal(all.filter(o => o.userData.hub).length, 4); a.equal(all.filter(o => o.userData.person).length, 6);
all.forEach(o => { pick(o); upd(0.5); });
a.ok(log.some(l => l.indexOf('dlg:') === 0), 'hay diálogos');
console.log(log.filter(l => l !== 'hud' && l !== 'ui_select').join(' | '));
scene.leave();
console.log('HUB OK');
