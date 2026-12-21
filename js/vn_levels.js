// Escenas visuales de los niveles 2 a 5 y del final (guion en js/story_levels.js). Reutilizan el entorno y la escena del bosque (js/vn_forest.js) con otra hora del día y otros personajes. Solo vista.
window.TT = window.TT || {};
TT.VNScenes = TT.VNScenes || {};
(function () {
  var F = TT.VNForest, C = F.cast, CAST = Object.assign({}, C.CAST, { Helen: { type: 'mage', side: 'R' }, Martha: { type: 'cleric', side: 'R' }, Gorthak: { type: 'orcboss', side: 'R' }, Malakor: { type: 'malakor', side: 'R' }, David: { type: 'traveler', side: 'R' } });
  var gorthak = function () { return TT.LPModels.orcboss(); }, malakor = function () { return TT.LPModels.malakor(); }, david = function () { return TT.LPModels.traveler(); };
  var trio = function (extra) { return Object.assign({ Tom: { m: C.tom, p: [-1.8, 0.4, 0.9] }, Mate: { m: C.friend, p: [-3.2, 0.9, 0.8] }, John: { m: C.john, p: [0.3, 0.2, -0.6] } }, extra || {}); };
  function def(id, mood, env, extra, cam, noM2) { TT.VNScenes[id] = { cast: CAST, build: function (cv) { return F.scene(cv, { mood: mood, env: env, cam: cam || [6.0, 1.6, 1.0], cast: trio(extra), noM2: noM2 }); } }; }
  var newM = function () { return TT.LPModels.mage(true); }, newC = function () { return TT.LPModels.cleric(true); };
  def('fourthM', 'dusk', null, { Helen: { m: newM, p: [2.8, 0.3, -1.2], walk: [9.5, 0], late: true } }, null, true);
  def('fourthC', 'dusk', null, { Martha: { m: newC, p: [2.8, 0.3, -1.2], walk: [9.5, 0], late: true } }, null, true);
  def('orcs', 'dusk', { kind: 'orcs' });
  def('gorthak', 'night', { clock: [0.3, 1.9], kind: 'orcs' }, { Gorthak: { m: gorthak, p: [2.6, -1.0, -1.0], crouch: true } });
  def('graves', 'night', { kind: 'grave' });
  def('valdrek', 'night', { clock: [0.3, 1.9], kind: 'grave' });
  def('cavern', 'night', { kind: 'cavern' });
  def('ghostend', 'night', { clock: [0.3, 1.9], kind: 'cavern' });
  def('tower', 'dusk', { kind: 'tower' });
  def('malakor1', 'night', { kind: 'tower' }, { Malakor: { m: malakor, p: [2.8, -1.4, -1.0] } });
  def('ending', 'dawn', { kind: 'tower' }, { David: { m: david, p: [1.4, 0.0, -1.1] }, Malakor: { m: malakor, p: [3.6, -1.6, -1.2], crouch: true } });
})();
// FIN DE ARCHIVO
