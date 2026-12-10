/* math-theme.js — חלק ה-JS של ערכת העיצוב.
   1. מוסיף לדף את ראשי החצים של SVG (markers), כדי ש-class="t-arr c-…" יעבוד.
   2. שומר בחירה של מצב בהיר/כהה/אוטומטי (MathTheme.setScheme).
   3. עוזר לצייר חץ ב-SVG מקוד: MathTheme.arrow(svg, x1, y1, x2, y2, {color:'hint', bend:30}).
   שימוש: <script src="theme/math-theme.js" defer></script> */
(function () {
  var KEY = 'math11grade-scheme';
  var NS = 'http://www.w3.org/2000/svg';
  var COLORS = {
    ink: '--ink', muted: '--muted', given: '--given', sought: '--sought',
    answer: '--answer', error: '--error', hint: '--hint',
    c1: '--plot-1', c2: '--plot-2', c3: '--plot-3', c4: '--plot-4', c5: '--plot-5', c6: '--plot-6'
  };

  // ---- מצב בהיר/כהה ----
  function applyScheme(s) {
    var r = document.documentElement;
    if (s === 'light' || s === 'dark') r.setAttribute('data-theme', s);
    else r.removeAttribute('data-theme');
  }
  try { applyScheme(localStorage.getItem(KEY)); } catch (e) {}

  // ---- ראשי חצים ----
  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  function marker(id, w, refX, child) {
    var m = el('marker', { id: id, viewBox: '0 0 10 10', refX: refX, refY: 5,
      markerWidth: w, markerHeight: w, markerUnits: 'strokeWidth', orient: 'auto-start-reverse' });
    m.appendChild(child);
    return m;
  }
  function injectMarkers() {
    if (document.getElementById('t-markers')) return;
    var svg = el('svg', { id: 't-markers', width: 0, height: 0, 'aria-hidden': 'true', focusable: 'false' });
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    var defs = el('defs', {});
    Object.keys(COLORS).forEach(function (name) {
      var c = 'var(' + COLORS[name] + ')';
      // ראש מלא עם חריץ
      var p = el('path', { d: 'M0,0 L10,5 L0,10 L2.6,5 Z' }); p.style.fill = c;
      defs.appendChild(marker('t-ah-' + name, 4.5, 7.5, p));
      // ראש פתוח
      var o = el('path', { d: 'M1.5,1.2 L9,5 L1.5,8.8', fill: 'none', 'stroke-width': 1.5,
        'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); o.style.stroke = c;
      defs.appendChild(marker('t-oh-' + name, 5, 8.5, o));
      // נקודה
      var d = el('circle', { cx: 5, cy: 5, r: 3.2 }); d.style.fill = c;
      defs.appendChild(marker('t-dot-' + name, 3.5, 5, d));
    });
    svg.appendChild(defs);
    document.body.insertBefore(svg, document.body.firstChild);
  }
  if (document.body) injectMarkers();
  else document.addEventListener('DOMContentLoaded', injectMarkers);

  // ---- API ----
  window.MathTheme = {
    colors: Object.keys(COLORS),
    setScheme: function (s) { applyScheme(s); try { s === 'auto' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, s); } catch (e) {} },
    getScheme: function () { return document.documentElement.getAttribute('data-theme') || 'auto'; },
    /* ציור חץ ב-SVG. opts: color (שם מ-colors), bend (קשת בפיקסלים, + או −),
       open, both, dot, dashed (true/false), width (מספר) */
    arrow: function (svg, x1, y1, x2, y2, opts) {
      opts = opts || {};
      var d = 'M' + x1 + ' ' + y1 + ' ';
      if (opts.bend) {
        var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
        d += 'Q' + (mx - dy / len * opts.bend) + ' ' + (my + dx / len * opts.bend) + ' ';
      } else d += 'L';
      d += x2 + ' ' + y2;
      var cls = ['t-arr', 'c-' + (opts.color || 'ink').replace(/^c(\d)$/, '$1')];
      ['open', 'both', 'dot', 'dashed'].forEach(function (k) { if (opts[k]) cls.push(k); });
      var p = el('path', { d: d, 'class': cls.join(' ') });
      if (opts.width) p.style.strokeWidth = opts.width;
      svg.appendChild(p);
      return p;
    }
  };
})();
