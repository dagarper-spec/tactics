// Escala de los efectos de habilidad con el nivel del héroe: cuanto más nivel, más espectacular (y más luz). Solo vista.
// of(unidad) -> 1 (niv. 1-2), 2 (3-5) o 3 (6-8); k(t) = multiplicador de partículas/tamaños; light(scene) = UNA luz puntual compartida (intensidad 0 en reposo,
// así el número de luces de la escena no cambia nunca) con pulse() para fogonazos y hold() para brillo sostenido (carga del orbe).
window.TT = window.TT || {};
(function () {
  var K = [1, 1, 1.7, 2.6];
  TT.FXTier = {
    of: function (u) { var l = (u && u.lv) || 1; return l >= 6 ? 3 : l >= 3 ? 2 : 1; },
    k: function (t) { return K[t] || 1; },
    light: function (scene) {
      var s = scene.userData; if (s.fxLight) return s.fxLight;
      var L = new THREE.PointLight(0xffffff, 0, 11, 2), P = { t: 0, dur: 1, i: 0 }, H = { i: 0 }, last = -1;
      scene.add(L);
      return (s.fxLight = {
        pulse: function (x, y, z, col, i, dur) { L.position.set(x, y, z); L.color.setHex(col); P.t = 0; P.dur = dur || 0.5; P.i = i * (TT.FXTier.dim || 1) * 0.5; },   // dim: <1 en el desierto (el fondo claro quemaba los efectos)
        hold: function (x, y, z, col, i) { L.position.set(x, y, z); L.color.setHex(col); H.i = i * (TT.FXTier.dim || 1) * 0.5; },
        update: function (dt, time) { if (time === last) return; last = time; P.t += dt; var p = P.t < P.dur ? P.i * (1 - P.t / P.dur) : 0; L.intensity = Math.max(p, H.i); H.i = 0; }
      });
    }
  };
})();
// FIN DE ARCHIVO
