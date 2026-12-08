// Utilidades low poly para efectos: sombras facetadas, halo poligonal y mini-cristales (sustituyen a texturas suaves/píxel). Solo vista.
window.TT = window.TT || {};
(function () {
  var halo = null;
  TT.LPFX = {
    // Sombra: heptágono plano negro translúcido (sin textura). Se gira -90º en X como el plano antiguo.
    shadowGeo: function (r) { return new THREE.CircleGeometry(r, 7); },
    shadowMat: function (op) { return new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: op, depthWrite: false }); },
    // Halo: dos octógonos concéntricos con borde facetado; se tiñe por material (antorchas, niebla).
    halo: function () {
      if (halo) return halo;
      var c = document.createElement('canvas'); c.width = c.height = 64; var g = c.getContext('2d');
      function oct(r, a) { g.beginPath(); for (var i = 0; i < 8; i++) { var t = Math.PI / 8 + i * Math.PI / 4; g.lineTo(32 + Math.cos(t) * r, 32 + Math.sin(t) * r); } g.closePath(); g.fillStyle = 'rgba(255,255,255,' + a + ')'; g.fill(); }
      oct(31, 0.35); oct(19, 0.7); oct(9, 1);
      halo = new THREE.CanvasTexture(c); return halo;
    }
  };
})();
// FIN DE ARCHIVO
