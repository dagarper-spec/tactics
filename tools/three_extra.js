// Amplía el THREE falso de las pruebas con lo que usan los modelos del usuario (vectores, cuaterniones y quitar hijos).
module.exports = function (T) {
  var V = T.Vector3.prototype, O = Object.getPrototypeOf(new T.Group()).constructor.prototype;
  ['sub', 'addScaledVector', 'normalize', 'crossVectors'].forEach(k => V[k] = function () { return this; });
  V.length = function () { return 1; };
  Object.defineProperty(O, 'quaternion', { get() { return this._q || (this._q = { setFromUnitVectors() {}, setFromRotationMatrix() {} }); } });
  O.remove = function (c) { this.children = this.children.filter(x => x !== c); };
  T.Matrix4 = class { makeBasis() { return this; } };
};
// FIN DE ARCHIVO
