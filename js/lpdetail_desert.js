// Detalle del terreno de los escenarios del desierto (solo vista), como el entorno del laboratorio de gólems: suelo de arena, anillo de dunas aplanadas,
// ondulaciones y piedrecillas sobre las casillas, y riscos de arenisca. Todo horneado en 2 mallas (TT.LPDetail.Bake). Lo llama TT.LPDetail.build si M.theme === 'desert'.
window.TT = window.TT || {};
(function () {
  var D = TT.LPDetail, SAND = [0xd4ac68, 0xbf9658, 0xc9a060], STONE = [0xb98c52, 0xa57a46, 0xc89c60], DX = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  D.desert = function (group, M, shadows) {
    if (!THREE.BufferGeometry || !THREE.Matrix4 || THREE.noMerge) return;
    var T = THREE, R = D.rng(M.id.length * 97 + 13), col = D.col, geo = D.geo, soft = new D.Bake(), hard = new D.Bake(), x, y, i;
    var ico = geo('i', function () { return new T.IcosahedronGeometry(1, 0); }), ico1 = geo('i1', function () { return new T.IcosahedronGeometry(1, 1); });
    function pick(a) { return a[Math.floor(R() * a.length)]; }
    for (y = 0; y < M.N; y++) for (x = 0; x < M.N; x++) {
      var c = M.cells[y][x], top = M.topY(x, y), lit = 0.92 + c.h * 0.05;
      if (c.type === 'ground') {
        var n = R() < 0.6 ? 1 + (R() < 0.4 ? 1 : 0) : 0;
        for (i = 0; i < n; i++) soft.add(ico, col(pick(SAND), lit * 0.92), x + (R() - 0.5) * 0.7, top + 0.012, y + (R() - 0.5) * 0.7, 0.28 + R() * 0.12, 0.012, 0.05 + R() * 0.03, 0, R() * 3.14, 0);   // ondulación de arena
        if (R() < 0.18) soft.add(ico, col(pick(STONE), lit), x + (R() - 0.5) * 0.85, top + 0.015, y + (R() - 0.5) * 0.85, 0.05 + R() * 0.04, 0.03, 0.05 + R() * 0.04, 0, R() * 6);   // piedrecilla
        if (R() < 0.03) { var bx = x + (R() - 0.5) * 0.5, bz = y + (R() - 0.5) * 0.5; soft.add(ico, col(0xa89058, lit), bx, top + 0.09, bz, 0.17, 0.12, 0.15, 0, R() * 3); }   // mata seca
      }
      if (c.type !== 'ground' && c.type !== 'tree' && c.type !== 'rock') continue;
      for (var d = 0; d < 4; d++) {                                                      // risco: bloques de arenisca en la cara que cae 2 o más niveles
        var nx = x + DX[d][0], ny = y + DX[d][1]; if (!M.inBounds(nx, ny)) continue;
        var nc = M.cells[ny][nx]; if (c.h - nc.h < 2) continue;
        var drop = (c.h - nc.h) * M.LV, k = Math.ceil(drop / 0.26) + 1, ox = DX[d][0], oz = DX[d][1];
        for (i = 0; i < k * 2; i++) {
          var f = R(), yy = top - 0.04 - f * (drop - 0.05), al = (R() - 0.5) * 0.85, sz = 0.2 + R() * 0.16;
          hard.add(ico, col(pick(STONE), 0.85 + (1 - f) * 0.25), x + ox * 0.5 + (ox ? 0 : al) + ox * 0.04, yy, y + oz * 0.5 + (oz ? 0 : al) + oz * 0.04, ox ? 0.12 : sz, sz * 0.75, oz ? 0.12 : sz, R() * 3, R() * 3, R() * 3);
        }
      }
    }
    var cx = M.N / 2 - 0.5, gnd = new T.Mesh(new T.CircleGeometry(34, 12), new T.MeshStandardMaterial({ color: 0xc9a060, flatShading: true, roughness: 1 }));
    gnd.rotation.x = -Math.PI / 2; gnd.position.set(cx, -0.52, cx); gnd.receiveShadow = true; group.add(gnd);
    for (i = 0; i < 40; i++) {                                                           // anillo de dunas aplanadas (como en el laboratorio)
      var a = i * 2.4, r = 10 + ((i * 7) % 8) + (i > 26 ? 6 : 0);
      hard.add(ico1, col(i % 2 ? 0xd4ac68 : 0xbf9658, 1), cx + Math.cos(a) * r, -0.52, cx + Math.sin(a) * r, 2 + (i % 4) * 0.7, 0.35 + (i % 3) * 0.15, 1.6 + (i % 5) * 0.4, 0, a, 0);
    }
    group.add(soft.mesh(false)); group.add(hard.mesh(!!shadows));
  };
})();
// FIN DE ARCHIVO
