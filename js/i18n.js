// Idioma: TT.lang ('es'|'en'), TT.T(texto) y traductor automático del DOM/canvas. Las claves de TT.EN son los textos en español (también fragmentos que el código concatena).
window.TT = window.TT || {};
(function () {
  var saved = null; try { saved = localStorage.getItem('tt_lang'); } catch (e) {}
  TT.lang = saved || ((navigator.language || 'en').slice(0, 2) === 'es' ? 'es' : 'en');
  TT.setLang = function (l) { try { localStorage.setItem('tt_lang', l); } catch (e) {} location.reload(); };
  var re = null, cache = {};
  function build() {                                    // una sola expresión con todas las claves, las más largas primero
    var ks = Object.keys(TT.EN).sort(function (a, b) { return b.length - a.length; }), W = '[\\p{L}\\p{N}_]', parts = ks.map(function (k) {
      var e = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), a = new RegExp('^' + W, 'u').test(k), z = new RegExp(W + '$', 'u').test(k);
      return (a ? '(?<!' + W + ')' : '') + e + (z ? '(?!' + W + ')' : '');
    });
    try { re = new RegExp(parts.join('|'), 'gu'); } catch (e) { re = new RegExp(ks.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|'), 'g'); }
  }
  TT.T = function (s) {
    if (TT.lang !== 'en' || !s || typeof s !== 'string') return s;
    var c = cache[s]; if (c !== undefined) return c;
    if (!re) build();
    c = TT.EN[s] !== undefined ? TT.EN[s] : s.replace(re, function (m) { return TT.EN[m] !== undefined ? TT.EN[m] : m; });
    if (Object.keys(cache).length > 4000) cache = {};
    return (cache[s] = c);
  };
  if (TT.lang !== 'en') return;
  document.documentElement.lang = 'en';
  var done = typeof WeakMap === 'function' ? new WeakMap() : null;
  function skip(n) { var p = n.parentNode; return !p || p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE' || (p.closest && p.closest('#vnText,#cineText,[data-notr]')); }
  function node(n) {
    if (n.nodeType === 3) { var v = n.nodeValue; if (!v || !v.trim() || skip(n)) return; if (done && done.get(n) === v) return; var t = TT.T(v); if (t !== v) n.nodeValue = t; if (done) done.set(n, n.nodeValue); }
    else if (n.nodeType === 1) {
      if (n.nodeName === 'SCRIPT' || n.nodeName === 'STYLE') return;
      ['title', 'aria-label', 'placeholder'].forEach(function (a) { var v = n.getAttribute && n.getAttribute(a); if (v) { var t = TT.T(v); if (t !== v) n.setAttribute(a, t); } });
      for (var c = n.firstChild; c; c = c.nextSibling) node(c);
    }
  }
  function start() {
    document.title = TT.T(document.title);
    node(document.body);
    new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'characterData') node(m.target); else if (m.type === 'attributes') node(m.target); else m.addedNodes.forEach(node); }); })
      .observe(document.body, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['title', 'aria-label', 'placeholder'] });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  var P = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;       // texto dibujado en canvas (etiquetas 3D, retratos…)
  if (P) ['fillText', 'strokeText'].forEach(function (f) { var o = P[f]; P[f] = function (t) { arguments[0] = TT.T(String(t)); return o.apply(this, arguments); }; });
})();
// FIN DE ARCHIVO
