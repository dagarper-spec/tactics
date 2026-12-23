// Fondos detallados de cementerio (grave), caverna (cavern) y sala de la torre (tower) para las escenas de diálogo. Se añaden a TT.VNEnvX (js/vn_env_x.js). Solo vista.
(function () {
  const H = TT.VNEnvX._h, rgb = H.rgb, floor = H.floor, torch = H.torch, dead = H.dead;
  Object.assign(TT.VNEnvX, {
    grave(c) {                                                          // cementerio: lápidas, cruces, ángel, mausoleo, luna, niebla, cuervos y farolillos
      const T = THREE, cream = 0x8a8e94; floor(c, 0x26302a); const st = [];
      for (let i = 0; i < 50; i++) { const x = (c.hash(i, 1) - .5) * 17, z = 4 - c.hash(i, 2) * 22; if (Math.abs(x) < 1.3) continue; const h = .6 + c.hash(i, 3) * .7; st.push({ p: [x, h / 2, z], s: [.5, h, .14], c: rgb(0x7a7e84).map(v => v * (.7 + c.hash(i, 5) * .4)) }); }
      c.instanciar(st, c.BX(1, 1, 1), c.MS(0xffffff), c.g);
      for (let i = 0; i < 9; i++) { const x = (i % 2 ? 1 : -1) * (2.6 + c.hash(i, 6) * 3.4), z = 2.5 - i * 2.3, tilt = (c.hash(i, 7) - .5) * .3; c.mk(c.BX(.1, 1.1, .1), c.MS(cream), x, .55, z, null, k => k.rotation.z = tilt); c.mk(c.BX(.5, .1, .1), c.MS(cream), x, .85, z, null, k => k.rotation.z = tilt); }
      for (let i = 0; i < 9; i++) dead(c, (i % 2 ? 1 : -1) * (4 + c.hash(i, 9) * 6), 3 - i * 3, .9 + c.hash(i, 10) * .6);
      for (let i = 0; i < 40; i++) { c.mk(c.BX(.04, 1.1, .04), c.MS(0x15171a), -7 + i * .36, .55, -8); c.mk(new T.ConeGeometry(.05, .2, 4), c.MS(0x15171a), -7 + i * .36, 1.2, -8); } c.mk(c.BX(14.4, .05, .05), c.MS(0x15171a), 0, 1, -8);
      [-1.1, 1.1].forEach(x => c.mk(c.BX(.25, 3.2, .25), c.MS(0x15171a), x, 1.6, -8)); c.mk(c.BX(2.5, .22, .25), c.MS(0x15171a), 0, 3.2, -8); c.mk(new T.TorusGeometry(.5, .05, 6, 12, Math.PI), c.MS(0x15171a), 0, 3.3, -8);   // portón de hierro con arco
      c.mk(c.BX(5, 3.2, 3.2), c.MS(0x6a6e74), -7.5, 1.6, -10); c.mk(new T.ConeGeometry(3.9, 1.5, 4), c.MS(0x585c62), -7.5, 3.95, -10, null, k => k.rotation.y = .79); c.mk(c.BX(1.3, 2.2, .1), c.MS(0x0a0a0c), -7.5, 1.1, -8.35);   // mausoleo
      [-9, -6].forEach(x => c.mk(c.CY(.25, .28, 3, 6), c.MS(0x8a8e94), x + .5, 1.5, -8.3));
      c.mk(c.BX(1, .6, 1), c.MS(0x7a7e84), 6, .3, -6); c.mk(c.BX(.6, 1.1, .4), c.MS(0x9a9ea4), 6, 1.15, -6); c.mk(new T.SphereGeometry(.22, 6, 5), c.MS(0x9a9ea4), 6, 1.9, -6);   // ángel: pedestal, cuerpo y cabeza
      [-1, 1].forEach(d => c.mk(c.BX(.7, 1, .08), c.MS(0x9a9ea4), 6 + d * .55, 1.5, -6.05, null, k => k.rotation.z = -d * .5));
      c.mk(c.BX(1.1, .25, 2), c.MS(0x3a2c1c), -3.4, .12, -2.5); c.mk(c.BX(.1, .9, .1), c.MS(0x5a3c20), -3.9, .55, -2.2, null, k => k.rotation.z = .3);   // tumba abierta con pala
      c.mk(new T.CircleGeometry(1.7, 20), c.MB(0xe8ecff), 4, 8, -22); c.mk(new T.CircleGeometry(3.2, 20), c.MB(0x8a9ad0, { transparent: true, opacity: .16, depthWrite: false }), 4, 8, -22.1);   // luna con halo
      const crow = (x, y, z) => { c.mk(c.BX(.22, .2, .34), c.MS(0x0a0a0c), x, y, z); c.mk(c.BX(.1, .1, .12), c.MS(0x0a0a0c), x, y + .15, z + .16); c.mk(c.BX(.04, .04, .1), c.MS(0x3a2a10), x, y + .13, z + .26); }; crow(-2.4, 1.0, -3.2); crow(2.8, .9, -4.5); crow(-5.5, 1.1, -5);
      [-3.2, 3.4].forEach((x, i) => { c.mk(c.CY(.04, .05, 2.2, 4), c.MS(0x1a1a1a), x, 1.1, -3.6 - i); c.mk(c.BX(.2, .26, .2), c.MB(0x9ad0ff), x, 2.15, -3.6 - i); const L = new THREE.PointLight(0x7ab8ff, 1.1, 8); L.position.set(x, 2.1, -3.2 - i); c.g.add(L); c.upd.push(t => L.intensity = 1 + .25 * Math.sin(t * 3 + i * 2)); });
      const fg = []; for (let i = 0; i < 3; i++) { const m = c.mk(new T.PlaneGeometry(26, 2.4), c.MB(0xaab4c8, { transparent: true, opacity: .1, depthWrite: false }), 0, .8 + i * .35, 1 - i * 3.5, null, k => k.rotation.x = -Math.PI / 2 + .05); fg.push(m); }
      c.upd.push(t => fg.forEach((m, i) => { m.position.x = Math.sin(t * .15 + i * 2) * 1.2; m.material.opacity = .09 + .04 * Math.sin(t * .5 + i); })); return { bg: 0x161c24, fog: [5, 26] };
    },
    cavern(c) {                                                         // caverna: rocas, estalactitas y estalagmitas, cristales, hongos que brillan, lago, haz de luz, vigas de mina
      const T = THREE; floor(c, 0x2a2630); const rk = [], st = [], sg = [];
      for (let i = 0; i < 44; i++) { const side = i % 2 ? 1 : -1, x = side * (3.6 + c.hash(i, 1) * 6), z = 5 - c.hash(i, 2) * 26, s = 1 + c.hash(i, 3) * 2.2; rk.push({ p: [x, s * .5, z], s: [s * 1.3, s, s * 1.2], c: rgb(0x3a3440).map(v => v * (.7 + c.hash(i, 4) * .5)) }); }
      c.instanciar(rk, c.IC(1), c.MS(0xffffff), c.g);
      for (let i = 0; i < 40; i++) { const x = (c.hash(i, 5) - .5) * 16, z = 4 - c.hash(i, 6) * 26, h = .8 + c.hash(i, 7) * 2; st.push({ p: [x, 7 - h / 2, z], s: [.5, h, .5], c: rgb(0x3e3844) }); }
      for (let i = 0; i < 24; i++) { const x = (c.hash(i, 11) - .5) * 15, z = 3 - c.hash(i, 12) * 22; if (Math.abs(x) < 1.5 && z > -4) continue; const h = .4 + c.hash(i, 13) * 1; sg.push({ p: [x, h / 2, z], s: [.35, h, .35], c: rgb(0x4a4450) }); }
      c.instanciar(st, c.CY(0, 1, 1, 5), c.MS(0xffffff), c.g); c.instanciar(sg, c.CY(0, 1, 1, 5), c.MS(0xffffff), c.g);
      const cr = c.MB(0x5ad2ff), cs = [[-3.4, .5], [3.6, -.8], [-5, -3.5], [5.2, -4.5], [0.6, -7], [-7, -6]];
      cs.forEach(p => { for (let k = 0; k < 4; k++) c.mk(new T.OctahedronGeometry(.18 + k * .05, 0), cr, p[0] + k * .22 - .3, .3 + k * .1, p[1] + (k % 2) * .15, null, o => { o.scale.y = 2.4; o.rotation.z = (k - 1.5) * .3; }); });
      const cap = [c.MB(0xff6ad0), c.MB(0x6affc0), c.MB(0xffe06a)], ml = [];       // hongos luminosos
      for (let i = 0; i < 14; i++) { const x = (c.hash(i, 31) - .5) * 14, z = 2 - c.hash(i, 32) * 9; if (Math.abs(x) < 1.6 && z > -2) continue; c.mk(c.CY(.04, .06, .3, 5), c.MS(0xd8d0c0), x, .15, z); ml.push(c.mk(new T.SphereGeometry(.17 + c.hash(i, 33) * .1, 7, 5, 0, Math.PI * 2, 0, Math.PI / 2), cap[i % 3], x, .3, z)); }
      c.mk(new T.CircleGeometry(2.6, 24), c.MB(0x2a6a9a, { transparent: true, opacity: .55, depthWrite: false }), 5.2, .02, -2.2, null, k => k.rotation.x = -Math.PI / 2);   // lago subterráneo
      const rip = c.mk(new T.RingGeometry(.4, .5, 24), c.MB(0x9ad8ff, { transparent: true, opacity: .4, depthWrite: false }), 5.2, .04, -2.2, null, k => k.rotation.x = -Math.PI / 2);
      const beam = c.mk(new T.CylinderGeometry(.5, 1.5, 7, 12, 1, true), c.MB(0xbfe6ff, { transparent: true, opacity: .1, depthWrite: false, side: T.DoubleSide }), -1.5, 3.5, -3);   // haz de luz desde una grieta
      [-4, -9].forEach(z => { [-2.6, 2.6].forEach(x => c.mk(c.BX(.3, 3.4, .3), c.MS(0x5a3c20), x, 1.7, z)); c.mk(c.BX(5.8, .3, .3), c.MS(0x5a3c20), 0, 3.4, z); c.mk(c.BX(.1, .5, .1), c.MS(0x3a2614), -.8, 3.1, z); });    // vigas de mina
      for (let i = 0; i < 6; i++) c.mk(c.CY(.02, .03, 1 + c.hash(i, 41) * 1.5, 4), c.MS(0x3a2a1a), -3 + i * 1.3, 6.2, 1 - c.hash(i, 42) * 4);   // raíces colgando
      const L = new T.PointLight(0x5ad2ff, 1.6, 11); L.position.set(-3, 1.2, 1); c.g.add(L); const L2 = new T.PointLight(0x7a6aff, 1.1, 10); L2.position.set(4, 1.2, -2); c.g.add(L2);
      c.upd.push(t => { L.intensity = 1.5 + .3 * Math.sin(t * 1.7); L2.intensity = 1 + .3 * Math.sin(t * 2.3 + 1); ml.forEach((m, i) => m.scale.setScalar(1 + .12 * Math.sin(t * 2 + i))); const q = (t * .4) % 1; rip.scale.setScalar(1 + q * 3); rip.material.opacity = .4 * (1 - q); beam.material.opacity = .09 + .03 * Math.sin(t); }); return { bg: 0x0a0912, fog: [4, 22] };
    },
    tower(c) {                                                          // sala del reloj: losas, pilares y arcos, alfombra, escaleras, engranajes que giran, péndulo, candelabro y ventanal
      const T = THREE; floor(c, 0x2c2a30);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 12; j++) c.mk(c.BX(1.9, .05, 1.9), c.MS((i + j) % 2 ? 0x56525c : 0x45414b), -7.6 + i * 1.95, .005, 6 - j * 2);
      c.mk(c.BX(2.2, .04, 26), c.MS(0x6a1c1c), 0, .06, -8); c.mk(c.BX(.2, .05, 26), c.MS(0xc8a030), -1.2, .07, -8); c.mk(c.BX(.2, .05, 26), c.MS(0xc8a030), 1.2, .07, -8);   // alfombra roja con bordes dorados
      [-1, 1].forEach(s => { c.mk(c.BX(1, 8, 40), c.MS(0x383440), s * 7.5, 4, -14);
        for (let i = 0; i < 6; i++) { const z = 3 - i * 3.6; c.mk(c.CY(.42, .5, 6.4, 8), c.MS(0x6a6670), s * 4.3, 3.2, z); c.mk(c.BX(1.1, .3, 1.1), c.MS(0x5a5660), s * 4.3, 6.5, z); c.mk(c.BX(1.1, .3, 1.1), c.MS(0x5a5660), s * 4.3, .15, z); if (i % 2 === 0) torch(c, s * 3.7, z + .2, 2.4, i === 0); if (i < 5) c.mk(c.BX(.9, .5, 3.6), c.MS(0x4a4652), s * 4.3, 6.75, z - 1.8); }
        for (let k = 0; k < 5; k++) c.mk(c.BX(1.4, .3 * (k + 1), .7), c.MS(0x4a4652), s * 6.4, .15 * (k + 1), -2 - k * .7);                                          // escaleras laterales
        [-1.5, -5.5].forEach(z => { c.mk(c.CY(.04, .04, 3, 4), c.MS(0x1a1a1a), s * 2.6, 7.2, z); const l = c.mk(c.BX(.3, .35, .3), c.MB(0xffd070), s * 2.6, 5.6, z); }); });
      c.mk(c.BX(16, 10, 1), c.MS(0x302c36), 0, 5, -17);
      c.mk(c.BX(3.2, 5.4, .1), c.MB(0xffd9a0), 0, 3.4, -16.4); c.mk(new T.CircleGeometry(1.6, 16, 0, Math.PI), c.MB(0xffd9a0), 0, 6.1, -16.4);
      [-.8, .8].forEach(x => c.mk(c.BX(.12, 7, .14), c.MS(0x1c1a20), x, 3.6, -16.3)); c.mk(c.BX(3.2, .12, .14), c.MS(0x1c1a20), 0, 3.4, -16.3);
      [-5.6, 5.6].forEach((x, i) => c.mk(c.BX(1.1, 3.6, .08), c.MS(i ? 0x2a2a6a : 0x6a2a2a), x, 4.4, -7.6, null, k => k.rotation.y = i ? -.1 : .1));
      const gears = [[-5.5, 5.2, -15.6, 1.6, .25], [-3.6, 7.4, -15.6, .9, -.5], [5.5, 5.8, -15.6, 1.4, -.3], [3.8, 3.4, -15.6, .8, .55]], gm = c.MS(0x8a6a2a), gd = c.MS(0x6a5020);
      gears.forEach(q => { const gr = new T.Group(); gr.position.set(q[0], q[1], q[2]); c.g.add(gr); c.mk(c.CY(q[3], q[3], .25, 16), gm, 0, 0, 0, gr, k => k.rotation.x = Math.PI / 2); c.mk(c.CY(q[3] * .3, q[3] * .3, .35, 8), gd, 0, 0, 0, gr, k => k.rotation.x = Math.PI / 2);
        for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; c.mk(c.BX(q[3] * .22, q[3] * .3, .25), gm, Math.cos(a) * q[3] * 1.05, Math.sin(a) * q[3] * 1.05, 0, gr, o => o.rotation.z = a); } c.upd.push(t => gr.rotation.z = t * q[4]); });
      const pv = new T.Group(); pv.position.set(0, 9, -15.7); c.g.add(pv); c.mk(c.BX(.1, 7.2, .1), c.MS(0x1a1a1a), 0, -3.6, 0, pv); c.mk(c.CY(.8, .8, .2, 18), c.MS(0xb08a3a), 0, -7.3, 0, pv, k => k.rotation.x = Math.PI / 2); c.upd.push(t => pv.rotation.z = Math.sin(t * 1.6) * .3);   // péndulo del reloj
      const ch = new T.Group(); ch.position.set(0, 6.4, -4); c.g.add(ch); c.mk(c.CY(.02, .02, 2, 4), c.MS(0x1a1a1a), 0, 1, 0, ch); c.mk(new T.TorusGeometry(.9, .06, 5, 16), c.MS(0x8a6a2a), 0, 0, 0, ch, k => k.rotation.x = Math.PI / 2);   // candelabro
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; c.mk(c.BX(.06, .22, .06), c.MS(0xe8dcc0), Math.cos(a) * .9, .15, Math.sin(a) * .9, ch); c.mk(c.CY(0, .06, .15, 5), c.MB(0xffc050), Math.cos(a) * .9, .35, Math.sin(a) * .9, ch); }
      const CL = new T.PointLight(0xffc070, 1.3, 12); CL.position.set(0, 5.6, -4); c.g.add(CL); c.upd.push(t => { ch.rotation.y = t * .15; CL.intensity = 1.2 + .25 * Math.sin(t * 5) + .1 * Math.sin(t * 13); });
      return { bg: 0x14121a, fog: [8, 30] };
    }
  });
})();
// FIN DE ARCHIVO
