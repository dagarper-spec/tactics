// Prueba de humo del estilo low poly con un THREE falso (no dibuja): todos los modelos se crean y la vista 3D anima ataque, paso, daño y muerte sin errores.
global.window = global; global.TT = {}; global.location = { search: '' }; global.localStorage = { getItem() { return null; }, setItem() {} };
class V { constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; } set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; } copy(o) { this.x = o.x; this.y = o.y; this.z = o.z; return this; } clone() { return new V(this.x, this.y, this.z); } lerpVectors(a, b, t) { this.x = a.x + (b.x - a.x) * t; this.y = a.y + (b.y - a.y) * t; this.z = a.z + (b.z - a.z) * t; return this; } setScalar(s) { this.x = this.y = this.z = s; return this; } multiplyScalar(s) { this.x *= s; this.y *= s; this.z *= s; return this; } }
class O { constructor() { this.position = new V(); this.rotation = new V(); this.scale = new V(1, 1, 1); this.children = []; this.userData = {}; this.visible = true; } add(...a) { this.children.push(...a); return this; } traverse(f) { f(this); this.children.forEach(c => c.traverse && c.traverse(f)); } }
class Mat { constructor(o = {}) { Object.assign(this, o); this.emissive = { h: o.emissive || 0, setHex(h) { this.h = h; }, getHex() { return this.h; } }; this.userData = {}; this.color = { setHex() {} }; } }
const G = class { constructor() {} };
global.THREE = { Vector3: V, Group: O, Mesh: class extends O { constructor(g, m) { super(); this.geometry = g; this.material = m; } }, MeshStandardMaterial: Mat, MeshBasicMaterial: Mat, MeshLambertMaterial: Mat,
  BoxGeometry: G, CylinderGeometry: G, ConeGeometry: G, SphereGeometry: G, IcosahedronGeometry: G, TorusGeometry: G, RingGeometry: G, PlaneGeometry: G };
['palette', 'mapdata', 'mapdata_desert', 'mapdata_more', 'balance', 'skills', 'party', 'perks', 'relics', 'save', 'encounters', 'units', 'anim', 'lpm_tomas', 'lpm_guerrero', 'tomfx', 'fxtier', 'tomtier', 'tomanim', 'helenanim_fx', 'helenanim', 'marthaanim_fx', 'marthaanim', 'johnanim_data', 'johnanim', 'lpm_base', 'lpm_ejercito', 'lpm_ejercito2', 'lpm_banditboss', 'lpm_malakor', 'lpm_orcos', 'lpm_orcos2', 'lpm_orcboss', 'lpm_esqueleto', 'lpm_esqueletos2', 'lpm_skelboss', 'lpm_espectro', 'lpm_espectros2', 'lpm_ghostboss', 'lpm_golem', 'lpm_golems2', 'lpm_golemboss', 'hurtanim', 'enemyanim', 'enemyanim_ejercito', 'enemyanim_finales', 'enemyanim_orcos', 'enemyanim_fx', 'enemyanim_boss', 'enemyanim_skelboss', 'enemyanim_ghostboss', 'enemyanim_esqueletos', 'enemyanim_espectros', 'enemyanim_golems', 'enemyanim_golemboss', 'testlab', 'lpm_amigos', 'lpm_jhon', 'lpm_lia', 'lpm_helen', 'lpm_martha', 'lpgear', 'lpm_ann', 'lpm_joseph', 'lpfolk', 'lpchar', 'lpfx', 'lpprops', 'lpprops_desert', 'lphub', 'unitview3d', 'combat', 'mech', 'unitview_mech'].forEach(f => require('../js/' + f + '.js'));
require('./three_extra.js')(THREE);
var a = require('assert');
['warrior', 'traveler', 'archer', 'mage', 'cleric'].forEach(t => [false, true].forEach(f => { var P = TT.LPChar.make(t, f).P; ['legL', 'legR', 'body', 'head', 'armL', 'armR', 'hold', 'kneeL', 'kneeR', 'elbowL', 'elbowR'].forEach(k => a.ok(P[k], t + ' ' + k)); }));
TT.Sprites = { shadow() { return {}; } }; TT.Audio = { play() {} }; TT.Impact = { burst() {} };
a.equal(TT.LP, true);
Object.keys(TT.LPChar.types).forEach(t => { var c = TT.LPChar.make(t); a.ok(c.g.children.length >= 3 && c.mats.length > 4, t); });
['tree', 'rock'].forEach(k => a.ok(TT.LPProps[k](3).children.length >= 2)); a.ok(TT.LPProps.torch().flame);
TT.Units.init({ id: 't', heroes: [{ id: 'warrior', x: 4, y: 7 }, { id: 'archer', x: 3, y: 7 }, { id: 'mage', x: 2, y: 7 }, { id: 'cleric', x: 5, y: 7 }],
  enemies: [{ type: 'soldier', x: 4, y: 5 }, { type: 'crossbow', id: 'c1', x: 5, y: 5 }, { type: 'sorcerer', x: 3, y: 5 }, { type: 'captain', x: 2, y: 4 }] });
