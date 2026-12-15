// Escenarios de batalla del desierto (nivel 5, «la torre de arena»; tema 'desert': suelo de arena, cactus y rocas de arenisca, dunas alrededor). Se añaden a TT.Map.maps.
// Mismas reglas que js/mapdata.js: fila = y, columna = x; dígito = altura · Dn = arena compacta · Tn = cactus (en 'ruins', columna rota) · Rn = roca de arenisca.
// Respetan las casillas libres de las casillas de salida (héroes (4,7)(2,7)(3,8)(5,8); enemigos (3,2)(5,2)(4,1)(2,1)(5,1)(4,2)).
window.TT = window.TT || {};
(function () {
  var M = TT.Map.maps;
  M.dunes = { id: 'dunes', theme: 'desert', name: 'Las dunas', torches: [], rows: [
    '1 1 2 2 1 1 2 2 1 1', '1 R1 1 1 1 1 1 1 R1 1', '0 1 1 1 1 1 1 1 1 0', '0 0 1 1 D1 1 1 1 0 0', '0 0 0 1 1 1 1 0 0 0',
    '0 T0 0 0 0 0 0 0 T0 0', '0 0 0 D0 0 0 D0 0 0 0', '1 1 0 0 0 0 0 0 1 1', '1 R1 1 1 0 0 1 1 R1 1', '2 1 1 1 1 1 1 1 1 2'] };
  M.ruins = { id: 'ruins', theme: 'desert', name: 'Las ruinas', torches: [], rows: [
    'T1 1 1 1 2 2 1 1 1 T1', '1 1 1 1 1 1 1 1 1 1', '1 T1 1 1 D1 1 1 1 T1 1', '1 1 1 1 1 1 1 1 1 1', '0 0 R0 0 0 0 0 R0 0 0',
    '0 0 0 T0 0 0 T0 0 0 0', '0 R0 0 0 D0 D0 0 0 R0 0', '0 0 0 0 0 0 0 0 0 0', '0 T0 0 0 0 0 0 0 T0 0', 'R0 0 0 0 D0 D0 0 0 0 R0'] };
  M.canyon = { id: 'canyon', theme: 'desert', name: 'El cañón', torches: [], rows: [
    'R2 2 2 2 2 2 2 2 2 R2', '2 2 2 2 2 2 2 2 2 2', '2 2 2 2 D2 2 2 2 2 2', '1 1 2 2 2 2 2 2 1 1', '0 1 0 0 0 0 0 0 1 0',
    '0 0 0 R0 0 0 R0 0 0 0', '0 0 0 0 D0 D0 0 0 0 0', '0 R0 0 0 0 0 0 0 R0 0', '0 0 T0 0 0 0 0 T0 0 0', 'R0 0 0 0 0 0 0 0 0 R0'] };
  M.quarry = { id: 'quarry', theme: 'desert', name: 'La cantera', torches: [], rows: [
    '1 1 1 1 1 1 1 1 1 1', '1 R1 1 1 1 1 1 1 R1 1', '1 1 1 1 1 1 1 1 1 1', '1 D1 1 R1 1 1 R1 1 D1 1', '0 0 0 1 2 2 1 0 0 0',
    '0 T0 0 R1 2 2 R1 0 T0 0', '0 0 0 0 1 1 0 0 0 0', '0 0 D0 0 0 0 0 D0 0 0', '0 R0 0 0 0 0 0 0 R0 0', '0 0 0 0 D0 D0 0 0 0 0'] };
  TT.Map.desert = ['dunes', 'ruins', 'canyon', 'quarry'];
})();
// FIN DE ARCHIVO
