// Prueba de humo del estilo low poly con un THREE falso (no dibuja): todos los modelos se crean y la vista 3D anima ataque, paso, daño y muerte sin errores.
global.window = global; global.TT = {}; global.location = { search: '' }; global.localStorage = { getItem() { return null; }, setItem() {} };
class V { constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; } set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; } copy(o) { this.x = o.x; this.y = o.y; this.z = o.z; return this; } clone() { return new V(this.x, this.y, this.z); } lerpVectors(a, b, t) { this.x = a.x + (b.x - a.x) * t; this.y = a.y + (b.y - a.y) * t; this.z = a.z + (b.z - a.z) * t; return this; } setScalar(s) { this.x = this.y = this.z = s; return this; } multiplyScalar(s) { this.x *= s; this.y *= s; this.z *= s; return this; } }
class O { constructor() { this.position = new V(); this.rotation = new V(); this.scale = new V(1, 1, 1); this.children = []; this.userData = {}; this.visible = true; } add(...a) { this.children.push(...a); return this; } traverse(f) { f(this); this.children.forEach(c => c.traverse && c.traverse(f)); } }
class Mat { constructor(o = {}) { Object.assign(this, o); this.emissive = { h: o.emissive || 0, setHex(h) { this.h = h; }, getHex() { return this.h; } }; this.userData = {}; this.color = { setHex() {} }; } }
const G = class { constructor() {} };
global.THREE = { Vector3: V, Group: O, Mesh: class extends O { constructor(g, m) { super(); this.geometry = g; this.material = m; } }, MeshStandardMaterial: Mat, MeshBasicMaterial: Mat, MeshLambertMaterial: Mat,
  BoxGeometry: G, CylinderGeometry: G, ConeGeometry: G, SphereGeometry: G, IcosahedronGeometry: G, TorusGeometry: G, RingGeometry: G, PlaneGeometry: G };
['palette', 'mapdata', 'balance', 'skills', 'party', 'perks', 'relics', 'save', 'encounters', 'units', 'anim', 'lpdavid', 'lpchar', 'lpprops', 'lphub', 'unitview3d'].forEach(f => require('../js/' + f + '.js'));
// David usa orientación por cuaternión y base: se amplía el THREE falso.
Object.assign(V.prototype, { sub() { return this; }, addScaledVector() { return this; }, normalize() { return this; }, length() { return 1; }, crossVectors() { return this; } });
var q0 = Object.getOwnPropertyDescriptor(O.prototype, 'quaternion') || { get() { return this._q || (this._q = { setFromUnitVectors() {}, setFromRotationMatrix() {} }); } };
Object.defineProperty(O.prototype, 'quaternion', q0); THREE.Matrix4 = class { makeBasis() { return this; } };
var a = require('assert');
['warrior', 'traveler'].forEach(t => { var P = TT.LPChar.make(t).P; ['legL', 'legR', 'body', 'head', 'armL', 'armR', 'hold', 'kneeL', 'kneeR', 'elbowL', 'elbowR'].forEach(k => a.ok(P[k], t + ' ' + k)); });
TT.Sprites = { shadow() { return {}; } }; TT.Audio = { play() {} }; TT.Impact = { burst() {} };
a.equal(TT.LP, true);
Object.keys(TT.LPChar.types).forEach(t => { var c = TT.LPChar.make(t); a.ok(c.g.children.length >= 3 && c.mats.length > 4, t); });
['tree', 'rock'].forEach(k => a.ok(TT.LPProps[k](3).children.length >= 2)); a.ok(TT.LPProps.torch().flame);
TT.Units.init({ id: 't', heroes: [{ id: 'warrior', x: 4, y: 7 }, { id: 'archer', x: 3, y: 7 }, { id: 'mage', x: 2, y: 7 }, { id: 'cleric', x: 5, y: 7 }],
  enemies: [{ type: 'soldier', x: 4, y: 5 }, { type: 'crossbow', id: 'c1', x: 5, y: 5 }, { type: 'sorcerer', x: 3, y: 5 }, { type: 'captain', x: 2, y: 4 }] });
var view = TT.UnitView3D.build({ add() {} }), u0 = TT.Units.list[0], t = 0, step = n => { for (var i = 0; i < n; i++) { t += 0.016; view.update(0.016, 0, t); } };
a.equal(view.picks.length, 8); step(5);
['slash', 'stab', 'shield', 'whirl', 'taunt', 'shot', 'aimed', 'rain', 'flame', 'fireball', 'heal'].forEach(id => { view.attack(u0, id); a.ok(view.busy()); step(80); a.ok(!view.busy(), id); });
var done = 0; view.moveAlong(u0, [{ x: 4, y: 6 }, { x: 4, y: 5 }], () => done++); step(80); a.equal(done, 1);
view.flash(TT.Units.list[4]); step(30); view.kill(TT.Units.list[5]); step(90); a.equal(view.items[5].group.visible, false);
var sc = new THREE.Group(), hb = TT.LPHub.build(sc); ['house', 'smith', 'bar', 'gate'].forEach(k => { a.ok(hb.list[k].pick.userData.hub === k, k); hb.bump(k); });
for (var i = 0; i < 40; i++) hb.update(0.016, i * 0.016); a.ok(TT.LPChar.make('herrero').g && TT.LPChar.make('posadera').g);
console.log('LP OK');
