// Objetos de equipo: { slot: 'weapon'|'armor', name, mod: { stat: +n }, price }. Mejora +1..+3 en la tienda (hito D). Sin lógica.
window.TT = window.TT || {};
(function () {
  var I = TT.Items = TT.Items || {};
  I.sword1 = { slot: 'weapon', name: 'Espada de hierro', mod: { at: 3 }, price: 40 };
  I.axe1   = { slot: 'weapon', name: 'Hacha pesada', mod: { at: 5, vl: -1 }, price: 80 };
  I.bow1   = { slot: 'weapon', name: 'Arco largo', mod: { at: 3, vl: 1 }, price: 60 };
  I.staff1 = { slot: 'weapon', name: 'Bastón de roble', mod: { mg: 4 }, price: 50 };
  I.leath1 = { slot: 'armor', name: 'Cuero curtido', mod: { df: 2, hp: 10 }, price: 35 };
  I.mail1  = { slot: 'armor', name: 'Cota de malla', mod: { df: 4, hp: 15 }, price: 75 };
  I.cape1  = { slot: 'armor', name: 'Capa rúnica', mod: { rs: 4, mg: 1 }, price: 45 };
})();
// FIN DE ARCHIVO
