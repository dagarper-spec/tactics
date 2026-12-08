// Insignias sobre las unidades: RETIRADAS. Escudos, debilidades, ROTO y Potenciar se muestran ahora en la caja de información de abajo (TT.HUD.card).
// Se mantiene el mismo contrato (build → { refresh, update }) para que la batalla y la selección no cambien.
window.TT = window.TT || {};
(function () {
  TT.Badges = { build: function () { return { refresh: function () {}, update: function () {} }; } };
})();
// FIN DE ARCHIVO