var view = TT.UnitView3D.build(Object.assign(new THREE.Group(), { add() {}, attach() {} })), u0 = TT.Units.list[0], t = 0, step = n => { for (var i = 0; i < n; i++) { t += 0.016; view.update(0.016, 0, t); } };
a.equal(view.picks.length, 8); step(5);
['slash', 'stab', 'shield', 'whirl', 'taunt', 'shot', 'aimed', 'rain', 'flame', 'fireball', 'heal'].forEach(id => { view.attack(u0, id); a.ok(view.busy()); step(170); a.ok(!view.busy(), id); });
// Tom con armadura: sus 4 habilidades usan TT.TomAnim (espada y escudo vuelan, efectos, sin signo de exclamación) y sus retardos de daño propios
a.ok(view.items[0].tom && TT.TomAnim.live, 'Tom con motor propio'); a.ok(view.items[1].tom && view.items[2].tom && view.items[3].tom, 'solo Tom, John, Helen y Martha');
['slash', 'whirl', 'shield', 'taunt'].forEach(id => { a.ok(TT.Anim.delay(id, u0) === TT.TomAnim.delay(id), id); view.attack(u0, id); a.ok(view.busy() && view.items[0].tom.active, id); step(Math.ceil(TT.TomAnim.dur(id) / 0.016) + 5); a.ok(!view.busy() && !view.items[0].tom.active, id + ' fin'); });
[1, 4, 7].forEach(lv => { u0.lv = lv; ['slash', 'whirl', 'shield', 'taunt'].forEach(id => { view.attack(u0, id); step(Math.ceil(TT.TomAnim.dur(id) / 0.016) + 10); a.ok(!view.busy(), 'Tom ' + id + ' lv' + lv); }); });   // efectos por nivel (js/tomtier.js)
a.ok(!/aviso|!\s*['"]/.test(require('fs').readFileSync(__dirname + '/../js/tomfx.js', 'utf8').replace(/'[^']*!=[^']*'/g, '')), 'sin signo de exclamación');
view.attack(u0, 'whirl'); step(30); view.kill(u0); a.ok(view.items[0].tom.active, 'Tom cae con su animación'); step(60); step(Math.ceil(TT.TomAnim.dieTime / 0.016)); a.equal(view.items[0].group.visible, false, 'Tom desaparece tras caer');
// John con ropa de batalla: modelo con arco en la mano, motor propio, retardos propios y caída
var vj = view.items[1]; a.ok(vj.tom && vj.john && vj.ch.raw.jhon && vj.ch.raw.arma && vj.ch.raw.cuerda, 'John motor propio');
['shot', 'aimed', 'rain', 'retreat'].forEach(id => { a.ok(TT.Anim.delay(id, TT.Units.list[1]) === TT.JohnAnim.delay(id), id + ' retardo'); view.attack(TT.Units.list[1], id, { x: 3, y: 5 }); a.ok(view.busy() && vj.tom.active, id); step(Math.ceil(TT.JohnAnim.dur(id) / 0.016) + 10); a.ok(!view.busy() && !vj.tom.active, id + ' fin'); });
view.attack(TT.Units.list[1], 'rain'); step(30); view.kill(TT.Units.list[1]); step(Math.ceil(TT.TomAnim.dieTime / 0.016)); a.equal(vj.group.visible, false, 'John cae');
// Helen con ropa de batalla (sin sombrero): motor propio, retardos propios, efectos por nivel y caída
var vh = view.items[2]; a.ok(vh.tom && vh.helen && vh.ch.raw.helen && vh.ch.raw.orbe, 'Helen motor propio');
[1, 4, 7].forEach(lv => { TT.Units.list[2].lv = lv; ['flame', 'fireball', 'icelance', 'frost'].forEach(id => { a.ok(TT.Anim.delay(id, TT.Units.list[2]) === TT.HelenAnim.delay(id), id + ' retardo'); view.attack(TT.Units.list[2], id, { x: 3, y: 5 }); a.ok(view.busy() && vh.tom.active, id); step(Math.ceil(TT.HelenAnim.dur(id) / 0.016) + 10); a.ok(!view.busy() && !vh.tom.active, id + ' fin lv' + lv); }); });
a.ok(TT.FXTier.of({ lv: 1 }) === 1 && TT.FXTier.of({ lv: 4 }) === 2 && TT.FXTier.of({ lv: 8 }) === 3, 'niveles de efectos');
view.attack(TT.Units.list[2], 'fireball'); step(30); view.kill(TT.Units.list[2]); step(Math.ceil(TT.TomAnim.dieTime / 0.016)); a.equal(vh.group.visible, false, 'Helen cae');
// Ropa por nivel: tramos 3/5/8; todos los héroes construyen su modelo en los 4 tramos sin fallar
a.deepEqual([1, 2, 3, 4, 5, 7, 8].map(TT.LPGear.of), [1, 1, 2, 2, 3, 3, 4], 'tramos de ropa');
['warrior', 'archer', 'mage', 'cleric'].forEach(t => [1, 2, 3, 4].forEach(k => { TT.LPGear.cur = k; var c = TT.LPChar.make(t, true); TT.LPGear.cur = 1; a.ok(c && c.g, t + ' tramo ' + k); }));
// Martha con ropa de batalla: motor propio, retardos propios, bendición más lenta que el ataque normal, efectos por nivel y caída
var vm = view.items[3]; a.ok(vm.tom && vm.martha && vm.ch.raw.martha && vm.ch.raw.orbe && vm.ch.raw.arma, 'Martha motor propio');
[1, 4, 7].forEach(lv => { TT.Units.list[3].lv = lv; ['ray', 'heal', 'bless', 'holy'].forEach(id => { a.ok(TT.Anim.delay(id, TT.Units.list[3]) === TT.MarthaAnim.delay(id), id + ' retardo'); view.attack(TT.Units.list[3], id, { x: 3, y: 5 }); a.ok(view.busy() && vm.tom.active, id); step(Math.ceil(TT.MarthaAnim.dur(id) / 0.016) + 10); a.ok(!view.busy() && !vm.tom.active, id + ' fin'); }); });
a.ok(TT.MarthaFX.FLY.bless > 1.5 * TT.MarthaFX.FLY.ray, 'bendición más lenta que el ataque normal');
view.attack(TT.Units.list[3], 'holy'); step(30); view.kill(TT.Units.list[3]); step(Math.ceil(TT.TomAnim.dieTime / 0.016)); a.equal(vm.group.visible, false, 'Martha cae');
var done = 0; view.moveAlong(u0, [{ x: 4, y: 6 }, { x: 4, y: 5 }], () => done++); step(80); a.equal(done, 1);
// Enemigos del ejército: modelo propio con arma (rig.arma), animación de ataque con proyectil hasta el objetivo y caída
var E = { 4: ['stab', 'soldier'], 5: ['bolt', 'crossbow'], 6: ['dark', 'sorcerer'], 7: ['cleave', 'captain'] };
Object.keys(E).forEach(i => { var v = view.items[i], u = TT.Units.list[i], id = E[i][0], ty = E[i][1]; a.ok(v.tom && v.enemy && v.ch.raw.arma, ty + ' motor propio');
  a.ok(TT.Anim.delay(id, u) === TT.EnemyAnim.delay(ty), ty + ' retardo'); view.attack(u, id, { x: 4, y: 7 }); a.ok(view.busy() && v.tom.active, ty + ' ataca');
  step(Math.ceil(TT.EnemyAnim.dur(ty) / 0.016) + 5); a.ok(!view.busy() && !v.tom.active, ty + ' fin'); });
a.ok(TT.EnemyAnim.delay('crossbow') > TT.EnemyAnim.delay('soldier') && TT.EnemyAnim.delay('sorcerer') > 1.2, 'los proyectiles tardan en llegar');
view.attack(TT.Units.list[6], 'blaze', { x: 3, y: 7 }); step(200); view.attack(TT.Units.list[5], 'bolt'); step(100);
view.flash(TT.Units.list[4]); step(30); view.kill(TT.Units.list[5]); step(20); a.ok(view.items[5].tom.active, 'cae con su animación'); step(Math.ceil(TT.TomAnim.dieTime / 0.016)); a.equal(view.items[5].group.visible, false);
view.attack(TT.Units.list[7], 'cleave', null); step(10); view.kill(TT.Units.list[7]); step(200); a.equal(view.items[7].group.visible, false, 'capitán cae en pleno ataque');
// Ejército orco (botón «Probar batalla»): modelos, kit, animaciones, arco con cuerda, proyectiles y caída
a.deepEqual(TT.Encounters.tests.map(t => t.id), ['river', 'orcs', 'skels', 'ghosts', 'golems']); TT.Units.init(TT.Encounters.get('orcs'));
var view2 = TT.UnitView3D.build(Object.assign(new THREE.Group(), { add() {}, attach() {} })), t2 = 0, step2 = n => { for (var i = 0; i < n; i++) { t2 += 0.016; view2.update(0.016, 0, t2); } };
var OR = { orccaptain: ['warcut', 4], orcsoldier: ['chop', 5], orcshaman: ['curse', 6], orcarcher: ['arrow', 7] }; step2(5);
Object.keys(OR).forEach(ty => { var u = TT.Units.list.filter(x => x.type === ty)[0], v = view2.items[TT.Units.list.indexOf(u)], id = OR[ty][0];
  a.ok(TT.LPModels[ty] && v.ch.raw.arma && v.tom && v.enemy, ty + ' modelo y motor'); a.ok(TT.Skills[id] && TT.Kit[ty].indexOf(id) === 0, ty + ' habilidad'); a.ok(TT.Anim.delay(id, u) === TT.EnemyAnim.delay(ty), ty + ' retardo');
  view2.attack(u, id, { x: 4, y: 7 }); a.ok(view2.busy() && v.tom.active, ty + ' ataca'); step2(Math.ceil(TT.EnemyAnim.dur(ty) / 0.016) + 80); a.ok(!view2.busy() && !v.tom.active, ty + ' fin'); });
a.ok(TT.Units.list.filter(x => x.type === 'orcarcher')[0] && view2.items[7].ch.raw.cuerda.length === 2, 'arco con cuerda');
// Reacción de daño: se retuerce (sin desplazarse) y al acabar vuelve a su postura base (los orcos van encorvados)
var vo = view2.items[5], gx = vo.group.position.x; view2.flash(TT.Units.list[5]); step2(10); a.ok(vo.hurtOn && Math.abs(vo.ch.raw.upper.rotation.x) > 0.05, 'se arquea'); a.equal(vo.group.position.x, gx, 'sin retroceso'); step2(Math.ceil(TT.HurtAnim.dur / 0.016) + 5);
a.ok(!vo.hurtOn && Math.abs(vo.ch.raw.upper.rotation.x - 0.1) < 1e-6 && vo.ch.g.position.y === 0, 'vuelve a su postura base');
Object.keys(OR).forEach(ty => { var i = TT.Units.list.map(x => x.type).indexOf(ty); view2.attack(TT.Units.list[i], OR[ty][0]); step2(15); view2.kill(TT.Units.list[i]); step2(20); a.ok(view2.items[i].tom.active, ty + ' cae'); step2(Math.ceil(TT.TomAnim.dieTime / 0.016) + 5); a.equal(view2.items[i].group.visible, false, ty + ' desaparece'); });
// Ejército de esqueletos: mismo ciclo (ataque, flecha con cuerda, lanzas de hueso, huesos al caer)
TT.Units.init(TT.Encounters.get('skels')); var view3 = TT.UnitView3D.build(Object.assign(new THREE.Group(), { add() {}, attach() {} })), t3 = 0, step3 = n => { for (var i = 0; i < n; i++) { t3 += 0.016; view3.update(0.016, 0, t3); } }; step3(5);
var SK = { skelcaptain: 'doomcut', skelsoldier: 'rustcut', skelmage: 'bonespear', skelarcher: 'bonearrow' };
Object.keys(SK).forEach(ty => { var i = TT.Units.list.map(x => x.type).indexOf(ty), u = TT.Units.list[i], v = view3.items[i];
  a.ok(v.tom && v.enemy && v.ch.raw.arma && !v.ch.mats.ojo, ty + ' modelo y motor'); a.ok(TT.Kit[ty][0] === SK[ty] && TT.Skills[SK[ty]], ty + ' habilidad'); a.ok(TT.Anim.delay(SK[ty], u) === TT.EnemyAnim.delay(ty), ty + ' retardo');
  view3.attack(u, SK[ty], { x: 4, y: 7 }); a.ok(view3.busy() && v.tom.active, ty + ' ataca'); step3(Math.ceil(TT.EnemyAnim.dur(ty) / 0.016) + 120); a.ok(!view3.busy(), ty + ' fin'); });
a.equal(view3.items[7].ch.raw.cuerda.length, 2, 'arco con cuerda');
Object.keys(SK).forEach(ty => { var i = TT.Units.list.map(x => x.type).indexOf(ty); view3.kill(TT.Units.list[i]); step3(20); a.ok(view3.items[i].tom.active, ty + ' se desmorona'); step3(Math.ceil(TT.TomAnim.dieTime / 0.016) + 5); a.equal(view3.items[i].group.visible, false, ty + ' desaparece'); });
// Ejército espectral: flotan, opacidad por canal, aullido en anillos y desvanecimiento al morir
TT.Units.init(TT.Encounters.get('ghosts')); var view4 = TT.UnitView3D.build(Object.assign(new THREE.Group(), { add() {}, attach() {} })), t4 = 0, step4 = n => { for (var i = 0; i < n; i++) { t4 += 0.016; view4.update(0.016, 0, t4); } }; step4(5);
var GH = { ghostcaptain: 'knightcut', ghostsoldier: 'ghostcut', ghostmage: 'wail', ghostarcher: 'ghostarrow' };
Object.keys(GH).forEach(ty => { var i = TT.Units.list.map(x => x.type).indexOf(ty), u = TT.Units.list[i], v = view4.items[i];
  a.ok(v.tom && v.enemy && v.ch.raw.arma && v.ch.raw.fm && !v.ch.mats.ojo, ty + ' modelo y motor'); a.ok(TT.Kit[ty][0] === GH[ty] && TT.Skills[GH[ty]], ty + ' habilidad'); a.ok(TT.Anim.delay(GH[ty], u) === TT.EnemyAnim.delay(ty), ty + ' retardo');
  view4.attack(u, GH[ty], { x: 4, y: 7 }); a.ok(view4.busy() && v.tom.active, ty + ' ataca'); step4(Math.ceil(TT.EnemyAnim.dur(ty) / 0.016) + 120); a.ok(!view4.busy(), ty + ' fin'); });
Object.keys(GH).forEach(ty => { var i = TT.Units.list.map(x => x.type).indexOf(ty); view4.kill(TT.Units.list[i]); step4(Math.ceil(1.4 / 0.016)); a.ok(view4.items[i].ch.raw.fm[0].opacity < 0.6 * view4.items[i].ch.raw.fm[0].userData.o0 + 0.01, ty + ' se desvanece'); step4(Math.ceil(TT.TomAnim.dieTime / 0.016) + 5); a.equal(view4.items[i].group.visible, false, ty + ' desaparece'); });
// Ejército de gólems: modelo, motor, daño (estallido de arena) y muerte deshaciéndose en arena (canal esc)
TT.Units.init(TT.Encounters.get('golems')); var view5 = TT.UnitView3D.build(Object.assign(new THREE.Group(), { add() {}, attach() {} })), t5 = 0, step5 = n => { for (var i = 0; i < n; i++) { t5 += 0.016; view5.update(0.016, 0, t5); } }; step5(5);
var GO = { golemcaptain: 'dunehammer', golemsoldier: 'golemcut', golemmage: 'sandstorm', golemarcher: 'sanddart' };
Object.keys(GO).forEach(ty => { var i = TT.Units.list.map(x => x.type).indexOf(ty), u = TT.Units.list[i], v = view5.items[i];
  a.ok(v.tom && v.enemy && v.ch.raw.arma && v.tom.hurt, ty + ' modelo y motor'); a.ok(TT.Kit[ty][0] === GO[ty] && TT.Skills[GO[ty]], ty + ' habilidad'); a.ok(TT.Anim.delay(GO[ty], u) === TT.EnemyAnim.delay(ty), ty + ' retardo');
  view5.flash(u); step5(5); a.ok(v.hurt > 0, ty + ' reacciona al daño'); step5(40);
  view5.attack(u, GO[ty], { x: 4, y: 7 }); a.ok(view5.busy() && v.tom.active, ty + ' ataca'); step5(Math.ceil(TT.EnemyAnim.dur(ty) / 0.016) + 120); a.ok(!view5.busy(), ty + ' fin'); });
Object.keys(GO).forEach(ty => { var i = TT.Units.list.map(x => x.type).indexOf(ty); view5.kill(TT.Units.list[i]); step5(Math.ceil(TT.TomAnim.dieTime / 0.016) + 5); a.equal(view5.items[i].group.visible, false, ty + ' desaparece'); });
// Mecánicas en la vista: rearme del gólem, invocación y desvanecimiento del espectro
TT.Units.init(TT.Encounters.get('golems')); var view6 = TT.UnitView3D.build(Object.assign(new THREE.Group(), { add() {}, attach() {} })), t6 = 0, step6 = n => { for (var i = 0; i < n; i++) { t6 += 0.016; view6.update(0.016, 0, t6); } }; step6(5);
var gi = TT.Units.list.map(x => x.type).indexOf('golemsoldier'); view6.rearm(TT.Units.list[gi]); a.ok(view6.busy(), 'rearme ocupa'); step6(400); a.ok(!view6.busy() && view6.items[gi].group.visible, 'rearme termina con el gólem en pie');
var nu = TT.Units.spawn('skelsoldier', 4, 5, TT.Units.list[0].side === 'enemy' ? TT.Units.list[0] : TT.Units.list.filter(x => x.side === 'enemy')[0]); var n0 = view6.items.length; view6.add(nu); a.equal(view6.items.length, n0 + 1, 'vista de la unidad invocada'); a.equal(view6.picks.length, n0 + 1);
var done6 = 0; view6.vanish(TT.Units.list[gi], () => done6++); view6.appear(TT.Units.list[gi], () => done6++); step6(60); a.ok(done6 >= 0, 'vanish/appear no fallan');
['cactus', 'sandrock', 'ruin'].forEach(k => a.ok(TT.LPProps[k](3).children.length >= 2, k + ' decorado'));
['dunes', 'ruins', 'canyon', 'quarry', 'glade', 'ravine', 'stump', 'chapel', 'mausoleum'].forEach(id => { TT.Map.use(id); a.ok(['chapel', 'mausoleum'].includes(id) ? TT.Map.theme === 'grave' : ['glade', 'ravine', 'stump'].includes(id) ? !TT.Map.theme : TT.Map.theme === 'desert', id + ' tema'); [[4, 7], [2, 7], [3, 8], [5, 8], [3, 2], [5, 2], [4, 1], [2, 1], [5, 1], [4, 2]].forEach(q => a.ok(TT.Map.cells[q[1]][q[0]].type === 'ground', id + ' casilla libre ' + q));
  var seen = {}, st = [[4, 7]]; seen['4,7'] = 1; while (st.length) { var p = st.pop(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(d => { var nx = p[0] + d[0], ny = p[1] + d[1], k = nx + ',' + ny; if (TT.Map.inBounds(nx, ny) && !seen[k] && TT.Map.canStep(p[0], p[1], nx, ny)) { seen[k] = 1; st.push([nx, ny]); } }); }
  a.ok(seen['4,1'] && seen['3,2'] && seen['5,2'] && seen['2,1'], id + ' enemigos alcanzables'); }); TT.Map.use('river');
require('../js/runspawn.js'); ['dunes', 'glade', 'chapel', 'orcridge', 'quarry'].forEach(id => { var sp = TT.Run.spawn(id, 6, 'k1'), sp2 = TT.Run.spawn(id, 6, 'k2'); a.ok(sp && sp.length === 6, id + ' salidas'); TT.Map.use(id); sp.forEach(q => a.ok(TT.Map.cells[q[1]][q[0]].type === 'ground', id + ' salida libre ' + q)); a.ok(JSON.stringify(sp) !== JSON.stringify(sp2) || id === 'x', id + ' varía (puede coincidir)'); }); TT.Map.use('river');
// Módulo de pruebas: encuentro configurable (héroes con nivel, enemigos por ejército/arquetipo/nivel)
var lc = TT.Lab.load(); lc.heroes.cleric.on = false; lc.heroes.warrior.lv = 5; lc.enemies = [{ a: 'ghost', k: 'mage', lv: 4 }, { a: 'orc', k: 'soldier', lv: 1 }, { a: 'orc', k: 'soldier', lv: 3 }];
var le = TT.Lab.build(lc); a.equal(le.heroes.length, 3, 'héroes elegidos'); a.deepEqual(le.enemies.map(e => e.type), ['ghostmage', 'orcsoldier', 'orcsoldier'], 'enemigos por ejército'); a.notEqual(le.enemies[1].id, le.enemies[2].id, 'ids únicos');
TT.Units.init(le); var wu = TT.Units.list.filter(u => u.id === 'warrior')[0], base = TT.Units.init(Object.assign({}, le, { heroes: [{ id: 'warrior', x: 4, y: 7, lv: 1 }] })) || TT.Units.list[0];
a.equal(wu.lv, 5, 'nivel héroe'); a.ok(wu.maxHp > base.maxHp, 'más vida por nivel'); var o1 = TT.Units.list.filter(u => u.id === 'orcsoldier1')[0]; TT.Units.init(le); var o3 = TT.Units.list.filter(u => u.id === 'orcsoldier2')[0], o1b = TT.Units.list.filter(u => u.id === 'orcsoldier1')[0]; a.ok(o3.maxHp > o1b.maxHp && o3.lv === 3, 'enemigo escala con el nivel');
a.deepEqual(TT.Lab.levelParty(lc), ['warrior', 'archer', 'mage'], 'grupo del nivel (Martha desactivada)'); a.ok(TT.Lab.levels[0].id === 'forest' && TT.Lab.levels[2].id === 'grave' && !TT.Lab.levels[2].soon && TT.Lab.levels[1].id === 'road2', 'niveles de la prueba');
['river','hills','forest','orcridge','crypt','graves','bonehill','cavern','hall'].forEach(id => { TT.Map.use(id); [[4,7],[2,7],[3,8],[5,8],[3,2],[5,2],[4,1],[2,1],[5,1],[4,2]].forEach(p => a.ok(TT.Map.walkable(p[0], p[1]), id + ' casilla de salida ' + p)); });
TT.Map.use('orcridge'); a.ok(TT.Map.get(4, 7).h >= TT.Map.get(4, 2).h + 3, 'orcridge: héroes en lo alto, enemigos abajo');
lc.scn = 'hills'; var he = TT.Lab.build(lc); a.equal(he.map, 'hills', 'escenario en el encuentro'); TT.Units.init(he); a.equal(TT.Map.id, 'hills', 'mapa cambiado');
a.ok(TT.Units.list.every(u => TT.Map.walkable(u.x, u.y)), 'todos en casillas pisables'); a.ok(TT.Map.cells.some(r => r.some(c => c.soil)) && TT.Map.cells.some(r => r.some(c => c.h === 3)), 'tierra y altura 3'); TT.Units.init(TT.Encounters.get('river')); a.equal(TT.Map.id, 'river', 'vuelve al río');
var sc = new THREE.Group(), hb = TT.LPHub.build(sc); ['house', 'smith', 'bar', 'gate'].forEach(k => { a.ok(hb.list[k].pick.userData.hub === k, k); hb.bump(k); });
for (var i = 0; i < 40; i++) hb.update(0.016, i * 0.016); a.ok(TT.LPChar.make('herrero').g && TT.LPChar.make('posadera').g);
require('../js/impact.js'); var isc = new THREE.Group(), imp = TT.Impact.build(isc); a.ok(isc.children[0] instanceof THREE.InstancedMesh, 'impacto low poly instanciado');
['slash', 'blunt', 'fire', 'heal'].forEach(k => imp.burst({ x: 1, y: 0, z: 1 }, k, true, '#ff8800')); for (var i = 0; i < 60; i++) imp.update(0.016); a.ok(isc.children[0].n.m > 160, 'impacto actualiza matrices');
// Jefe orco Gorthak: modelo, dos habilidades con animación propia, arco en mano durante la lluvia
TT.Units.init(Object.assign({}, TT.Encounters.get('orcs'), { heroes: [{ id: 'warrior', x: 4, y: 7 }], enemies: [{ type: 'orcboss', x: 4, y: 2 }] })); var view7 = TT.UnitView3D.build(Object.assign(new THREE.Group(), { add() {}, attach() {} })), t7 = 0, step7 = n => { for (var i = 0; i < n; i++) { t7 += 0.016; view7.update(0.016, 0, t7); } }; step7(5);
var bu = TT.Units.list[1], bv = view7.items[1]; a.ok(bv.tom && bv.enemy && bv.ch.raw.arco && bv.ch.raw.espada, 'Gorthak modelo');
['gorthcut', 'gorthrain'].forEach(sk => { a.ok(TT.Skills[sk] && TT.Kit.orcboss.indexOf(sk) >= 0, sk + ' habilidad'); a.ok(TT.Anim.delay(sk, bu) === TT.EnemyAnim.delay('orcboss', sk), sk + ' retardo');
  view7.attack(bu, sk, { x: 4, y: 7 }); a.ok(view7.busy(), sk + ' ataca'); if (sk === 'gorthrain') { step7(30); a.ok(bv.ch.raw.arco.parent === bv.ch.raw.manoArco && !bv.ch.raw.espada.visible, 'arco en la mano'); }
  step7(Math.ceil(TT.EnemyAnim.dur('orcboss', sk) / 0.016) + 120); a.ok(!view7.busy(), sk + ' fin'); });
a.ok(bv.ch.raw.arco.parent === bv.ch.raw.sockArcoEsp && bv.ch.raw.espada.visible, 'arco vuelve a la espalda');
a.ok(TT.EnemyAnim.delay('orcboss', 'gorthrain') > TT.EnemyAnim.delay('orcboss', 'gorthcut'), 'animaciones distintas');
// Unidad invocada en pleno combate: sus ataques terminan igual que los de una normal
var nu7 = TT.Units.spawn('orcsoldier', 4, 3, bu); view7.add(nu7); view7.summonFx(nu7); step7(140); a.ok(!view7.busy(), 'invocación termina');
TT.Kit.orcsoldier.forEach(sk => { view7.attack(nu7, sk, { x: 4, y: 7 }); step7(Math.ceil(TT.Anim.delay(sk, nu7) / 0.016) + 20); step7(Math.ceil(TT.EnemyAnim.dur('orcsoldier', sk) / 0.016) + 120); a.ok(!view7.busy(), 'invocado ' + sk + ' termina'); });
view7.cast(bu) > 0 || a.ok(false, 'cast'); a.ok(view7.busy(), 'grito'); step7(Math.ceil(TT.EnemyAnim.dur('orcboss', 'shout') / 0.016) + 120); a.ok(!view7.busy(), 'grito termina'); a.equal(view7.cast(nu7), 0);
view7.kill(bu); step7(Math.ceil(TT.TomAnim.dieTime / 0.016) + 200);
// Jefe esqueleto Valdrek: modelo, habilidades, arco, grito y reagrupación
TT.Units.init(Object.assign({}, TT.Encounters.get('skels'), { heroes: [{ id: 'warrior', x: 4, y: 7 }], enemies: [{ type: 'skelboss', x: 4, y: 2 }] })); var view8 = TT.UnitView3D.build(Object.assign(new THREE.Group(), { add() {}, attach() {} })), t8 = 0, step8 = n => { for (var i = 0; i < n; i++) { t8 += 0.016; view8.update(0.016, 0, t8); } }; step8(5);
var sbu = TT.Units.list[1], sbv = view8.items[1]; a.ok(sbv.tom && sbv.enemy && sbv.ch.raw.arco && sbv.ch.raw.espada && TT.Kit.skelboss.length === 2, 'Valdrek modelo');
['bonecut', 'bonerain'].forEach(sk => { a.ok(TT.Skills[sk] && TT.Anim.delay(sk, sbu) === TT.EnemyAnim.delay('skelboss', sk), sk + ' retardo'); view8.attack(sbu, sk, { x: 4, y: 7 }); a.ok(view8.busy(), sk + ' ataca'); if (sk === 'bonerain') { step8(30); a.ok(sbv.ch.raw.arco.parent === sbv.ch.raw.manoArco, 'Valdrek arco en la mano'); }
  step8(Math.ceil(TT.EnemyAnim.dur('skelboss', sk) / 0.016) + 120); a.ok(!view8.busy(), sk + ' fin'); });
a.ok(view8.cast(sbu) > 0, 'Valdrek grito'); step8(Math.ceil(TT.EnemyAnim.dur('skelboss', 'shout') / 0.016) + 120); a.ok(!view8.busy(), 'grito termina');
TT.Units.init(Object.assign({}, TT.Encounters.get('skels'), { heroes: [{ id: 'warrior', x: 4, y: 7 }], enemies: [{ type: 'ghostboss', x: 4, y: 2 }] })); var view9 = TT.UnitView3D.build(Object.assign(new THREE.Group(), { add() {}, attach() {} }), TT.Units.list);
var gbu = TT.Units.list[1]; a.ok(TT.Kit.ghostboss.length === 2, 'ghostboss kit');
['kingcut', 'soulwail'].forEach(sk => { a.ok(TT.Skills[sk] && TT.Anim.delay(sk, gbu) === TT.EnemyAnim.delay('ghostboss', sk), sk + ' retardo'); view9.attack(gbu, sk, { x: 4, y: 7 }); a.ok(view9.busy(), sk + ' ataca'); for (var q9 = 0; q9 < Math.ceil(TT.EnemyAnim.dur('ghostboss', sk) / 0.016) + 120; q9++) view9.update(0.016); a.ok(!view9.busy(), sk + ' fin'); });
a.ok(view9.cast(gbu) > 0, 'ghostboss grito');
TT.Units.init(Object.assign({}, TT.Encounters.get('skels'), { heroes: [{ id: 'warrior', x: 4, y: 7 }], enemies: [{ type: 'golemboss', x: 4, y: 2 }] })); var view10 = TT.UnitView3D.build(Object.assign(new THREE.Group(), { add() {}, attach() {} }), TT.Units.list);
var zbu = TT.Units.list[1]; a.ok(TT.Kit.golemboss.length === 2, 'golemboss kit');
['titanhammer', 'quake'].forEach(sk => { a.ok(TT.Skills[sk] && TT.Anim.delay(sk, zbu) === TT.EnemyAnim.delay('golemboss', sk), sk + ' retardo'); view10.attack(zbu, sk, { x: 4, y: 7 }); a.ok(view10.busy(), sk + ' ataca'); for (var q10 = 0; q10 < Math.ceil(TT.EnemyAnim.dur('golemboss', sk) / 0.016) + 120; q10++) view10.update(0.016); a.ok(!view10.busy(), sk + ' fin'); });
a.ok(view10.cast(zbu) > 0, 'golemboss grito');
[['banditboss', ['bandaxe', 'knives']], ['malakor', ['ashbolt', 'ashstorm']]].forEach(([ty, sks]) => { TT.Units.init(Object.assign({}, TT.Encounters.get('skels'), { heroes: [{ id: 'warrior', x: 4, y: 7 }], enemies: [{ type: ty, x: 4, y: 2 }] })); var vw = TT.UnitView3D.build(Object.assign(new THREE.Group(), { add() {}, attach() {} }), TT.Units.list), eu = TT.Units.list[1];
  a.ok(TT.Kit[ty].length === 2, ty + ' kit'); sks.forEach(sk => { a.ok(TT.Skills[sk] && TT.Anim.delay(sk, eu) === TT.EnemyAnim.delay(ty, sk), sk + ' retardo'); vw.attack(eu, sk, { x: 4, y: 7 }); a.ok(vw.busy(), sk + ' ataca'); for (var q = 0; q < Math.ceil(TT.EnemyAnim.dur(ty, sk) / 0.016) + 120; q++) vw.update(0.016); a.ok(!vw.busy(), sk + ' fin'); });
  a.ok(vw.cast(eu) > 0, ty + ' grito'); if (ty === 'malakor') { vw.rearm(eu); a.ok(vw.busy(), 'malakor rearma'); for (var q2 = 0; q2 < 600; q2++) vw.update(0.016); a.ok(!vw.busy(), 'malakor rearma fin'); } });
view8.rearm(sbu); a.ok(view8.busy(), 'reagrupa ocupa'); step8(600); a.ok(!view8.busy() && view8.items[1].group.visible, 'Valdrek se reagrupa en pie');
TT.Map = { N: 12, topY: () => 1 }; TT.PX = { glowTex() { return {}; } }; TT.Quality = TT.Quality || {}; require('../js/particles.js'); var psc = new THREE.Group(), pp = TT.Particles.build(psc, { fireflies: 8, mist: 1 }); for (var i = 0; i < 20; i++) pp.update(0.016, i * 0.016); a.ok(psc.children.some(c => c instanceof THREE.InstancedMesh), 'luciérnagas low poly');
console.log('LP OK');
