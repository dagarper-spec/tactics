// Prueba de humo del mapa 3D de la run (y del hub) con THREE y DOM falsos: entra en la escena, la actualiza, toca edificios y personas y sale.
global.window = global; global.TT = {}; global.location = { search: '' }; global.localStorage = { getItem() { return null; }, setItem() {} };
class V { lerpVectors(a, b, t) { this.x = a.x + (b.x - a.x) * t; this.y = a.y + (b.y - a.y) * t; this.z = a.z + (b.z - a.z) * t; return this; } constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; } set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; } copy(o) { this.x = o.x; this.y = o.y; this.z = o.z; return this; } clone() { return new V(this.x, this.y, this.z); } project() { return this; } setScalar(s) { this.x = this.y = this.z = s; return this; } multiplyScalar(s) { this.x *= s; this.y *= s; this.z *= s; return this; } }
class O { constructor() { this.position = new V(); this.rotation = new V(); this.scale = new V(1, 1, 1); this.children = []; this.userData = {}; this.visible = true; } add(...a) { this.children.push(...a); a.forEach(c => c.parent = this); return this; } remove(c) { this.children = this.children.filter(x => x !== c); } traverse(f) { f(this); this.children.forEach(c => c.traverse && c.traverse(f)); } }
class Mat { constructor(o = {}) { Object.assign(this, o); this.emissive = { h: o.emissive || 0, setHex(h) { this.h = h; }, getHex() { return this.h; } }; this.userData = {}; this.color = { setHex() {} }; } dispose() {} }
class G { dispose() {} }
class Scene extends O { constructor() { super(); this.fog = { near: 0, far: 0 }; this.userData.sun = new O(); this.userData.sun.target = new O(); } }
var hit = null;
global.THREE = { Vector3: V, Group: O, Scene, Mesh: class extends O { constructor(g, m) { super(); this.geometry = g; this.material = m; } }, MeshStandardMaterial: Mat, MeshBasicMaterial: Mat,
  BoxGeometry: G, CylinderGeometry: G, ConeGeometry: G, SphereGeometry: G, IcosahedronGeometry: G, TorusGeometry: G, TorusGeometry: G, RingGeometry: G, PlaneGeometry: G, Raycaster: class { setFromCamera() {} intersectObjects(l) { return hit ? [{ object: hit }] : []; } } };
var els = {}, el = id => els[id] || (els[id] = { id, style: {}, textContent: '', innerHTML: '', appendChild(c) { }, parentNode: null, getBoundingClientRect() { return { left: 0, top: 0, width: 400, height: 800 }; } });
global.document = { getElementById: el, createElement: () => ({ style: {}, appendChild() {}, parentNode: null }), body: { appendChild(c) { c.parentNode = { removeChild() {} }; } } };
global.window.innerWidth = 400; global.window.innerHeight = 800;
require('./three_extra.js')(THREE);
['palette', 'mapdata', 'balance', 'skills', 'party', 'perks', 'relics', 'save', 'encounters', 'units', 'lpchar', 'lpprops', 'lphub', 'items', 'run', 'runmap', 'runnodes', 'scenes', 'lpmap', 'lpmap_grave', 'lpmap_cave', 'lpmap_tower', 'lpmap_door', 'lpmap_decor', 'lpmap_forest', 'lpmap_nodes', 'scene_map3d'].forEach(f => { try { require('../js/' + f + '.js'); } catch (e) { console.log('carga', f, e.message); throw e; } });
var a = require('assert'), tap = null, goes = [];
TT.Sprites = { shadow() { return { dispose() {} }; } }; TT.Audio = { play() {}, playMusic() {}, playThen() {} }; TT.HUD = { text() {}, buttons() {} };
TT.Cam = { camera: { fov: 30, aspect: 0.5, updateProjectionMatrix() {} }, goal: new V(), target: new V(), bind(e, f) { tap = f; }, update() {}, pan() {}, minDist: 8, maxDist: 26 };
var sc = new Scene(); TT.R = { makeScene: () => sc, use() {} }; TT.VN = {}; TT.Menu = {}; TT.Cine = {};
TT.Save.fresh(); TT.Party.load(); TT.Run.start('archer'); var run = TT.Run.cur(); run.map = TT.RunMap.gen(5);
var def = TT.Scenes.defs.map3d, upd = def.enter({}); a.equal(typeof upd, 'function'); upd(0.016);
var picks = []; sc.traverse(o => { if (o.userData.node) picks.push(o); }); a.equal(picks.length, 16);
var go0 = TT.Scenes.go; TT.Scenes.go = function (n, x) { goes.push(n); return true; };
var cand = []; sc.traverse(o => { if (o.userData.node) cand.push(o); });
// tocar un nodo disponible: el grupo camina y al llegar se lanza la batalla
hit = null; tap(1, 1); hit = cand.filter(o => o.userData.node === '1.0')[0]; tap(1, 1);
for (var i = 0; i < 80; i++) upd(0.016);
a.equal(goes.pop(), 'battle'); def.leave(); 
// Nivel 2 · el camino de los orcos: la escena se construye
TT.LPMap.level = 'road2'; run.level = 'road2'; run.map = null; run.pending = null; run.node = null; run.floor = 0; TT.Scenes.go = function () { return true; };
var up0 = def.enter({}); up0(0.016); up0(0.016); def.leave(); TT.LPMap.level = 'forest'; run.level = 'forest';
// Nivel 3 · el cementerio: la escena se construye y se libera
TT.LPMap.level = 'grave'; run.level = 'grave'; run.map = null; run.pending = null; run.node = null; run.floor = 0; TT.Scenes.go = function () { return true; };
var up2 = def.enter({}); up2(0.016); var pk2 = []; sc.traverse(o => { if (o.userData.node) pk2.push(o); }); a.ok(pk2.length >= 3); up2(0.016); def.leave(); TT.LPMap.level = 'forest'; run.level = 'forest';
// Nivel 5 · la torre: mapa de 7 rellanos, el grupo sube por la escalera y llega a la puerta elegida
TT.LPMap.level = 'tower'; run.level = 'tower'; run.map = null; run.pending = null; run.node = null; run.floor = 0;
var up3 = def.enter({}); up3(0.016); a.equal(run.map.floors, 7); a.equal(Object.keys(run.map.nodes).length, 3 + 3 + 2 + 3 + 2 + 3 + 1);
var pk3 = []; sc.traverse(o => { if (o.userData.node) pk3.push(o); }); a.ok(pk3.length >= 16); up3(0.016);
var tp = TT.LPMap.towerArrive(3); a.equal(tp.length, 5); a.ok(Math.abs(tp[2].y - tp[1].y - 1.8) < 1e-9); up3(1); up3(1); up3(1); up3(1);
var tr = {}; sc.traverse(o => { if (o.userData && o.userData.fg) tr = o.userData.fg; }); a.equal(Object.keys(tr).length, 7); a.equal(Object.keys(tr).filter(k => tr[k].visible).length, 1);
def.leave(); TT.LPMap.level = 'forest'; run.level = 'forest';
console.log('MAP3D OK');
