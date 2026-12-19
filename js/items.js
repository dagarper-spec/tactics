// Objetos de equipo: { slot: 'weapon'|'armor', name, mod: { stat: +n }, price }. Mejora +1..+3 en la tienda (hito D). Sin lógica.
window.TT = window.TT || {};
(function () {
  var I = TT.Items = TT.Items || {};
  I.sword1 = { slot: 'weapon', name: 'Espada de hierro', mod: { at: 3 }, price: 40 };
  I.axe1   = { slot: 'weapon', name: 'Espadón de guerra', mod: { at: 5, vl: -1 }, price: 80 };
  I.bow1   = { slot: 'weapon', name: 'Arco largo', mod: { at: 3, vl: 1 }, price: 60 };
  I.staff1 = { slot: 'weapon', name: 'Bastón de roble', mod: { mg: 4 }, price: 50 };
  I.leath1 = { slot: 'armor', name: 'Cuero curtido', mod: { df: 2, hp: 10 }, price: 35 };
  I.mail1  = { slot: 'armor', name: 'Cota de malla', mod: { df: 4, hp: 15 }, price: 75 };
  // Objeto concreto: 'sword1' o 'sword1:2' (con +2). Cada + sube un 30 % sus modificadores (mínimo +1).
  TT.Item = function (s) {
    var p = String(s).split(':'), d = I[p[0]], n = +p[1] || 0, mod = {};
    Object.keys(d.mod).forEach(function (k) { var v = d.mod[k]; mod[k] = n ? v + (v < 0 ? -1 : 1) * Math.max(n, Math.round(Math.abs(v) * 0.3 * n)) : v; });
    return { id: p[0], plus: n, slot: d.slot, name: d.name + (n ? ' +' + n : ''), mod: mod, price: d.price };
  };
  TT.MAXPLUS = 3;
  I.cape1  = { slot: 'armor', name: 'Capa rúnica', mod: { rs: 4, mg: 1 }, price: 45 };
})();
// FIN DE ARCHIVO
