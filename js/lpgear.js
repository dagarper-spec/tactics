// Ropa de batalla que mejora con el nivel (solo vista): nivel 1-2 = ropa base, 3-4 = capa corta y hombreras, 5-7 = capa larga con ribete, pinchos, emblema que brilla y tocado,
// 8 = conjunto dorado con halo, aura en el suelo y adornos de luz propios de cada héroe. Se añade sobre los modelos de combate (lpm_*) sin tocar sus piezas animadas.
// TT.LPGear.of(nivel) -> tramo 1..4; TT.LPGear.cur = tramo con el que se crea el siguiente modelo (lo fija unitview3d / lpportrait y lo restablece a 1).
window.TT = window.TT || {};
(function () {
  var G = TT.LPGear = { cur: 1, LV: [3, 5, 8] };
  G.of = function (lv) { lv = lv || 1; return lv >= G.LV[2] ? 4 : lv >= G.LV[1] ? 3 : lv >= G.LV[0] ? 2 : 1; };
  var PAL = { warrior: { cape: 0x2f4f8f, trim: 0xa8aebb, glow: 0x6ab4ff, acc: 0x8a2a2a }, archer: { cape: 0x2f6a3a, trim: 0x9a7a4a, glow: 0x8aff7a, acc: 0x7ac84a },
    mage: { cape: 0x5a2f8a, trim: 0xb8b0d8, glow: 0xc08aff, acc: 0x9a6ae0 }, cleric: { cape: 0x7a7468, trim: 0xa0a2ae, glow: 0xfff0a0, acc: 0xe8d890 } }, GOLD = 0xe0b850;

  G.apply = function (type, m, tier) {
    var T = THREE, P = PAL[type], up = m.rig.upper, hd = m.rig.head, root = m.group, mats = {};
    if (!P || !up || tier < 2) return;
    function S(c) { return mats['s' + c] || (mats['s' + c] = new T.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.9, metalness: 0 })); }
    function E(c, op, add) {                                                                       // material que brilla (la sacudida de daño respeta keepEi)
      var k = 'e' + c + (op || ''), mt = mats[k];
      if (!mt) { mt = mats[k] = new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.8, flatShading: true, roughness: 0.6, transparent: !!op, opacity: op || 1, depthWrite: !op }); if (add) mt.blending = T.AdditiveBlending; mt.userData.keepEi = true; mt.userData.em = c; mt.userData.ei = 0.8; }
      return mt;
    }
    function put(geo, mt, x, y, z, p, f) { var o = new T.Mesh(geo, mt); o.position.set(x, y, z); o.castShadow = !mt.transparent; (p || up).add(o); if (f) f(o); return o; }
    var tr = S(tier >= 4 ? GOLD : P.trim), cape = S(P.cape), gold = S(GOLD), glow = E(P.glow);
    // capa: corta (3-4), larga con ribete (5+) y dorada (8)
    var ch = tier >= 3 ? 1 : 0.62, cy = 1.4 - ch / 2;
    put(new T.BoxGeometry(0.46, ch, 0.03), cape, 0, cy, -0.24, up, function (o) { o.rotation.x = 0.16; });
    put(new T.BoxGeometry(0.5, 0.07, 0.2), cape, 0, 1.4, -0.14);                                  // cuello de la capa
    if (tier >= 3) put(new T.BoxGeometry(0.47, 0.045, 0.04), tier >= 4 ? gold : tr, 0, 1.4 - ch + 0.02, -0.3 - ch * 0.05, up, function (o) { o.rotation.x = 0.16; });
    [-1, 1].forEach(function (s) {                                                                 // hombreras
      put(new T.IcosahedronGeometry(0.1, 0), tr, s * 0.3, 1.43, 0, up, function (o) { o.scale.set(1.25, 0.55, 1.3); o.rotation.z = -s * 0.15; });
      if (tier >= 3) put(new T.ConeGeometry(0.04, 0.2, 4), tr, s * 0.36, 1.53, 0, up, function (o) { o.rotation.z = -s * 0.55; });
    });
    if (tier >= 3) {
      put(new T.OctahedronGeometry(0.045, 0), glow, 0, 1.2, 0.165, up, function (o) { o.scale.set(1, 1.3, 0.5); });   // emblema del pecho
      put(new T.BoxGeometry(0.3, 0.03, 0.03), tier >= 4 ? gold : tr, 0, 1.3, 0.165);
      if (hd) {                                                                                    // tocado (relativo al cuello: y = altura - 1,43)
        if (type === 'warrior') put(new T.BoxGeometry(0.03, 0.11, 0.28), S(P.acc), 0, 0.32, -0.02, hd, null);
        else if (type === 'archer') [-1, 1].forEach(function (s) { put(new T.ConeGeometry(0.015, 0.26, 4), S(P.acc), s * 0.1, 0.28, -0.06, hd, function (o) { o.rotation.z = -s * 0.5; o.rotation.x = -0.2; }); });
        else { put(new T.TorusGeometry(0.12, 0.012, 4, 12), tr, 0, 0.23, 0, hd, function (o) { o.rotation.x = Math.PI / 2; }); put(new T.OctahedronGeometry(0.03, 0), glow, 0, 0.23, 0.12, hd, function (o) { o.scale.y = 1.4; }); }
      }
    }
    if (type === 'cleric' && tier >= 3) [-1, 1].forEach(function (s) { for (var i = 0; i < 3; i++) put(new T.BoxGeometry(0.03, 0.26 - i * 0.04, 0.012), tier >= 4 ? gold : tr, s * (0.3 + i * 0.07), 1.55 - i * 0.04, -0.05, up, function (o) { o.rotation.z = -s * (0.6 + i * 0.12); }); });   // alas en las hombreras
    if (type === 'mage' && tier >= 3) for (var i = 0; i < (tier >= 4 ? 5 : 3); i++) { var a = i * 2.2 + 0.5; put(new T.OctahedronGeometry(0.05, 0), glow, Math.cos(a) * 0.5, 1.0 + 0.22 * (i % 3), Math.sin(a) * 0.5, up, function (o) { o.scale.y = 1.5; }); }   // cristales flotantes
    if (type === 'archer' && tier >= 4) [-1, 1].forEach(function (s) { for (var j = 0; j < 4; j++) put(new T.ConeGeometry(0.02, 0.3 + j * 0.03, 4), E(P.glow, 0.7, true), s * (0.2 + j * 0.07), 1.35 - j * 0.05, -0.2, up, function (o) { o.rotation.z = s * (1.9 + j * 0.15); }); });   // plumas de luz
    if (type === 'warrior' && tier >= 4) { [-1, 1].forEach(function (s) { put(new T.BoxGeometry(0.1, 0.02, 0.02), glow, s * 0.3, 1.46, 0.11, up, null); }); put(new T.ConeGeometry(0.05, 0.3, 5), gold, 0, 0.34, -0.12, hd || up, function (o) { o.rotation.x = -1.2; }); }   // runas y penacho dorado
    if (tier >= 4) {                                                                               // halo tras la cabeza y aura en el suelo
      put(new T.TorusGeometry(0.21, 0.013, 5, 18), E(P.glow, 0.85, true), 0, 1.74, -0.16, up, null);
      put(new T.RingGeometry(0.4, 0.5, 20), E(P.glow, 0.55, true), 0, 0.04, 0, root, function (o) { o.rotation.x = -Math.PI / 2; });
      put(new T.RingGeometry(0.62, 0.65, 20), E(P.glow, 0.35, true), 0, 0.035, 0, root, function (o) { o.rotation.x = -Math.PI / 2; });
    }
  };

  // Envuelve los modelos de combate de los 4 héroes (se carga tras lpm_martha.js).
  ['warrior', 'archer', 'mage', 'cleric'].forEach(function (t) {
    var f = TT.LPModels[t]; if (!f) return;
    TT.LPModels[t] = function (fight) { var m = f(fight); if (fight && G.cur > 1) G.apply(t, m, G.cur); return m; };
  });
})();
// FIN DE ARCHIVO
