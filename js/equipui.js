// Utilidades comunes de los menús del pueblo (iconos, bonos, textos de habilidad, retratos) y el botón «Equipo» del mapa. Solo DOM.
// Los menús en sí: Casa = js/houseui.js, Herrería y Taberna = js/shopui.js.
window.TT = window.TT || {};
(function () {
  var N = { hp: 'PV', at: 'Ataque', mg: 'Magia', df: 'Defensa', rs: 'Resist.', vl: 'Vel.', mv: 'Mov.' };
  var K = TT.EqKit = { N: N, SL: { weapon: 'Arma', armor: 'Armadura' }, CLS: { warrior: 'Guerrero', archer: 'Arquero', mage: 'Maga', cleric: 'Clériga' } };
  K.mods = function (m) { return Object.keys(m).map(function (k) { return N[k] + ' ' + (m[k] > 0 ? '+' : '') + m[k]; }).join(', '); };
  K.nm = function (s) { return s ? TT.Item(s).name : '(vacío)'; };
  K.btn = function (attr, v, label, on, cls) { return '<button class="mini ' + (cls || '') + '" data-' + attr + '="' + v + '"' + (on === false ? ' disabled' : '') + '>' + label + '</button>'; };
  K.wire = function (root, map) {                              // data-xxx → función(valor)
    Object.keys(map).forEach(function (k) {
      Array.prototype.forEach.call(root.querySelectorAll('[data-' + k + ']'), function (b) { b.onclick = function () { TT.Audio.play('ui_select'); map[k](b.getAttribute('data-' + k)); }; });
    });
  };
  // Icono del kit (hoja 16 px, ampliada x2): [columna, fila].
  K.ic = function (c, r, cls) { return '<span class="kic k' + c + '-' + r + ' ' + (cls || '') + '" style="background-position:-' + c * 32 + 'px -' + r * 32 + 'px"></span>'; };
  K.slotIc = function (it) { return it.slot === 'armor' ? K.ic(5, 6) : /^bow/.test(it.id) ? K.ic(6, 8) : /^staff/.test(it.id) ? K.ic(7, 8) : K.ic(0, 8); };
  K.wIc = function (hero) { return hero === 'archer' ? K.ic(6, 8) : hero === 'mage' || hero === 'cleric' ? K.ic(7, 8) : K.ic(0, 8); };   // icono del arma por defecto de cada héroe
  K.skIcon = function (id) { var k = TT.Skills[id] || {}; var c = k.kind === 'taunt' || id === 'shield' ? [1, 8] : k.heal || k.kind === 'heal' ? [4, 7] : k.type === 'pierce' ? [3, 8] : k.stat === 'mag' || k.type === 'fire' || k.type === 'ice' ? [4, 8] : [0, 8]; return K.ic(c[0], c[1]); };
  // Descripción corta de una habilidad a partir de sus datos.
  var TY = { slash: 'cortante', blunt: 'contundente', pierce: 'perforante', fire: 'fuego', ice: 'hielo', light: 'luz' }, SH = { burst: 'área 3×3', cross: 'en cruz', line: 'en línea', around: 'alrededor', self: 'sobre sí' };
  K.skDesc = function (id) {
    var k = TT.Skills[id], p = [];
    p.push(k.kind === 'heal' ? 'Cura a un aliado' : k.kind === 'bless' ? 'Potencia a un aliado' : k.kind === 'taunt' ? 'Atrae a los enemigos cercanos' : k.kind === 'mix' ? 'Daña a enemigos y cura a aliados' : 'Daño ' + (TY[k.type] || '') + (k.stat === 'mag' ? ' mágico' : ''));
    if (k.shape && SH[k.shape] && k.kind !== 'taunt') p.push(SH[k.shape]); if (k.range && k.kind !== 'taunt') p.push('alcance ' + k.range); if (k.cd) p.push('recarga ' + k.cd);
    return p.join(' · ');
  };
  // Retrato de un héroe como imagen (busto 3D); sin WebGL, un círculo con la inicial.
  var pics = {};
  K.pic = function (cls, size, cls2) {
    var src = pics[cls];
    if (src === undefined) { try { var c = TT.LPPortrait && TT.LPPortrait.get(cls, 96); src = c ? c.toDataURL() : null; } catch (e) { src = null; } if (src) pics[cls] = src; }
    return src ? '<img class="hh-pic ' + (cls2 || '') + '" style="width:' + size + 'px;height:' + size + 'px" src="' + src + '" alt="">' : '<span class="hh-pic hh-ini ' + (cls2 || '') + '" style="width:' + size + 'px;height:' + size + 'px;line-height:' + size + 'px">' + (TT.Party.get(cls).name || '?').charAt(0) + '</span>';
  };
  // Puntos de habilidad que se pueden gastar: 0 si ya se han aprendido todas las habilidades (el aviso rojo no debe salir).
  K.sp = function (q) { return (q.sp || 0) > 0 && TT.Kit[q.cls].some(function (s, i) { return i > 0 && (q.skills || []).indexOf(s) < 0; }) ? q.sp : 0; };
  K.pending = function () { var n = 0; ['warrior', 'archer', 'mage', 'cleric'].forEach(function (id) { var q = TT.Party.get(id); n += K.sp(q) + (q.pk || 0) + (TT.Party.canLevel(id) ? 1 : 0); }); return n; };

  // Botón «Equipo» de la barra superior (solo en el mapa de la run): abre la Casa en modo campo (equipar; subir de nivel y habilidades solo en la casa).
  window.addEventListener('load', function () {
    var b = document.getElementById('eqBtn'); if (!b) return;
    function badge() { var n = TT.Run && TT.Run.active() ? K.pending() : 0; var t = n ? 'Equipo ★' + n : 'Equipo'; if (b.textContent !== t) b.textContent = t; b.classList.toggle('pts', n > 0); }
    setInterval(badge, 400); badge();
    b.addEventListener('click', function () { if (TT.Run.active() && !TT.Menu.open && !TT.VN.open) TT.HouseUI.open(null, { field: true }); });
  });
})();
// FIN DE ARCHIVO
