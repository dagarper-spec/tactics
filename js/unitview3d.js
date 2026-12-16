// Vista de unidades en 3D low poly (mismo contrato que TT.UnitView): modelos con rig, animación procedural por habilidad, anillo de bando y sombra.
window.TT = window.TT || {};
(function () {
  var P = TT.PAL, hex = TT.hex, M = TT.Map, STEP = 0.28, TAU = Math.PI * 2;
  function wpos(x, y) { return new THREE.Vector3(x, M.topY(x, y), y); }
  function sm(a, b, p) { return Math.max(0, Math.min(1, (p - a) / (b - a))); }
  function wrap(a) { while (a > Math.PI) a -= TAU; while (a < -Math.PI) a += TAU; return a; }

  // Pose de brazos/cuerpo según el tipo de animación y su progreso p (0-1). Devuelve el giro extra del cuerpo (remolino).
  function armPose(kind, p, B) {
    var spin = 0;
    switch (kind) {
      case 'swing': B.armR.rotation.x = p < 0.35 ? -2.5 * p / 0.35 : p < 0.55 ? -2.5 + 3.4 * sm(0.35, 0.55, p) : 0.9 * (1 - sm(0.55, 1, p)); B.body.rotation.x = p < 0.4 ? -0.15 * p / 0.4 : 0.22 * (1 - sm(0.4, 0.7, p)); break;
      case 'thrust': B.armR.rotation.x = -1.5 * (p < 0.3 ? p / 0.3 : p < 0.7 ? 1 : 1 - sm(0.7, 1, p)); B.body.rotation.x = 0.12 * sm(0.3, 0.45, p); break;
      case 'bash': B.armL.rotation.x = -1.4 * Math.sin(Math.PI * sm(0.15, 0.8, p)); B.armR.rotation.x = -0.6; B.body.rotation.x = 0.18 * Math.sin(Math.PI * sm(0.2, 0.75, p)); break;
      case 'spin': spin = TAU * sm(0.15, 0.85, p); B.armR.rotation.z = -1.4; B.armL.rotation.z = 1.4; B.armR.rotation.x = -0.2; break;
      case 'shoot': case 'aim': B.armL.rotation.x = -1.55; B.armR.rotation.x = -1.3 + 0.35 * sm(0.4, 0.6, p); break;
      case 'volley': B.armL.rotation.x = B.armR.rotation.x = -2.5; break;
      default: var up = -2.7 * Math.min(1, p * 3.5); B.armL.rotation.x = B.armR.rotation.x = up + 0.12 * Math.sin(p * 30); B.armR.rotation.z = -0.2; B.armL.rotation.z = 0.2;   // lanzar hechizo / grito
    }
    return spin;
  }

  TT.UnitView3D = {
    build: function (scene) {
      var items = [], byId = {}, picks = [], selected = null;
      var shadowTex = TT.Sprites.shadow(), ringGeo = new THREE.RingGeometry(0.34, 0.46, 24), shGeo = new THREE.PlaneGeometry(0.95, 0.95), lpShGeo = TT.LPFX.shadowGeo(0.42);
      function mk(u, i) {                                          // crea la vista de una unidad (también las invocadas en pleno combate)
        if (TT.LPGear) TT.LPGear.cur = u.side === 'hero' ? TT.LPGear.of(u.lv) : 1; var ch = TT.LPChar.make(u.type, true); if (TT.LPGear) TT.LPGear.cur = 1; var v = { u: u, i: i, ch: ch, path: null, t: 0, idx: 0, done: null, pos: wpos(u.x, u.y), face: u.face, yaw: 0, clock: i * 1.7 };
        v.atk = 0; v.flash = 0; v.dying = 0; v.hurt = 0; v.dmax = 1.0; v.anim = null; v.gt = 0;
        v.group = new THREE.Group(); v.model = new THREE.Group(); v.model.add(ch.g);
        v.baseCol = hex(u.side === 'hero' ? P.side.hero : P.side.enemy);
        v.ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: v.baseCol, transparent: true, opacity: 0.9, depthWrite: false }));
        v.ring.rotation.x = -Math.PI / 2; v.ring.position.y = 0.03;
        v.shadow = new THREE.Mesh(lpShGeo, TT.LPFX.shadowMat(0.3));
        v.shadow.rotation.x = -Math.PI / 2; v.shadow.position.y = 0.02;
        var hh = 1.3 * ch.scale;
        v.pick = new THREE.Mesh(new THREE.BoxGeometry(0.75, hh, 0.75), new THREE.MeshBasicMaterial({ visible: false })); v.pick.position.y = hh / 2; v.pick.userData.unit = u;
        v.group.add(v.shadow, v.ring, v.model, v.pick); v.group.position.copy(v.pos);
        if (ch.raw && ch.raw.jhon && TT.JohnAnim) { v.tom = TT.JohnAnim.make(scene, v); v.john = true; }   // John con ropa de batalla: arco y habilidades propias (js/johnanim.js)
        else if (ch.raw && ch.raw.helen && TT.HelenAnim) { v.tom = TT.HelenAnim.make(scene, v); v.helen = true; }   // Helen con ropa de batalla: hechizos propios (js/helenanim.js)
        else if (ch.raw && ch.raw.martha && TT.MarthaAnim) { v.tom = TT.MarthaAnim.make(scene, v); v.martha = true; }   // Martha con ropa de batalla: habilidades propias (js/marthaanim.js)
        else if (ch.raw && ch.raw.sword && TT.TomAnim) { TT.TomAnim.live = true; v.tom = TT.TomAnim.make(scene, v); }   // Tom con armadura: habilidades propias (js/tomanim.js)
        else if (ch.raw && ch.raw.arma && TT.EnemyAnim && TT.EnemyAnim.has(u.type)) { v.tom = TT.EnemyAnim.make(scene, v); v.enemy = true; }   // enemigos del ejército: js/enemyanim.js
        var f0 = TT.DIR[u.face]; v.yaw = Math.atan2(f0[0], f0[1]);
        scene.add(v.group); items.push(v); byId[u.id] = v; picks.push(v.pick); if (u.hp <= 0) { v.group.visible = false; v.dying = -1; }   // héroe caído en una batalla anterior: no aparece
      }
      TT.Units.list.forEach(mk);

      return {
        picks: picks, items: items, add: function (u) { mk(u, items.length); },
        busy: function () { return items.some(function (v) { return !!v.path || v.atk > 0; }); },
        select: function (u) { selected = u; },
        face: function (u) { byId[u.id].face = u.face; },
        flash: function (u) { var v = byId[u.id]; v.flash = 0.3; v.hurt = TT.HurtAnim && TT.HurtAnim.can(v.ch) ? TT.HurtAnim.dur : 0.35; v.hurtT = 0; if (v.tom && v.tom.hurt) v.tom.hurt(); },
        kill: function (u) { var v = byId[u.id]; v.dmax = 1.0; if (v.tom) { v.tom.die(); v.dmax = TT.TomAnim.dieTime; } v.dying = v.dmax; },
        attack: function (u, skillId, aim) {
          var v = byId[u.id], E = v.enemy ? TT.EnemyAnim : v.john ? TT.JohnAnim : v.helen ? TT.HelenAnim : v.martha ? TT.MarthaAnim : TT.TomAnim;
          if (v.tom && (v.enemy ? E.has(u.type, skillId) : E.has(skillId))) {   // Tom y los enemigos del ejército: animación propia (aim = objetivo para los proyectiles)
            var ap = aim ? wpos(aim.x, aim.y) : null; if (ap) ap.y += 0.9;
            v.tom.start(skillId, ap); v.atk = v.enemy ? E.dur(u.type, skillId) : E.dur(skillId); v.adur = v.atk; v.anim = null; return;
          }
          v.anim = TT.Anim.kindOf(skillId); v.adur = TT.Anim.dur(v.anim); v.atk = v.adur; v.gcol = TT.Anim.glowColor(skillId); v.gtype = TT.Skills[skillId].type || 'light';
        },
        posOf: function (u) { return byId[u.id].pos; },
        snap: function (u) { var v = byId[u.id]; v.path = null; v.pos.copy(wpos(u.x, u.y)); v.face = u.face; },
        moveAlong: function (u, path, done) {
          var v = byId[u.id], pts = [v.pos.clone()];
          path.forEach(function (c) { pts.push(wpos(c.x, c.y)); });
          v.path = pts; v.idx = 0; v.t = 0; v.done = done || null;
        },
        update: function (dt, yaw, time) {
          for (var k = 0; k < items.length; k++) {
            var v = items[k], B = v.ch.P, hop = 0, walk = false;
            v.clock += dt;
            if (v.path) {                                        // recorrido casilla a casilla
              var a = v.path[v.idx], b = v.path[v.idx + 1], dy = Math.abs(b.y - a.y), dur = STEP + (dy > 0.01 ? 0.08 : 0);
              v.t += dt / dur; var t = Math.min(1, v.t); v.pos.lerpVectors(a, b, t); walk = true;
              v.face = TT.faceOf(b.x - a.x, b.z - a.z);
              if (v.t >= 1) {
                v.idx++; v.t = 0; TT.Audio.play('step', 0.7);
                if (v.idx >= v.path.length - 1) { v.pos.copy(v.path[v.path.length - 1]); v.path = null; if (v.done) { var d = v.done; v.done = null; d(); } }
              }
            }
            var fd = TT.DIR[v.face], ty = Math.atan2(fd[0], fd[1]);
            v.yaw += wrap(ty - v.yaw) * Math.min(1, dt * 16);          // giro suave hacia donde mira
            // Postura base: reposo (respira) o paso (piernas y brazos opuestos).
            var sw = walk ? Math.sin(v.clock * 12) : 0, bob = walk ? Math.abs(sw) * 0.06 : Math.sin(v.clock * 2.4) * 0.012, ar = B.armsFwd ? -1.35 : 0;
            B.legL.rotation.x = sw * 0.7; B.legR.rotation.x = -sw * 0.7;
            B.armL.rotation.x = ar - sw * 0.6 + (walk ? 0 : Math.sin(v.clock * 2) * 0.05); B.armR.rotation.x = ar + sw * 0.6 - (walk ? 0 : Math.sin(v.clock * 2) * 0.05);
            B.armL.rotation.z = B.armR.rotation.z = 0; B.body.rotation.x = 0; B.body.position.y = 0.34 + bob; B.head.rotation.y = walk ? 0 : Math.sin(v.clock * 0.9 + k) * 0.2;
            if (B.kneeL) {                                       // modelos con rodillas y codos (David)
              var cw = walk ? Math.cos(v.clock * 12) : 0;
              B.kneeL.rotation.x = 0.7 * Math.max(0, -cw); B.kneeR.rotation.x = 0.7 * Math.max(0, cw);
              B.ankleL.rotation.x = -(B.legL.rotation.x + B.kneeL.rotation.x) * 0.9; B.ankleR.rotation.x = -(B.legR.rotation.x + B.kneeR.rotation.x) * 0.9;
              B.elbowL.rotation.x = walk ? -0.15 - 0.2 * Math.max(0, sw) : 0; B.elbowR.rotation.x = walk ? -0.15 - 0.2 * Math.max(0, -sw) : 0;
            }
            var spin = 0, fwd = 0, up = 0, an = null;
            if (v.atk > 0 && v.anim) {                             // animación de la habilidad (Tom usa la suya)
              v.atk -= dt; var p = 1 - Math.max(0, v.atk) / v.adur; an = TT.Anim.sample(v.anim, p); fwd = an.fwd; up = an.up;
              spin = armPose(v.anim, p, B);
              if (an.glow && (v.gt -= dt) <= 0) { v.gt = 0.1; TT.Impact.burst({ x: v.pos.x, y: v.pos.y + 0.5, z: v.pos.z }, v.gtype, an.glow > 1, v.gcol); }
            }
            if (v.hurt > 0) {                                      // al recibir daño: se arquea y se retuerce (js/hurtanim.js); sin retroceso del cuerpo
              var HA = TT.HurtAnim, can = HA && HA.can(v.ch);
              if (can && (v.dying > 0 || (v.tom && v.tom.active))) { v.hurt = 0; if (v.hurtOn) { v.hurtOn = false; HA.clear(v.ch, v.tom); } }
              else if (can) { v.hurtT += dt; v.hurt -= dt; if (v.hurt > 0) { v.hurtOn = true; HA.pose(v.ch, v.hurtT); } else { v.hurtOn = false; HA.clear(v.ch, v.tom); } }
              else { fwd += -0.12 * Math.sin(Math.PI * (1 - v.hurt / 0.35)); v.hurt -= dt; }
            }
            v.group.position.set(v.pos.x + fd[0] * fwd, v.pos.y + up + B.h + (B.h ? Math.sin(time * 2 + k) * 0.04 : 0), v.pos.z + fd[1] * fwd);
            if (v.tom) { v.atk -= v.anim ? 0 : dt; v.tom.update(dt, time); }
            v.model.rotation.y = v.yaw + spin; v.model.position.y = 0; v.model.rotation.x = 0; v.model.scale.setScalar(1);
            var sel = selected === v.u, pulse = sel ? 1 + 0.08 * Math.sin(time * 6) : 1;
            v.ring.material.color.setHex(sel ? hex(P.side.select) : v.baseCol); v.ring.scale.set(pulse, pulse, 1); v.ring.position.y = 0.03 - B.h;
            v.shadow.position.y = 0.02 - B.h; v.shadow.scale.set(1 - (up + B.h) * 0.8, 1 - (up + B.h) * 0.8, 1);
            if (v.flash > 0) v.flash -= dt;
            var f = Math.max(0, v.flash / 0.3), brk = v.u.broken;                      // parpadeo rojo al recibir daño; azulado si está roto
            v.ch.mats.forEach(function (m) { if (f > 0) { m.emissive.setHex(0xff3322); m.emissiveIntensity = f * 1.3; } else if (brk) { m.emissive.setHex(0x1a2a77); m.emissiveIntensity = 0.9; } else { m.emissive.setHex(m.userData.em); m.emissiveIntensity = m.userData.ei; } });
            if (v.dying > 0) {                                                         // cae hacia atrás y se encoge
              v.dying -= dt; var e = Math.min(1, (1 - v.dying / v.dmax) / 0.55); e *= e;
              if (!v.tom) { v.model.rotation.x = -Math.PI / 2 * e; v.model.position.y = 0.12 * e; }   // Tom cae con su propia animación if (v.dying < 0.3) v.model.scale.setScalar(Math.max(0.01, v.dying / 0.3));
              if (v.dying <= 0) { v.dying = -1; v.group.visible = false; }
            }
          }
        }
      };
    }
  };
})();
// FIN DE ARCHIVO
