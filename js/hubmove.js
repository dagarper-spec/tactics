// Movimiento de las personas del pueblo low poly: avanzar por puntos, seguir huellas y postura al andar. Solo vista.
window.TT = window.TT || {};
(function () {
  function at(p) { return { x: p.g.position.x, z: p.g.position.z }; }
  function face(p, to) { var dx = to.x - p.g.position.x, dz = to.z - p.g.position.z; if (dx || dz) p.m.rotation.y = Math.atan2(dx, dz); }
  // Avanza dist por la cola de puntos (los va gastando); devuelve true si se ha movido.
  function step(p, queue, dist) {
    var moved = false;
    while (dist > 0.0001 && queue.length) {
      var q = queue[0], dx = q.x - p.g.position.x, dz = q.z - p.g.position.z, len = Math.hypot(dx, dz), go = Math.min(len, dist);
      if (len > 0.0001) { face(p, q); p.g.position.x += dx / len * go; p.g.position.z += dz / len * go; moved = true; }
      dist -= go; if (go >= len - 0.0001) queue.shift(); else break;
    }
    return moved;
  }
  // El compañero va por las huellas del líder, a un paso (gap) de distancia.
  function follow(p, leader, trail, dist) {
    var last = trail[trail.length - 1] || at(p), l = at(leader);
    if (Math.hypot(l.x - last.x, l.z - last.z) > 0.15) trail.push(l);
    var left = 0, from = at(p); trail.forEach(function (q) { left += Math.hypot(q.x - from.x, q.z - from.z); from = q; });
    return left > 0.8 && step(p, trail, Math.min(left - 0.8, dist));
  }
  // Piernas y brazos al andar; parado deja las piernas rectas.
  function pose(p, on, t) {
    var B = p.ch.P, sw = on ? Math.sin(t * 11) : 0, cw = on ? Math.cos(t * 11) : 0;
    B.legL.rotation.x = sw * 0.6; B.legR.rotation.x = -sw * 0.6;
    if (B.kneeL) { B.kneeL.rotation.x = 0.7 * Math.max(0, -cw); B.kneeR.rotation.x = 0.7 * Math.max(0, cw); B.elbowL.rotation.x = B.elbowR.rotation.x = on ? -0.2 : 0; }
    if (on) { B.armL.rotation.x = -sw * 0.5; B.armR.rotation.x = sw * 0.5; B.body.position.y = 0.34 + Math.abs(sw) * 0.04; B.head.rotation.y = 0; }
  }
  TT.HubMove = { at: at, face: face, step: step, follow: follow, pose: pose };
})();
// FIN DE ARCHIVO
