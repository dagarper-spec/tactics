// Más escenarios de batalla para el nivel 2 (el bosque: glade, ravine, stump) y el cementerio (tema 'grave': chapel, mausoleum). Se añaden a TT.Map.maps.
// Mismas reglas que js/mapdata.js: fila = y, columna = x; dígito = altura · Dn = tierra · Tn = árbol · Rn = roca (lápida en el cementerio). Casillas de salida libres.
window.TT = window.TT || {};
(function () {
  var M = TT.Map.maps;
  M.glade = { id: 'glade', name: 'El claro de la horda', torches: [[2, 5, 0.3, 0, 0], [7, 5, -0.3, 0, 0]], rows: [
    'T1 1 1 1 1 1 1 1 1 T1', '1 1 D1 1 1 1 1 D1 1 1', '1 T1 1 D1 D1 1 1 1 T1 1', '1 1 1 1 D1 1 R1 1 1 1', '0 0 1 1 D1 D1 1 1 0 0',
    '0 T0 0 0 D0 0 0 0 T0 0', '0 0 0 D0 D0 0 0 0 0 0', '0 R0 0 D0 0 0 0 R0 0 0', '0 0 0 0 D0 D0 0 0 T0 0', 'T0 0 0 0 0 D0 0 0 0 T0'] };
  M.ravine = { id: 'ravine', name: 'El barranco', torches: [[1, 4, 0.3, 0, 0], [8, 4, -0.3, 0, 0]], rows: [
    'R2 2 2 2 2 2 2 2 2 R2', '2 2 2 2 2 2 2 2 2 2', '2 T2 2 2 D2 2 2 2 T2 2', '1 2 2 2 2 2 2 2 2 1', '1 1 0 0 D0 0 0 0 1 1',
    '0 0 0 T0 D0 D0 R0 0 0 0', '0 0 0 0 D0 0 0 0 0 0', '0 R0 0 0 0 0 0 T0 0 0', '0 0 0 D0 0 D0 0 0 0 0', 'T0 0 0 0 0 0 0 0 R0 0'] };
  M.stump = { id: 'stump', name: 'El tocón gigante', torches: [[2, 4, 0.3, 0, 0], [7, 4, -0.3, 0, 0]], rows: [
    '0 0 T0 0 0 0 0 T0 0 0', '0 D0 0 0 D0 0 0 0 D0 0', '1 1 0 D0 0 D0 0 1 1 1', '1 R1 1 0 0 0 1 R1 1 1', '0 1 1 1 D1 1 1 1 0 0',
    '0 0 T0 R1 R1 1 0 T0 0 0', '0 0 0 1 D1 1 0 0 0 0', '0 D0 0 0 D0 0 0 0 D0 0', 'T0 0 0 0 0 0 0 0 0 T0', '0 0 R0 0 D0 D0 0 R0 0 0'] };
  M.chapel = { id: 'chapel', theme: 'grave', name: 'La capilla en ruinas', torches: [[1, 3, 0.3, 0.3, 0], [8, 3, -0.3, 0.3, 0], [4, 6, 0, -0.3, 0]], rows: [
    'R2 2 T2 2 2 2 2 T2 2 R2', '2 2 2 2 2 D2 2 2 2 2', 'R2 2 2 2 D2 2 2 2 2 R2', '1 1 R1 D1 D1 D1 D1 R1 1 1', '0 1 1 1 D1 1 1 1 1 0',
    '0 0 R0 0 D0 0 R0 0 0 0', '0 T0 0 0 D0 0 0 0 T0 0', '0 0 0 R0 0 0 R0 0 0 0', '0 R0 0 0 0 0 0 0 R0 0', 'T0 0 0 0 D0 D0 0 0 0 T0'] };
  M.mausoleum = { id: 'mausoleum', theme: 'grave', name: 'El mausoleo', torches: [[1, 3, 0.3, 0.3, 0], [8, 3, -0.3, 0.3, 0], [4, 7, 0, -0.3, 0]], rows: [
    '1 1 T1 1 1 1 1 T1 1 1', '1 R1 1 1 D1 1 1 1 R1 1', '1 1 1 1 1 1 1 1 1 1', '0 1 1 D1 1 1 D1 1 1 0', '0 0 1 1 0 0 1 1 0 0',
    '0 T0 0 R0 1 2 R0 0 T0 0', '0 0 0 0 1 2 0 0 0 0', '0 0 0 R0 0 0 R0 0 0 0', '0 0 0 0 D0 0 0 0 0 0', 'T0 0 0 0 0 D0 0 0 T0 0'] };
  TT.Map.sets = { road2: ['orcridge', 'glade', 'ravine', 'stump'], grave: ['crypt', 'graves', 'bonehill', 'chapel', 'mausoleum'] };
})();
// FIN DE ARCHIVO
