// Fondos extra para las escenas de diálogo (en vez del camino del bosque): orcs (empalizada), grave (cementerio), cavern (caverna), tower (sala de piedra).
// Cada función recibe el contexto del entorno (c) y devuelve los colores de cielo/niebla/luces que cambia. Solo vista; se usa con env: { kind: '...' }.
window.TT = window.TT || {};
TT.VNEnvX = (function () {
  const rgb = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
  function floor(c, col) { c.mk(c.BX(90, .2, 90), c.MS(col), 0, -.1, -20); }
  function torch(c, x, z, y, light) {                                   // antorcha: palo, llama que baila (y luz opcional que parpadea)
    const T = THREE, g = c.g; c.mk(c.CY(.05, .06, y, 5), c.MS(0x3a2614), x, y / 2, z); const f = c.mk(c.CY(0, .13, .42, 6), c.MB(0xffa030), x, y + .2, z), f2 = c.mk(c.CY(0, .07, .28, 6), c.MB(0xffe080), x, y + .15, z);
    let L = null; if (light) { L = new T.PointLight(0xff9040, 1.6, 9); L.position.set(x, y + .6, z + .4); g.add(L); }
    c.upd.push(t => { const s = 1 + .25 * Math.sin(t * 9 + x) + .1 * Math.sin(t * 19 + z); f.scale.y = s; f2.scale.y = s; if (L) L.intensity = 1.5 + .4 * Math.sin(t * 11 + x) + .2 * Math.sin(t * 23); });
  }
  function dead(c, x, z, s) {                                           // árbol seco: tronco inclinado y dos ramas
    c.mk(c.CY(.08 * s, .2 * s, 2.6 * s, 5), c.MS(0x2a2420), x, 1.3 * s, z, null, k => k.rotation.z = (x % 2 - 1) * .08);
    [-1, 1].forEach(d => c.mk(c.CY(.025 * s, .07 * s, 1.1 * s, 4), c.MS(0x2a2420), x + d * .35 * s, 2.3 * s, z, null, k => k.rotation.z = -d * .9));
  }
  return {
    orcs(c) {                                                           // campamento orco: doble empalizada, torres, tiendas de piel, calaveras, barriles, antorchas y estandartes con el reloj de arena
      const T = THREE, cream = 0xe8dcc0; floor(c, 0x5a4026); const logs = [], tips = [], back = [], bt = [];
      for (let i = 0; i < 30; i++) { const x = -9 + i * .62, z = -6.5 + Math.sin(i) * .1, h = 2.2 + c.hash(i, 3) * .8; logs.push({ p: [x, h / 2, z], s: [.4, h, .4], c: rgb(0x5a3a20).map(v => v * (.8 + c.hash(i, 4) * .4)) }); tips.push({ p: [x, h + .22, z], s: [.4, .5, .4], c: rgb(0x6a4a2c) }); }
      for (let i = 0; i < 24; i++) { const x = -9.5 + i * .8, h = 3 + c.hash(i, 13) * 1.2; back.push({ p: [x, h / 2, -8.4], s: [.5, h, .5], c: rgb(0x3e2814).map(v => v * (.8 + c.hash(i, 14) * .4)) }); bt.push({ p: [x, h + .3, -8.4], s: [.5, .6, .5], c: rgb(0x4e3420) }); }
      c.instanciar(logs, c.CY(.5, .5, 1, 6), c.MS(0xffffff), c.g); c.instanciar(tips, c.CY(0, .5, 1, 6), c.MS(0xffffff), c.g); c.instanciar(back, c.CY(.5, .5, 1, 6), c.MS(0xffffff), c.g); c.instanciar(bt, c.CY(0, .5, 1, 6), c.MS(0xffffff), c.g);
      c.mk(c.BX(20, .12, .12), c.MS(0x2e1c0e), 0, 1.5, -6.2); c.mk(c.BX(20, .12, .12), c.MS(0x2e1c0e), 0, 2.4, -6.2);                       // travesaños que atan los troncos
      [-1, 1].forEach(s => {                                                                                                                  // torres de vigía a los lados
        const x = s * 7.2; [[-.7, -.7], [.7, -.7], [-.7, .7], [.7, .7]].forEach(q => c.mk(c.CY(.12, .15, 4.6, 5), c.MS(0x3e2814), x + q[0], 2.3, -6.8 + q[1]));
        c.mk(c.BX(2, .18, 2), c.MS(0x4a3220), x, 4.5, -6.8); c.mk(c.BX(2, .7, .1), c.MS(0x3e2814), x, 4.95, -5.85); c.mk(new T.ConeGeometry(1.7, 1.3, 4), c.MS(0x5a4a30), x, 6.1, -6.8, null, k => k.rotation.y = .79); torch(c, x - s * .9, -5.7, 4.6, false); });
      [[-6.6, -2.6, 1.1], [6.9, -2.2, 1.0]].forEach((t, i) => { c.mk(new T.ConeGeometry(2.1 * t[2], 2.5 * t[2], 6), c.MS(i ? 0x6a5538 : 0x5e4a30), t[0], 1.25 * t[2], t[1], null, k => k.rotation.y = i * .5);          // tiendas de piel
        c.mk(c.BX(.9, 1.2, .05), c.MS(0x1c120a), t[0] + (i ? -.9 : .9), .6, t[1] + 1.6 * t[2], null, k => k.rotation.y = i ? .5 : -.5); c.mk(c.CY(.04, .04, 3.4, 4), c.MS(0x3a2614), t[0], 3.4 * t[2], t[1]); });
      for (let i = 0; i < 7; i++) { const x = -7.5 + i * 2.5 + c.hash(i, 20), z = -5.6;                                                         // calaveras en estacas
        c.mk(c.CY(.04, .05, 1.3, 4), c.MS(0x3a2614), x, .65, z); c.mk(c.BX(.26, .24, .24), c.MS(cream), x, 1.4, z); c.mk(c.BX(.2, .1, .2), c.MS(cream), x, 1.25, z + .03);
        c.mk(c.BX(.06, .06, .05), c.MS(0x120a06), x - .06, 1.43, z + .12); c.mk(c.BX(.06, .06, .05), c.MS(0x120a06), x + .06, 1.43, z + .12); }
      for (let i = 0; i < 6; i++) { const x = (i < 3 ? -1 : 1) * (3.2 + (i % 3) * .7 + c.hash(i, 21)), z = -4.6 + (i % 2) * .8;                      // barriles y cajas
        if (i % 2) c.mk(c.CY(.36, .36, .7, 8), c.MS(0x5a3c20), x, .35, z); else c.mk(c.BX(.7, .6, .7), c.MS(0x6a4a2c), x, .3, z, null, k => k.rotation.y = i); }
      for (let i = 0; i < 26; i++) c.mk(c.BX(.3, .05, .06), c.MS(cream), (c.hash(i, 22) - .5) * 14, .03, 2 - c.hash(i, 23) * 8, null, k => k.rotation.y = c.hash(i, 24) * 3);   // huesos por el suelo
      for (let i = 0; i < 12; i++) c.mk(c.CY(.3, .35, .35 + c.hash(i, 7) * .3, 6), c.MS(0x4a3220), (c.hash(i, 8) - .5) * 16, .15, 2 - c.hash(i, 9) * 8);   // tocones
      [[-4.2, -5.6, 3.6], [4.2, -5.6, 3.6], [-8.4, -5.2, 3.2], [8.2, -5.2, 3.2]].forEach((p, i) => {                                           // estandartes: tela roja con borde y reloj de arena
        const x = p[0], z = p[1], h = p[2]; c.mk(c.CY(.05, .06, h + .8, 5), c.MS(0x3a2614), x, (h + .8) / 2, z); c.mk(c.BX(1.5, .08, .08), c.MS(0x3a2614), x, h + .75, z);
        c.mk(c.BX(1.3, 2.1, .05), c.MS(0x2a0a08), x, h - .4, z); c.mk(c.BX(1.15, 1.95, .06), c.MS(0x8a1e14), x, h - .4, z + .02);
        const e = c.MB(0xf0dca0), ez = z + .07, ey = h - .15; c.mk(c.BX(.6, .08, .04), e, x, ey + .55, ez); c.mk(c.BX(.6, .08, .04), e, x, ey - .55, ez);
        c.mk(new T.ConeGeometry(.26, .5, 4), e, x, ey + .28, ez, null, k => { k.rotation.x = Math.PI; k.rotation.y = .79; k.scale.z = .15; }); c.mk(new T.ConeGeometry(.26, .5, 4), e, x, ey - .28, ez, null, k => { k.rotation.y = .79; k.scale.z = .15; });
        for (let k = 0; k < 3; k++) c.mk(c.BX(.12, .3, .04), c.MS(0x8a1e14), x - .4 + k * .4, h - 1.55, z + .02); torch(c, x + (i % 2 ? -.8 : .8), z + .3, 2.2, i < 2); });
      torch(c, -2.6, -2.4, 1.5, false); torch(c, 2.8, -2.2, 1.5, false); return { bg: 0x2a1c18, fog: [10, 36] };
    },
    grave(c) {                                                          // cementerio: lápidas torcidas, cruces, árboles secos y valla de hierro
      floor(c, 0x26302a); const st = [];
      for (let i = 0; i < 46; i++) { const x = (c.hash(i, 1) - .5) * 16, z = 4 - c.hash(i, 2) * 24; if (Math.abs(x) < 1.2) continue; const h = .6 + c.hash(i, 3) * .7; st.push({ p: [x, h / 2, z], s: [.5, h, .14], c: rgb(0x7a7e84).map(v => v * (.7 + c.hash(i, 5) * .4)) }); }
      c.instanciar(st, c.BX(1, 1, 1), c.MS(0xffffff), c.g);
      for (let i = 0; i < 8; i++) { const x = (i % 2 ? 1 : -1) * (2.6 + c.hash(i, 6) * 3), z = 2 - i * 2.6; c.mk(c.BX(.1, 1.1, .1), c.MS(0x8a8e94), x, .55, z); c.mk(c.BX(.5, .1, .1), c.MS(0x8a8e94), x, .85, z); }
      for (let i = 0; i < 9; i++) dead(c, (i % 2 ? 1 : -1) * (4 + c.hash(i, 9) * 6), 3 - i * 3, .9 + c.hash(i, 10) * .6);
      for (let i = 0; i < 40; i++) { c.mk(c.BX(.04, 1.1, .04), c.MS(0x15171a), -7 + i * .36, .55, -8); c.mk(new THREE.ConeGeometry(.05, .2, 4), c.MS(0x15171a), -7 + i * .36, 1.2, -8); }
      c.mk(c.BX(14.4, .05, .05), c.MS(0x15171a), 0, 1, -8); return { bg: 0x161c24, fog: [5, 24] };
    },
    cavern(c) {                                                         // caverna: rocas oscuras, estalactitas y cristales azules que brillan
      const T = THREE; floor(c, 0x2a2630); const rk = [], st = [];
      for (let i = 0; i < 44; i++) { const side = i % 2 ? 1 : -1, x = side * (3.6 + c.hash(i, 1) * 6), z = 5 - c.hash(i, 2) * 26, s = 1 + c.hash(i, 3) * 2.2; rk.push({ p: [x, s * .5, z], s: [s * 1.3, s, s * 1.2], c: rgb(0x3a3440).map(v => v * (.7 + c.hash(i, 4) * .5)) }); }
      c.instanciar(rk, c.IC(1), c.MS(0xffffff), c.g);
      for (let i = 0; i < 40; i++) { const x = (c.hash(i, 5) - .5) * 16, z = 4 - c.hash(i, 6) * 26, h = .8 + c.hash(i, 7) * 2; st.push({ p: [x, 7 - h / 2, z], s: [.5, h, .5], c: rgb(0x3e3844) }); }
      c.instanciar(st, c.CY(0, 1, 1, 5), c.MS(0xffffff), c.g);
      const cr = c.MB(0x5ad2ff), cs = [[-3.4, .5], [3.6, -.8], [-5, -3.5], [5.2, -4.5], [0.6, -7]];
      cs.forEach((p, i) => { for (let k = 0; k < 3; k++) c.mk(new T.OctahedronGeometry(.18 + k * .05, 0), cr, p[0] + k * .22 - .2, .3 + k * .12, p[1] + (k % 2) * .15, null, o => { o.scale.y = 2.4; o.rotation.z = (k - 1) * .3; }); });
      const L = new T.PointLight(0x5ad2ff, 1.6, 11); L.position.set(-3, 1.2, 1); c.g.add(L); const L2 = new T.PointLight(0x7a6aff, 1.1, 10); L2.position.set(4, 1.2, -2); c.g.add(L2);
      c.upd.push(t => { L.intensity = 1.5 + .3 * Math.sin(t * 1.7); L2.intensity = 1 + .3 * Math.sin(t * 2.3 + 1); }); return { bg: 0x0a0912, fog: [4, 22] };
    },
    tower(c) {                                                          // sala de la torre: suelo de losas, pilares con antorchas, muros y gran ventanal al fondo
      const T = THREE; floor(c, 0x2c2a30);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 12; j++) c.mk(c.BX(1.9, .05, 1.9), c.MS((i + j) % 2 ? 0x56525c : 0x45414b), -7.6 + i * 1.95, .005, 6 - j * 2);
      [-1, 1].forEach(s => { c.mk(c.BX(1, 8, 40), c.MS(0x383440), s * 7.5, 4, -14);
        for (let i = 0; i < 6; i++) { const z = 3 - i * 3.6; c.mk(c.CY(.42, .5, 6.4, 8), c.MS(0x6a6670), s * 4.3, 3.2, z); c.mk(c.BX(1.1, .3, 1.1), c.MS(0x5a5660), s * 4.3, 6.5, z); c.mk(c.BX(1.1, .3, 1.1), c.MS(0x5a5660), s * 4.3, .15, z); if (i % 2 === 0) torch(c, s * 3.7, z + .2, 2.4, i === 0); } });
      c.mk(c.BX(16, 10, 1), c.MS(0x302c36), 0, 5, -17);
      c.mk(c.BX(3.2, 5.4, .1), c.MB(0xffd9a0), 0, 3.4, -16.4); c.mk(new T.CircleGeometry(1.6, 16, 0, Math.PI), c.MB(0xffd9a0), 0, 6.1, -16.4);   // ventanal con arco
      [-.8, .8].forEach(x => c.mk(c.BX(.12, 7, .14), c.MS(0x1c1a20), x, 3.6, -16.3)); c.mk(c.BX(3.2, .12, .14), c.MS(0x1c1a20), 0, 3.4, -16.3);
      [-5.6, 5.6].forEach((x, i) => c.mk(c.BX(1.1, 3.6, .08), c.MS(i ? 0x2a2a6a : 0x6a2a2a), x, 4.4, -7.6, null, k => k.rotation.y = i ? -.1 : .1));
      return { bg: 0x14121a, fog: [8, 30] };
    }
  };
})();
// FIN DE ARCHIVO
