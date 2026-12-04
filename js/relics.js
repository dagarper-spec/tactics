// Reliquias de la run: objetos pasivos que dan ventajas al grupo. Se eligen 1 de 3 tras una élite o se encuentran en cofres. Solo datos y reglas.
window.TT = window.TT || {};
(function () {
  var L = TT.Relics = {};
  // mod = estadísticas de todo el grupo; gold/xp/heal/disc = efectos de run (multiplicadores o fracciones).
  L.defs = {
    escudo:  { name: 'Escudo del veterano', desc: 'Defensa +2 a todo el grupo', mod: { df: 2 } },
    colmillo:{ name: 'Colmillo de lobo',    desc: 'Ataque +2 a todo el grupo', mod: { at: 2 } },
    corazon: { name: 'Corazón de piedra',   desc: 'Vida +15 a todo el grupo', mod: { hp: 15 } },
    talisman:{ name: 'Talismán rúnico',     desc: 'Resistencia +3 y Magia +2 a todos', mod: { rs: 3, mg: 2 } },
    botas:   { name: 'Botas de cazador',    desc: 'Velocidad +1 a todo el grupo', mod: { vl: 1 } },
    bolsa:   { name: 'Bolsa sin fondo',     desc: 'Ganas un 25 % más de oro', gold: 0.25 },
    libro:   { name: 'Libro del estratega', desc: 'Ganas un 25 % más de XP', xp: 0.25 },
    venda:   { name: 'Vendas benditas',     desc: 'Tras cada victoria recuperáis un 20 % extra de vida', heal: 0.2 },
    balanza: { name: 'Balanza trucada',     desc: 'Todo cuesta un 20 % menos en tiendas', disc: 0.2 }
  };
  function owned() { var r = TT.Run && TT.Run.cur && TT.Run.cur(); return (r && r.relics) || []; }
  L.has = function (id) { return owned().indexOf(id) >= 0; };
  // Suma de un campo numérico en todas las reliquias poseídas.
  L.sum = function (f) { return owned().reduce(function (a, id) { return a + ((L.defs[id] && L.defs[id][f]) || 0); }, 0); };
  L.mods = function () { var s = {}; owned().forEach(function (id) { var m = L.defs[id] && L.defs[id].mod; if (m) for (var k in m) s[k] = (s[k] || 0) + m[k]; }); return s; };
  // Oferta de 3 reliquias aún no poseídas; se guarda en la run para que recargar no la cambie.
  L.offer = function (run) {
    if (run.relicOffer && run.relicOffer.length) return run.relicOffer;
    var ids = Object.keys(L.defs).filter(function (id) { return (run.relics || []).indexOf(id) < 0; }), out = [];
    while (out.length < 3 && ids.length) out.push(ids.splice(Math.floor(Math.random() * ids.length), 1)[0]);
    run.relicOffer = out; return out;
  };
  // Toma una reliquia (de la oferta pendiente o directa) y limpia la oferta.
  L.take = function (run, id) { if (!L.defs[id] || (run.relics || []).indexOf(id) >= 0) return false; (run.relics = run.relics || []).push(id); run.relicOffer = null; return true; };
})();
// FIN DE ARCHIVO
