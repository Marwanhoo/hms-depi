/* ==========================================================================
   HMS deck — COMPONENTS
   Small helpers that return HTML strings. Slide files (js/slides/*.js) use
   them inside template literals.

     Slide({...})                       register a slide (one call per file)
     Glow(position, color)              drifting background light
     CountUp(value)                     number that counts up from 0
     Handwrite(text, {...})             Caveat text "written" left → right
     PenPath({...})                     hand-drawn SVG stroke that draws itself
     GrowBar({...}) / BarChart(rows)    bars that grow from the left
     PillBar(text, {...})               rounded timeline bar (grows from left)
     KpiRow / StepCards / WalkCards     the card rows that repeat across slides
     Fragment(html)                     hidden until the presenter clicks

   Simple entrances are plain CSS classes — see css/motion.css:
     class="rise d3"   class="pop d7"   class="fade"   class="grow"
   ========================================================================== */
(function (global) {
  'use strict';

  var slides = [];

  /* ---- tiny utilities --------------------------------------------------- */

  /** Escape plain text so it is safe inside HTML (so data can contain & < >). */
  function esc(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  /* ---- <Slide> ---------------------------------------------------------- */

  /**
   * Register a slide. Slides appear in the order their files are loaded in
   * index.html; the footer number is worked out automatically.
   *
   *   title    short name (read by screen readers)
   *   glow     [Glow(...), Glow(...)]
   *   bg       'deep' for the darker #151517 background
   *   pad      'cover' for 128px padding on all sides
   *   footer   false to hide the footer (cover, Q&A)
   *   body     HTML that flows inside the padded content area
   *   overlay  HTML placed freely on the 1920×1080 slide (position:absolute)
   *   onEnter  function (slideElement) { ... }  optional, runs on every entry
   *   assets   ['assets/file.mp4']  files the slide loads from JavaScript, so they
   *            are downloaded ahead of time too (pictures in the HTML are found automatically)
   */
  function Slide(def) {
    slides.push(def);
    return def;
  }

  /* ---- <Glow> ----------------------------------------------------------- */

  /* left/top of the 1200px circle, and the offset it drifts in FROM */
  var GLOW_POS = {
    tr: { x: 1240, y: -720, fx: -520, fy: 160 },
    tl: { x: -680, y: -720, fx: 520,  fy: 160 },
    br: { x: 1260, y: 520,  fx: -480, fy: -260 },
    bl: { x: -700, y: 500,  fx: 480,  fy: -260 },
    tc: { x: 360,  y: -860, fx: -600, fy: 0 },
    mr: { x: 1500, y: -80,  fx: 0,    fy: -420 },
    bc: { x: 400,  y: 700,  fx: 600,  fy: 0 }
  };

  var GLOW_COLOR = {
    teal:     { rgb: '84, 170, 200',  a: 0.55 },
    lavender: { rgb: '165, 125, 245', a: 0.45 },
    mint:     { rgb: '45, 205, 160',  a: 0.38 },
    crimson:  { rgb: '201, 24, 74',   a: 0.38 }
  };

  /** Glow('tr', 'teal') — position: tr tl br bl tc mr bc · colour: teal lavender mint crimson */
  function Glow(pos, color) {
    var p = GLOW_POS[pos] || GLOW_POS.tr;
    var c = GLOW_COLOR[color] || GLOW_COLOR.teal;
    return '<div class="glow" style="--x:' + p.x + 'px;--y:' + p.y + 'px;' +
      '--fx:' + p.fx + 'px;--fy:' + p.fy + 'px;--g:' + c.rgb + ';--a:' + c.a + '"></div>';
  }

  /* ---- <CountUp> -------------------------------------------------------- */

  /**
   * CountUp('370') or CountUp('100%') → counts 0 → value in 1.4s (suffix kept).
   * You can also just add the attribute yourself:  <div data-count>370</div>
   */
  function CountUp(value, className) {
    return '<span' + (className ? ' class="' + className + '"' : '') + ' data-count>' + esc(value) + '</span>';
  }

  /* ---- <Handwrite> ------------------------------------------------------ */

  /**
   * Handwrite('graduation project!', { x: 540, y: 236, size: 56, at: 1.0, dur: 0.8 })
   *   x, y   position on the 1920×1080 slide        size  font-size in px
   *   at     start time in seconds                   dur   writing time in seconds
   *   color  optional CSS colour (default mint)
   */
  function Handwrite(text, o) {
    o = o || {};
    var style = 'left:' + (o.x || 0) + 'px;top:' + (o.y || 0) + 'px;' +
      'font-size:' + (o.size || 56) + 'px;' +
      '--at:' + (o.at || 0) + 's;--dur:' + (o.dur || 0.8) + 's;' +
      (o.color ? 'color:' + o.color + ';' : '');
    return '<div class="hw" style="' + style + '">' +
      '<span class="hw-clip"><span class="hw-ink">' + esc(text) + '</span></span></div>';
  }

  /* ---- <PenPath> -------------------------------------------------------- */

  /**
   * PenPath({ x, y, w, h, strokes: [{ d: 'M…', at: 1.6, dur: 0.5 }, …], color, width })
   *   x, y, w, h  box of the drawing on the slide (the path uses 0…w / 0…h)
   *   strokes     drawn one after another; `at` = start (s), `dur` = length (s)
   *   color       stroke colour (default mint)      width  stroke width (default 4)
   */
  function PenPath(o) {
    var style = 'left:' + o.x + 'px;top:' + o.y + 'px;' +
      (o.color ? '--pen:' + o.color + ';' : '') +
      (o.width ? '--pen-w:' + o.width + ';' : '');
    var paths = o.strokes.map(function (s) {
      return '<path d="' + s.d + '" pathLength="1" style="--at:' + s.at + 's;--dur:' + s.dur + 's"/>';
    }).join('');
    return '<svg class="pen" style="' + style + '" width="' + o.w + '" height="' + o.h + '" ' +
      'viewBox="0 0 ' + o.w + ' ' + o.h + '" aria-hidden="true">' + paths + '</svg>';
  }

  /* ---- <GrowBar> -------------------------------------------------------- */

  /** GrowBar({ pct: 63.3, color: 'lav', delay: 400 }) → one track with a growing fill */
  function GrowBar(o) {
    return '<div class="track"><div class="fill grow c-' + o.color + '" ' +
      'style="width:' + o.pct + '%;--d:' + (o.delay || 0) + 'ms"></div></div>';
  }

  /**
   * BarChart(rows, { labelWidth, max, delay, step })
   *   rows: [{ label: 'Patients', note: '· Esraa', value: 50, color: 'lav' }, …]
   *   Bar length = value ÷ the biggest value (or `max`). Bars grow one after
   *   another, `step` ms apart, starting at `delay` ms.
   */
  function BarChart(rows, o) {
    o = o || {};
    var max = o.max || Math.max.apply(null, rows.map(function (r) { return r.value; }));
    var start = o.delay == null ? 400 : o.delay;
    var step = o.step == null ? 70 : o.step;

    var html = rows.map(function (r, i) {
      var pct = Math.round((r.value / max) * 1000) / 10;
      var delay = start + i * step;
      return '<div class="bar-row rise" style="--d:' + Math.max(0, delay - 120) + 'ms">' +
        '<div class="bar-label">' + esc(r.label) +
          (r.note ? ' <small>' + esc(r.note) + '</small>' : '') + '</div>' +
        GrowBar({ pct: pct, color: r.color, delay: delay }) +
        // the value counts up while its bar grows
        '<div class="bar-val" data-count data-count-delay="' + delay + '" data-count-dur="850" data-count-quiet>' + esc(r.value) + '</div>' +
      '</div>';
    }).join('');

    return '<div class="bars"' + (o.labelWidth ? ' style="--lw:' + o.labelWidth + 'px"' : '') + '>' + html + '</div>';
  }

  /* ---- timeline pill bar ------------------------------------------------ */

  /**
   * PillBar('Planning', { color: 'sky', delay: 150, chip: 'LEAD', style: 'left:…' })
   * The rounded bar with a dark dot on the left; grows from the left.
   */
  function PillBar(text, o) {
    o = o || {};
    return '<div class="tl-bar grow' + (o.color ? ' c-' + o.color : '') + (o.className ? ' ' + o.className : '') + '" ' +
      'style="' + (o.style ? o.style + ';' : '') + '--d:' + (o.delay || 0) + 'ms">' +
      '<i class="tl-dot"></i>' +
      '<span class="tl-name">' + esc(text) + '</span>' +
      (o.chip ? '<span class="tl-chip">' + esc(o.chip) + '</span>' : '') +
    '</div>';
  }

  /* ---- repeated card patterns ------------------------------------------- */

  var COLOR_CYCLE = ['sky', 'lav', 'mint', 'crim', 'sky', 'lav'];

  /**
   * KpiRow([{ value: '370', caption: 'Test cases', count: true, mint: true }, …])
   *   count: true → the number counts up        mint: true → mint coloured number
   */
  function KpiRow(items, o) {
    o = o || {};
    var first = o.first == null ? 2 : o.first;
    return '<div class="kpis">' + items.map(function (it, i) {
      return '<div class="kpi rise d' + (first + i) + '">' +
        '<div class="kpi-num' + (it.mint ? ' mint' : '') + '"' + (it.count ? ' data-count' : '') + '>' + esc(it.value) + '</div>' +
        '<div class="kpi-cap">' + esc(it.caption) + '</div>' +
      '</div>';
    }).join('') + '</div>';
  }

  /**
   * StepCards([{ title, text }, …]) → the 3-column grid of "Step 0N" cards.
   * Pill colours cycle sky, lavender, mint, crimson, sky, lavender.
   */
  function StepCards(items, o) {
    o = o || {};
    var first = o.first == null ? 2 : o.first;
    return '<div class="steps' + (o.tight ? ' tight' : '') + '">' + items.map(function (it, i) {
      return '<div class="card step c-' + (it.color || COLOR_CYCLE[i % COLOR_CYCLE.length]) + ' rise d' + (first + i) + '">' +
        '<span class="pill sm pop" style="--d:' + ((first + i) * 50 + 120) + 'ms">Step ' + pad2(i + 1) + '</span>' +
        '<h3 class="h3">' + esc(it.title) + '</h3>' +
        '<p>' + esc(it.text) + '</p>' +
      '</div>';
    }).join('') + '</div>';
  }

  /** WalkCards([{ tag: 'EXCEL', color: 'sky', title, text }, …]) → walkthrough cards */
  function WalkCards(items, o) {
    o = o || {};
    var first = o.first == null ? 3 : o.first;
    return '<div class="walks ' + (items.length === 2 ? 'two' : 'three') + '">' + items.map(function (it, i) {
      return '<div class="card walk c-' + it.color + ' rise d' + (first + i * 2) + '">' +
        '<span class="pill pop" style="--d:' + ((first + i * 2) * 50 + 120) + 'ms">' + esc(it.tag) + '</span>' +
        '<h3 class="h3">' + esc(it.title) + '</h3>' +
        '<p>' + esc(it.text) + '</p>' +
      '</div>';
    }).join('') + '</div>';
  }

  /* ---- <Fragment> ------------------------------------------------------- */

  /**
   * Fragment('<div class="card">…</div>') → revealed on the next click.
   * (Or simply add class="frag" to any element. One click reveals one fragment,
   * in the order they appear in the slide.)
   */
  function Fragment(html, className) {
    return '<div class="frag' + (className ? ' ' + className : '') + '">' + html + '</div>';
  }

  /* ---- team photos -------------------------------------------------------
     One line per member; used by the team slides (9, 21 and the Q&A circle).
     Put a square picture in public/assets/ and write its path here.
     Leave it as '' to show the member's initials instead. */
  var photos = {
    alaa:   'assets/alaa.jpg',
    esraa:  '',
    madiha: 'assets/madiha.jpg',
    shaza:  'assets/shaza.png',
    toqa:   'assets/toqa.jpg'
  };

  /* ---- behaviours that need JavaScript ---------------------------------- */

  var reducedMotion = global.matchMedia
    ? global.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  /**
   * Run the count-up on every [data-count] element inside `root`.
   *   data-count-delay="400"   wait this many ms before starting   (default 0)
   *   data-count-dur="850"     how long the count takes, in ms     (default 1400)
   *   data-count-quiet         skip the small "landing" pop at the end
   */
  function runCountUps(root) {
    var nodes = root.querySelectorAll('[data-count]');
    Array.prototype.forEach.call(nodes, function (el) {
      var finalText = el.textContent;
      var m = /^(\D*)(\d+)(\D*)$/.exec(finalText);
      if (!m) return;
      var prefix = m[1], target = parseInt(m[2], 10), suffix = m[3];
      if (reducedMotion.matches || target === 0) return;

      var delay = parseFloat(el.getAttribute('data-count-delay')) || 0;
      var duration = parseFloat(el.getAttribute('data-count-dur')) || 1400;
      var quiet = el.hasAttribute('data-count-quiet');
      var startTime = null;
      var shown = -1;

      el.textContent = prefix + '0' + suffix;

      function land() {
        el.textContent = finalText;              // always end exactly on the real text
        if (quiet || !el.animate) return;
        // a tiny "landed" pop, growing away from the side the number is anchored to
        var align = global.getComputedStyle(el).textAlign;
        el.style.transformOrigin = (align === 'right' || align === 'end' ? 'right' : 'left') + ' center';
        el.animate(
          [{ transform: 'scale(1)' }, { transform: 'scale(1.06)', offset: 0.4 }, { transform: 'scale(1)' }],
          { duration: 380, easing: 'ease-out' }
        );
      }

      function frame(now) {
        if (!el.isConnected) return;             // slide was left
        if (startTime === null) startTime = now + delay;
        var p = (now - startTime) / duration;
        if (p >= 1) { land(); return; }
        if (p > 0) {
          var eased = 1 - Math.pow(1 - p, 3);    // ease-out
          var value = Math.round(target * eased);
          if (value !== shown) {
            shown = value;
            el.textContent = prefix + value + suffix;
          }
        }
        global.requestAnimationFrame(frame);
      }
      global.requestAnimationFrame(frame);
    });
  }

  /* ---- optional files (demo video) + image warm-up ------------------------ */

  var probes = {};

  /** Resolves true if the image exists (checked once, then remembered). */
  function hasImage(src) {
    if (!probes[src]) {
      probes[src] = new Promise(function (resolve) {
        var img = new Image();
        img.onload = function () { resolve(img.naturalWidth > 0); };
        img.onerror = function () { resolve(false); };
        img.src = src;
      });
    }
    return probes[src];
  }

  /** Resolves { width, height, duration } if the video exists and can be played, otherwise false. */
  function hasVideo(src) {
    if (!probes[src]) {
      probes[src] = new Promise(function (resolve) {
        var v = document.createElement('video');
        var done = function (ok) {
          v.onloadedmetadata = v.onerror = null;
          v.removeAttribute('src');
          try { v.load(); } catch (e) { /* ignore */ }
          resolve(ok);
        };
        v.preload = 'metadata';
        v.muted = true;
        v.onloadedmetadata = function () {
          done({ width: v.videoWidth, height: v.videoHeight, duration: v.duration });
        };
        v.onerror = function () { done(false); };
        v.src = src;
        global.setTimeout(function () { done(false); }, 15000);
      });
    }
    return probes[src];
  }

  /* ---- media kept in memory -----------------------------------------------
     Right after the first slide appears, every picture and the demo video are
     downloaded once and kept in memory. From then on no slide needs the network
     for them, so a weak or lost connection cannot stall the presentation.
     (Opened straight from disk there is nothing to download, so this is skipped.) */

  var blobUrls = {};                 // 'assets/demo.mp4' -> 'blob:…' once it is in memory
  var mediaDone;
  var mediaReady = new Promise(function (resolve) { mediaDone = resolve; });
  var mediaStarted = false;

  /** The in-memory copy of a file if it has been downloaded, otherwise its normal path. */
  function asset(path) {
    return blobUrls[path] || path;
  }

  function fetchAsBlob(path, onBytes) {
    return global.fetch(path).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var total = parseInt(res.headers.get('Content-Length'), 10) || 0;
      var type = res.headers.get('Content-Type') || '';
      if (!res.body || !res.body.getReader) {
        return res.blob().then(function (blob) { onBytes(blob.size, blob.size); return blob; });
      }
      var reader = res.body.getReader();
      var chunks = [];
      var received = 0;
      function pump() {
        return reader.read().then(function (step) {
          if (step.done) { onBytes(received, received); return new Blob(chunks, { type: type }); }
          chunks.push(step.value);
          received += step.value.length;
          onBytes(received, total);
          return pump();
        });
      }
      return pump();
    });
  }

  /**
   * Download every file in `paths` into memory. `onProgress(fraction)` is called with 0…1.
   * Resolves { loaded, total, skipped } — it never rejects; a file that fails is simply
   * served from the network as before.
   */
  function preloadMedia(paths, onProgress) {
    if (mediaStarted) return mediaReady;
    mediaStarted = true;

    var canDo = global.fetch && global.URL && global.URL.createObjectURL && global.Blob &&
      global.location.protocol !== 'file:';
    if (!canDo || !paths.length) {
      mediaDone({ loaded: 0, total: paths.length, skipped: true });
      return mediaReady;
    }

    var received = {}, sizes = {}, finished = 0;
    function report() {
      if (!onProgress) return;
      var got = 0, all = 0;
      paths.forEach(function (p) { got += received[p] || 0; all += sizes[p] || 0; });
      // until every file has announced its size, count finished files as well
      var byBytes = all ? got / all : 0;
      var byFiles = finished / paths.length;
      onProgress(Math.max(0, Math.min(1, Math.min(byBytes, byFiles + (1 / paths.length)))));
    }

    Promise.all(paths.map(function (p) {
      return fetchAsBlob(p, function (got, total) {
        received[p] = got;
        sizes[p] = Math.max(total || 0, got);
        report();
      }).then(function (blob) {
        blobUrls[p] = global.URL.createObjectURL(blob);
        finished += 1;
        report();
        return true;
      }).catch(function () {
        finished += 1;
        report();
        return false;
      });
    })).then(function (results) {
      mediaDone({ loaded: results.filter(Boolean).length, total: paths.length, skipped: false });
    });

    return mediaReady;
  }

  /* ---- public API ------------------------------------------------------- */

  global.HMS = {
    slides: slides,
    Slide: Slide,
    Glow: Glow,
    CountUp: CountUp,
    Handwrite: Handwrite,
    PenPath: PenPath,
    GrowBar: GrowBar,
    BarChart: BarChart,
    PillBar: PillBar,
    KpiRow: KpiRow,
    StepCards: StepCards,
    WalkCards: WalkCards,
    Fragment: Fragment,
    photos: photos,
    esc: esc,
    pad2: pad2,
    runCountUps: runCountUps,
    hasImage: hasImage,
    hasVideo: hasVideo,
    asset: asset,
    preloadMedia: preloadMedia,
    mediaReady: mediaReady,
    reducedMotion: reducedMotion
  };
})(window);
