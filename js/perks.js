// Dones de nivel: cada subida de nivel ofrece elegir 1 de 3 mejoras (con contrapartida) para esa run. Solo datos y reglas; sin vista.
window.TT = window.TT || {};
(function () {
  var D = TT.Perks = {};
  // mod = cambio de estadísticas; cls = solo esa clase (si falta, para todas).
  D.pool = {
    filo:    { name: 'Filo afilado',     desc: 'Ataque +4, Defensa -2',            mod: { at: 4, df: -2 } },
    roble:   { name: 'Piel de roble',    desc: 'Defensa +4, Velocidad -1',         mod: { df: 4, vl: -1 } },
    pies:    { name: 'Pies ligeros',     desc: 'Movimiento +1, Velocidad +1',      mod: { mv: 1, vl: 1 } },
    vida:    { name: 'Vitalidad',        desc: 'Vida +25',                         mod: { hp: 25 } },
    mente:   { name: 'Mente clara',      desc: 'Magia +4, Resistencia +2',         mod: { mg: 4, rs: 2 } },
    fe:      { name: 'Fe inquebrantable', desc: 'Resistencia +5',                  mod: { rs: 5 } },
    sangre:  { name: 'Sed de sangre',    desc: 'Ataque +6, Vida -15',              mod: { at: 6, hp: -15 } },
    acero:   { name: 'Acero templado',   desc: 'Defensa +3, Resistencia +3, Ataque -1', mod: { df: 3, rs: 3, at: -1 } },
    muro:    { name: 'Muro de escudos',  desc: 'Defensa +6, Vida +10, Velocidad -1', mod: { df: 6, hp: 10, vl: -1 }, cls: 'warrior' },
    aguila:  { name: 'Ojo de águila',    desc: 'Ataque +5, Movimiento +1',         mod: { at: 5, mv: 1 }, cls: 'archer' },
    foco:    { name: 'Foco arcano',      desc: 'Magia +7, Defensa -2',             mod: { mg: 7, df: -2 }, cls: 'mage' },
    plegaria:{ name: 'Plegaria viva',    desc: 'Magia +5, Vida +15',               mod: { mg: 5, hp: 15 }, cls: 'cleric' }
  };
  // Suma de modificadores de los dones elegidos.
  D.mods = function (r) {
    var s = {}; (r.perks || []).forEach(function (id) { var p = D.pool[id]; if (p) for (var k in p.mod) s[k] = (s[k] || 0) + p.mod[k]; });
    return s;
  };
  // Ofrece 3 dones distintos aún no elegidos (determinista por héroe, nivel y dones, para que recargar no cambie la oferta).
  D.offer = function (r) {
    if (r.offer && r.offer.length) return r.offer;
    var have = r.perks || [], ids = Object.keys(D.pool).filter(function (id) { var p = D.pool[id]; return have.indexOf(id) < 0 && (!p.cls || p.cls === r.cls); });
    var h = (r.level * 7 + have.length * 13 + r.cls.length * 5) % 97, out = [];
    while (out.length < 3 && ids.length) { h = (h * 31 + 11) % 997; out.push(ids.splice(h % ids.length, 1)[0]); }
    r.offer = out; return out;
  };
  // Elige un don de la oferta y gasta la elección pendiente.
  D.pick = function (id, perk) {
    var r = TT.Party.get(id); if (!(r.pk > 0) || D.offer(r).indexOf(perk) < 0) return false;
    (r.perks = r.perks || []).push(perk); r.pk--; r.offer = null; TT.Party.commit(); return true;
  };
})();
// FIN DE ARCHIVO
