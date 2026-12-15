// Amplía el THREE falso de las pruebas con lo que usan los modelos del usuario y las habilidades de Tom (vectores, cuaterniones, soportes, partículas y malla de estela).
module.exports = function (T) {
  var V = T.Vector3.prototype, O = Object.getPrototypeOf(new T.Group()).constructor.prototype;
  ['add', 'sub', 'addScaledVector', 'normalize', 'crossVectors', 'multiplyScalar'].forEach(k => V[k] = function () { return this; });
  V.length = function () { return 1; };
  V.lerpVectors = function (a, b, u) { this.x = a.x + (b.x - a.x) * u; this.y = a.y + (b.y - a.y) * u; this.z = a.z + (b.z - a.z) * u; return this; };
  V.distanceTo = function (o) { return Math.hypot(this.x - o.x, this.y - o.y, this.z - o.z); };
  if (!V.setScalar) V.setScalar = function (s) { return this.set(s, s, s); };
  class Q { constructor() { this.x = 0; this.y = 0; this.z = 0; this.w = 1; } set() { return this; } copy() { return this; } clone() { return new Q(); } slerp() { return this; } multiply() { return this; } invert() { return this; } setFromEuler() { return this; } setFromUnitVectors() { return this; } setFromRotationMatrix() { return this; } }
  Object.defineProperty(O, 'quaternion', { get() { return this._q || (this._q = new Q()); } });
  O.remove = function (c) { this.children = this.children.filter(x => x !== c); };
  O.add = function () { for (var c of arguments) { if (c.parent && c.parent.children) c.parent.children = c.parent.children.filter(x => x !== c); c.parent = this; this.children.push(c); } return this; };
  O.attach = function (c) { this.add(c); return this; };
  O.updateMatrixWorld = function () {};
  O.getWorldPosition = function (v) { return v.set(0, 0, 0); }; O.getWorldQuaternion = function (q) { return q; };
  O.localToWorld = function (v) { return v; }; O.lookAt = function () { return this; }; O.clone = function () { return new this.constructor(this.geometry, this.material); };
  T.PointLight = class extends T.Group { constructor() { super(); this.intensity = 0; this.color = { setHex() {} }; } };
  T.Euler = class { set() { return this; } };
  O.updateWorldMatrix = function () {}; V.transformDirection = function () { return this; };
  T.Matrix4 = class { makeBasis() { return this; } };
  T.Quaternion = Q; T.Object3D = T.Object3D || T.Group;
  T.Vector2 = class { constructor() { this.x = 0; this.y = 0; } set() { return this; } };
  T.BufferGeometry = T.BufferGeometry || class { constructor() { this.attributes = {}; } setAttribute(n, a) { this.attributes[n] = a; } setIndex() {} setDrawRange() {} dispose() {} };
  T.BufferAttribute = class { constructor(a) { this.array = a; } };
  T.ShaderMaterial = class { constructor(o) { Object.assign(this, o); this.color = { setHex() {} }; } };
  T.Points = class extends T.Group { constructor(g, m) { super(); this.geometry = g; this.material = m; } };
  ['CircleGeometry', 'TetrahedronGeometry', 'OctahedronGeometry', 'DodecahedronGeometry'].forEach(k => T[k] = T[k] || T.PlaneGeometry);
  T.Color = T.Color || class { constructor() { this.r = this.g = this.b = 1; } set() { return this; } setRGB(r, g, b) { this.r = r; this.g = g; this.b = b; return this; } };
  Object.assign(T.Color.prototype, { getHex() { return this.h || 0; }, setHex(h) { this.h = h; return this; } });
  O.updateMatrix = function () { this.matrix = this.matrix || {}; };
  T.InstancedMesh = class extends T.Group { constructor(g, m, n) { super(); this.geometry = g; this.material = m; this.count = n; this.n = { m: 0, c: 0 }; this.instanceMatrix = {}; this.instanceColor = {}; } setMatrixAt() { this.n.m++; } setColorAt() { this.n.c++; } };
  T.MeshLambertMaterial = T.MeshLambertMaterial || class { constructor(o) { Object.assign(this, o); } dispose() {} };
  Object.assign(T, { noMerge: true, AdditiveBlending: 2, NormalBlending: 1, DoubleSide: 2 });
};
// FIN DE ARCHIVO
