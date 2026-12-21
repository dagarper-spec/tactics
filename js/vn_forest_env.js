// Entorno del bosque para las escenas de diálogo del nivel 1 (camino, árboles, rocas, motas de luz) con tres ambientes: dawn (amanecer), dusk (atardecer) y night (noche mágica).
// opts.tracks añade huellas de orco sobre el camino; opts.clock añade el reloj de arena roto con la arena flotando. Solo vista.
// TT.VNForest.make(mood, opts) devuelve { group, bg, fog, hemi, sun, update(t, dt, who), blobTex, dispose() }.
window.TT = window.TT || {};
TT.VNForest = {
  make: function (mood, opts) {
    opts = opts || {};
    const T = THREE, K = TT.VNKit.make(), { hash, MS, MB, BX, CY, IC, instanciar, dotTex, blobTex } = K;
    const M = {
      dawn: { bg: 0xe8cfa2, fog: [16, 46], ground: 0x56803c, path: 0x8a6a44, leaf: [[.24, .5, .2], [.3, .58, .22], [.2, .44, .18]], hemi: [0xfff0d0, 0x6a5a3a, 1.0], sun: [0xffe0b0, 1.1], mote: 0xfff0b0 },
      dusk: { bg: 0x5a3f48, fog: [12, 38], ground: 0x3d5a2e, path: 0x5e4630, leaf: [[.14, .3, .16], [.18, .36, .17], [.12, .26, .14]], hemi: [0xd8a89a, 0x302420, .8], sun: [0xff9a60, .9], mote: 0xffb060 },
      night: { bg: 0x0d1626, fog: [10, 34], ground: 0x24362c, path: 0x3a3a36, leaf: [[.1, .22, .2], [.12, .27, .22], [.08, .2, .17]], hemi: [0x7a9acc, 0x1a1a26, .85], sun: [0x9ab8ff, .7], mote: 0x9affd0 }
    }[mood] || null;
    const g = new T.Group(), upd = [], mk = (geo, m, x, y, z, p, o) => { const k = new T.Mesh(geo, m); k.position.set(x, y, z); (p || g).add(k); if (o) o(k); return k; };

    // opts.kind (orcs, grave, cavern, tower) cambia el camino del bosque por otro fondo (js/vn_env_x.js); sin kind, el bosque de siempre.
    const X = opts.kind && TT.VNEnvX && TT.VNEnvX[opts.kind];
    if (X) Object.assign(M, X({ T, g, mk, upd, M, hash, MS, MB, BX, CY, IC, instanciar }) || {}); else {
    // Suelo y camino de tierra (cada losa un pelo más alta: sin superficies solapadas a la misma altura, que parpadeaban) que serpentea hacia el fondo.
    mk(BX(90, .2, 90), MS(M.ground), 0, -.1, -20);
    for (let i = 0; i < 16; i++) { const sh = .85 + hash(i, 3) * .3, c = new T.Color(M.path).multiplyScalar(sh); mk(BX(3.1 + hash(i, 5) * .5, .05, 3.3), MS(c.getHex()), Math.sin(i * .5) * .9, i * .0015, 9 - i * 3); }
    const piedras = []; for (let i = 0; i < 40; i++) { const side = i % 2 ? 1 : -1, z = 8 - hash(i, 9) * 40, x = Math.sin((9 - z) / 3 * .5) * .9 + side * (1.7 + hash(i, 4) * .35), s = .08 + hash(i, 6) * .12; piedras.push({ p: [x, s * .4, z], s: [s * 1.4, s, s], c: [.5, .48, .45] }); }
    instanciar(piedras, IC(1), MS(0xffffff), g);

    // Árboles (tronco + tres conos de copa), arbustos y rocas: todo instanciado.
    const tr = [], c1 = [], c2 = [], c3 = [], bu = [], ro = [], L = M.leaf;
    for (let n = 0; n < 130; n++) {
      const side = n % 2 ? 1 : -1, x = side * (3.3 + hash(n, 1) * 11), z = 5 - hash(n, 2) * 40, s = .8 + hash(n, 3) * .9, lc = L[n % 3];
      tr.push({ p: [x, .8 * s, z], s: [.3 * s, 1.6 * s, .3 * s], c: [.28, .2, .14] });
      c1.push({ p: [x, 1.9 * s, z], s: [1.15 * s, 1.5 * s, 1.15 * s], c: lc }); c2.push({ p: [x, 2.7 * s, z], s: [.9 * s, 1.4 * s, .9 * s], c: lc.map(v => v * 1.08) }); c3.push({ p: [x, 3.4 * s, z], s: [.62 * s, 1.2 * s, .62 * s], c: lc.map(v => v * 1.16) });
      if (n % 3 === 0) bu.push({ p: [x + side * -1.3, .25, z + .8], s: [.7, .5, .7], c: lc.map(v => v * 1.2) });
      if (n % 5 === 0) ro.push({ p: [x + side * -.9, .18, z - .6], s: [.5 + hash(n, 7) * .3, .35, .45], c: [.46, .45, .44] });
    }
    instanciar(tr, CY(.5, .7, 1, 6), MS(0xffffff), g); [c1, c2, c3].forEach(l => instanciar(l, CY(0, 1, 1, 7), MS(0xffffff), g));
    instanciar(bu, IC(1), MS(0xffffff), g); instanciar(ro, IC(1), MS(0xffffff), g);
    }

    // Motas de luz / luciérnagas que flotan.
    const N = 70, pos = new Float32Array(N * 3), ph = []; for (let i = 0; i < N; i++) { pos[i * 3] = (hash(i, 11) - .5) * 14; pos[i * 3 + 1] = .3 + hash(i, 12) * 3; pos[i * 3 + 2] = 4 - hash(i, 13) * 16; ph.push(hash(i, 14) * 6.28); }
    const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pos, 3));
    const pm = new T.PointsMaterial({ map: dotTex, size: mood === 'night' ? .16 : .11, color: M.mote, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: .85 }); g.add(new T.Points(pg, pm));
    upd.push((t) => { for (let i = 0; i < N; i++) { pos[i * 3 + 1] += Math.sin(t * .7 + ph[i]) * .0025; pos[i * 3] += Math.cos(t * .4 + ph[i]) * .0025; } pg.attributes.position.needsUpdate = true; });

    // Huellas de orco: botas con clavos y una raya de hacha arrastrada.
    if (opts.tracks) {
      const hm = MB(0x2a1c12, { transparent: true, opacity: .85, depthWrite: false });
      for (let i = 0; i < 12; i++) { const z = 2 - i * .8, x = (i % 2 ? .45 : -.35) + (hash(i, 21) - .5) * .3; mk(new T.CircleGeometry(.2, 8), hm, x, .06, z, g, k => { k.rotation.x = -Math.PI / 2; k.scale.set(.75, 1.4, 1); k.rotation.z = (hash(i, 22) - .5) * .5; });
        [-1, 0, 1].forEach(d => mk(BX(.035, .01, .16), hm, x + d * .1, .065, z - .28, g, k => k.rotation.y = d * .3)); }
      mk(BX(.07, .01, 9), hm, 1.05, .065, -2.5);
    }
    // Reloj de arena roto: marco, cristal con grieta, arena detenida en el aire y luz que late (más fuerte cuando habla la voz).
    let luz = null, glow = null;
    if (opts.clock) {
      const [hx, hz] = opts.clock, hg = new T.Group(); hg.position.set(hx, 0, hz); hg.scale.setScalar(.45); g.add(hg);   // reloj pequeño, como un objeto del suelo
      const fr = MS(0x4a3a2a), gl = new T.MeshStandardMaterial({ color: 0x9affd8, emissive: 0x2affb0, emissiveIntensity: .7, transparent: true, opacity: .45, flatShading: true });
      mk(CY(.5, .55, .08, 10), fr, 0, .04, 0, hg); mk(CY(.55, .5, .08, 10), fr, 0, 1.56, 0, hg);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .4; mk(CY(.035, .035, 1.5, 6), fr, Math.sin(a) * .43, .8, Math.cos(a) * .43, hg); }
      mk(CY(.38, .04, .7, 10), gl, 0, 1.17, 0, hg); mk(CY(.04, .38, .7, 10), gl, 0, .47, 0, hg);
      mk(BX(.02, .5, .02), MB(0x0a0a0a), .14, .5, .3, hg, k => { k.rotation.z = .5; k.rotation.x = -.3; });        // la grieta
      mk(CY(0, .3, .22, 9), MS(0xd8c08a), 0, .13, 0, hg);
      const SN = 80, sp = new Float32Array(SN * 3), sa = []; for (let i = 0; i < SN; i++) sa.push([hash(i, 31) * 6.28, .15 + hash(i, 32) * .55, .1 + hash(i, 33) * 1.8, .3 + hash(i, 34)]);
      const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3));
      hg.add(new T.Points(sg, new T.PointsMaterial({ map: dotTex, size: .07, color: 0xf0d89a, transparent: true, depthWrite: false })));
      luz = new T.PointLight(0x7affd0, 1.3, 7); luz.position.set(0, 1.1, .6); hg.add(luz);
      glow = mk(new T.CircleGeometry(1.3, 20), MB(0x4affc0, { map: dotTex, transparent: true, opacity: .4, depthWrite: false, blending: T.AdditiveBlending }), 0, .06, 0, hg, k => k.rotation.x = -Math.PI / 2);
      upd.push((t) => { for (let i = 0; i < SN; i++) { const a = sa[i][0] + t * sa[i][3] * .5; sp[i * 3] = Math.sin(a) * sa[i][1]; sp[i * 3 + 1] = sa[i][2] + Math.sin(t + i) * .03; sp[i * 3 + 2] = Math.cos(a) * sa[i][1]; } sg.attributes.position.needsUpdate = true; });
    }
    // Hoguera de campamento (opts.fire = [x, z]): piedras, troncos, llamas que bailan, luz cálida que parpadea y chispas que suben.
    let fl = null, flame = [];
    if (opts.fire) {
      const [fx, fz] = opts.fire, fg = new T.Group(); fg.position.set(fx, 0, fz); g.add(fg);
      const st = MS(0x6a665c), wd = MS(0x4a3220), c1 = MB(0xff7a18), c2 = MB(0xffd060);
      for (let i = 0; i < 9; i++) { const a = i * .7; mk(BX(.24, .17, .2), st, Math.sin(a) * .62, .08, Math.cos(a) * .62, fg, k => k.rotation.y = a); }
      for (let i = 0; i < 3; i++) mk(CY(.07, .07, .8, 6), wd, 0, .14, 0, fg, k => { k.rotation.z = Math.PI / 2; k.rotation.y = i * 1.05; });
      [[0, .55, c1], [.14, .38, c1], [-.12, .34, c2]].forEach((f, i) => { const m = mk(CY(0, .2 - i * .03, f[1], 6), f[2], f[0], .1 + f[1] / 2, 0, fg); flame.push(m); });
      fl = new T.PointLight(0xff8a3a, 2.2, 10); fl.position.set(0, .8, 0); fg.add(fl);
      mk(new T.CircleGeometry(1.5, 20), MB(0xff7a20, { map: dotTex, transparent: true, opacity: .45, depthWrite: false, blending: T.AdditiveBlending }), 0, .06, 0, fg, k => k.rotation.x = -Math.PI / 2);
      const N = 30, sp = new Float32Array(N * 3), sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3));
      fg.add(new T.Points(sg, new T.PointsMaterial({ map: dotTex, size: .06, color: 0xffb040, transparent: true, depthWrite: false, blending: T.AdditiveBlending })));
      upd.push(t => { flame.forEach((m, i) => { m.scale.y = 1 + .25 * Math.sin(t * 9 + i * 2) + .1 * Math.sin(t * 17 + i); m.rotation.y = t * 2 + i; }); fl.intensity = 2 + .5 * Math.sin(t * 11) + .3 * Math.sin(t * 23);
        for (let i = 0; i < N; i++) { const k = (t * .5 + hash(i, 41)) % 1; sp[i * 3] = Math.sin(i * 2.3 + t) * .2 * k + (hash(i, 42) - .5) * .3; sp[i * 3 + 1] = .3 + k * 1.8; sp[i * 3 + 2] = (hash(i, 43) - .5) * .3; } sg.attributes.position.needsUpdate = true; });
    }
    return {
      group: g, bg: M.bg, fog: M.fog, hemi: M.hemi, sun: M.sun, blobTex: blobTex,
      update: function (t, dt, who) {
        upd.forEach(f => f(t)); const v = who === 'Voz' ? 1 : 0;
        if (luz) { luz.intensity += ((1.2 + .25 * Math.sin(t * 3) + v * 1.6) - luz.intensity) * .1; glow.material.opacity += ((.35 + .1 * Math.sin(t * 3) + v * .35) - glow.material.opacity) * .1; }
      },
      dispose: function () { g.traverse(o => { if (o.geometry) o.geometry.dispose(); const ms = o.material ? (o.material.length ? o.material : [o.material]) : []; ms.forEach(m => m.dispose()); }); K.dispose(); }
    };
  }
};
// FIN DE ARCHIVO
