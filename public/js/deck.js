/* ==========================================================================
   HMS deck — ENGINE
   Shows one slide at a time on a fixed 1920×1080 stage and handles all input.

   Next:  click / tap anywhere · → · ↓ · Space · Enter · PageDown · swipe left
   Back:  the ‹ button · ← · ↑ · Backspace · PageUp · swipe right
   Also:  F fullscreen · Home / End first / last slide

   A "step" reveals the next click-to-reveal fragment on the slide; when none
   are left it moves to the next slide. Every time a slide is entered it is
   rebuilt from scratch, so all of its entrance animations replay.
   ========================================================================== */
(function (global) {
  'use strict';

  var HMS = global.HMS;
  var doc = global.document;

  var STAGE_W = 1920;
  var STAGE_H = 1080;
  var FADE_MS = 400;            // slide cross-fade (keep in sync with .slide.enter in motion.css)
  var IDLE_MS = 2600;           // controls + cursor hide after this long without mouse movement
  var FOOTER_TEXT = 'DEPI / GIZ5 / SWD6 · TEAM (A)';

  var slides = HMS.slides;
  var total = slides.length;

  var viewport = doc.getElementById('viewport');
  var stage = doc.getElementById('stage');
  var ui = doc.getElementById('ui');
  var progress = doc.getElementById('progress');
  var counter = doc.getElementById('counter');
  var hint = doc.getElementById('hint');
  var btnPrev = doc.getElementById('btn-prev');
  var btnNext = doc.getElementById('btn-next');
  var btnFull = doc.getElementById('btn-full');

  var index = -1;               // current slide (0-based)
  var step = 0;                 // how many fragments are revealed on it
  var current = null;           // current slide element
  var frags = [];               // its fragments, in reveal order

  /* ---- building a slide -------------------------------------------------- */

  function part(def, key, n) {
    var value = def[key];
    if (typeof value === 'function') value = value(n, total);
    return value || '';
  }

  function render(i) {
    var def = slides[i];
    var el = doc.createElement('section');
    el.className = 'slide' + (def.bg === 'deep' ? ' deep' : '') + (def.className ? ' ' + def.className : '');
    el.setAttribute('aria-roledescription', 'slide');
    el.setAttribute('aria-label', 'Slide ' + (i + 1) + ' of ' + total + (def.title ? ': ' + def.title : ''));

    // foreground = content + free-positioned items + footer; the glows stay behind it
    var fg = '<div class="body' + (def.pad === 'cover' ? ' cover' : '') + '">' + part(def, 'body', i + 1) + '</div>';
    fg += part(def, 'overlay', i + 1);
    if (def.footer !== false) {
      fg += '<div class="slide-footer"><span>' + HMS.esc(FOOTER_TEXT) + '</span><span>' + HMS.pad2(i + 1) + '</span></div>';
    }
    // pictures that are already in memory are used from there (no network needed)
    fg = fg.replace(/(src=")(assets\/[^"]+)(")/g, function (match, open, path, close) {
      return open + HMS.asset(path) + close;
    });
    el.innerHTML = (def.glow || []).join('') + '<div class="slide-fg">' + fg + '</div>';
    return el;
  }

  /* ---- navigation -------------------------------------------------------- */

  function go(target, startStep) {
    var i = Math.max(0, Math.min(total - 1, target));
    var reduced = HMS.reducedMotion.matches;
    var previous = current;
    var direction = previous ? (i > index ? 1 : (i < index ? -1 : 0)) : 0;   // 1 forward · -1 back
    var el;

    try {
      el = render(i);
    } catch (err) {
      if (global.console) global.console.error('Slide ' + (i + 1) + ' failed to render:', err);
      return;
    }

    if (!reduced) {
      el.classList.add('enter');
      if (direction > 0) el.classList.add('from-right');
      if (direction < 0) el.classList.add('from-left');
    }
    stage.appendChild(el);                 // later in the DOM = painted on top

    index = i;
    current = el;
    frags = Array.prototype.slice.call(el.querySelectorAll('.frag'));
    step = 0;
    if (startStep) {
      step = Math.min(frags.length, startStep);
      for (var k = 0; k < step; k++) frags[k].classList.add('on');
    }

    HMS.runCountUps(el);
    if (typeof slides[i].onEnter === 'function') {
      try { slides[i].onEnter(el); } catch (err) { if (global.console) global.console.error(err); }
    }

    if (previous) {
      // The old slide stays underneath until the new one has fully faded in.
      Array.prototype.forEach.call(previous.querySelectorAll('video, audio'), function (m) {
        try { m.pause(); } catch (e) { /* ignore */ }
      });
      previous.setAttribute('aria-hidden', 'true');
      previous.style.pointerEvents = 'none';
      previous.classList.remove('from-right', 'from-left');
      if (!reduced && direction) previous.classList.add(direction > 0 ? 'to-left' : 'to-right');
      global.setTimeout(function () {
        if (previous.parentNode) previous.parentNode.removeChild(previous);
      }, reduced ? 0 : FADE_MS + 80);
    }

    update();
  }

  function next() {
    if (step < frags.length) {
      frags[step].classList.add('on');
      step += 1;
      update();
    } else if (index < total - 1) {
      go(index + 1);
    }
    hideHint();
  }

  function prev() {
    if (step > 0) {
      step -= 1;
      frags[step].classList.remove('on');
      update();
    } else if (index > 0) {
      go(index - 1);
    }
    hideHint();
  }

  /* ---- chrome: counter, progress, URL ------------------------------------ */

  function update() {
    counter.innerHTML = '<b>' + HMS.pad2(index + 1) + '</b> / ' + HMS.pad2(total);
    progress.style.setProperty('--p', ((index + 1) / total).toFixed(4));
    btnPrev.disabled = index === 0 && step === 0;
    btnNext.disabled = index === total - 1 && step >= frags.length;

    var hash = '#/' + (index + 1);
    if (global.location.hash !== hash) {
      try { global.history.replaceState(null, '', hash); } catch (e) { global.location.hash = hash; }
    }
  }

  /** "#/5" → { slide: 4, step: 0 }   ("#/14/2" also pre-reveals 2 fragments) */
  function readHash() {
    var m = /^#\/?(\d+)(?:\/(\d+))?/.exec(global.location.hash || '');
    if (!m) return { slide: 0, step: 0 };
    return { slide: parseInt(m[1], 10) - 1, step: m[2] ? parseInt(m[2], 10) : 0 };
  }

  /* ---- fit the stage to the window (letterboxed, centred) ---------------- */

  function fit() {
    var w = viewport.clientWidth;
    var h = viewport.clientHeight;
    if (!w || !h) return;
    var s = Math.min(w / STAGE_W, h / STAGE_H);
    var x = Math.round((w - STAGE_W * s) / 2);
    var y = Math.round((h - STAGE_H * s) / 2);
    stage.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')';
  }

  /* ---- fullscreen -------------------------------------------------------- */

  function fullscreenElement() {
    return doc.fullscreenElement || doc.webkitFullscreenElement || null;
  }

  function toggleFullscreen() {
    var root = doc.documentElement;
    if (fullscreenElement()) {
      var exit = doc.exitFullscreen || doc.webkitExitFullscreen;
      if (exit) exit.call(doc);
    } else {
      var request = root.requestFullscreen || root.webkitRequestFullscreen;
      if (request) {
        var result = request.call(root);
        if (result && result.catch) result.catch(function () { /* not allowed — ignore */ });
      }
    }
  }

  /* ---- hint + auto-hiding controls --------------------------------------- */

  var hintTimer = 0;

  function showHint() {
    hint.classList.add('show');
    hintTimer = global.setTimeout(hideHint, 7000);
  }

  function hideHint() {
    global.clearTimeout(hintTimer);
    hint.classList.remove('show');
  }

  var idleTimer = 0;
  var lastWake = 0;

  function sleep() {
    if (loadingMedia || ui.matches(':hover') || ui.contains(doc.activeElement)) {
      idleTimer = global.setTimeout(sleep, IDLE_MS);
      return;
    }
    ui.classList.add('idle');
    viewport.classList.add('idle');
  }

  function wake() {
    var now = Date.now();
    if (now - lastWake < 150) return;
    lastWake = now;
    ui.classList.remove('idle');
    viewport.classList.remove('idle');
    global.clearTimeout(idleTimer);
    idleTimer = global.setTimeout(sleep, IDLE_MS);
  }

  /* ---- input ------------------------------------------------------------- */

  var swallowClickUntil = 0;

  function onClick(e) {
    if (e.defaultPrevented || e.button !== 0) return;
    if (Date.now() < swallowClickUntil) return;
    // Links, the demo video and anything marked data-no-nav keep their own click.
    if (e.target.closest && e.target.closest('a, button, video, audio, input, select, textarea, [data-no-nav]')) return;
    next();
  }

  var lastRepeat = 0;

  function onKey(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    var tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;

    // Holding a key down should flip through slides at a sane speed.
    if (e.repeat) {
      var now = Date.now();
      if (now - lastRepeat < 140) { e.preventDefault(); return; }
      lastRepeat = now;
    }

    var onControl = tag === 'BUTTON' || tag === 'A' || tag === 'VIDEO';

    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
      case 'PageDown':
        e.preventDefault(); next(); break;
      case ' ':
      case 'Spacebar':
      case 'Enter':
        if (onControl) return;            // let the focused button / link / video handle it
        e.preventDefault();
        if (e.shiftKey) prev(); else next();
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
      case 'PageUp':
      case 'Backspace':
        e.preventDefault(); prev(); break;
      case 'Home':
        e.preventDefault(); if (index !== 0) go(0); break;
      case 'End':
        e.preventDefault(); if (index !== total - 1) go(total - 1); break;
      case 'f':
      case 'F':
        e.preventDefault(); toggleFullscreen(); break;
      default:
        break;
    }
  }

  var touch = null;

  function onTouchStart(e) {
    touch = e.touches.length === 1
      ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
      : null;
  }

  function onTouchEnd(e) {
    if (!touch || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - touch.x;
    var dy = e.changedTouches[0].clientY - touch.y;
    touch = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      swallowClickUntil = Date.now() + 450;      // a swipe is not also a tap
      if (dx < 0) next(); else prev();
    }
  }

  function bindButton(button, action) {
    button.addEventListener('click', function (e) {
      e.stopPropagation();
      action();
      button.blur();               // so Space / Enter go back to meaning "next"
      wake();
    });
  }

  /* ---- start ------------------------------------------------------------- */

  function preload() {
    var jobs = [];
    var noop = function () {};

    if (doc.fonts && doc.fonts.load) {
      [
        '400 24px Poppins', '600 24px Poppins', '700 24px Poppins',
        '400 24px Inter', '600 24px Inter', '700 24px Inter',
        '700 24px Caveat'
      ].forEach(function (font) {
        jobs.push(doc.fonts.load(font).catch(noop));
      });
    }

    var timeout = new Promise(function (resolve) { global.setTimeout(resolve, 3000); });
    return Promise.race([Promise.all(jobs), timeout]);
  }

  /** Fetch the pictures in the background so no slide waits for one later. */
  var loadingMedia = false;

  /** Every file under assets/ that any slide uses (found in the slides themselves). */
  function mediaList() {
    var found = {};
    slides.forEach(function (def, i) {
      var html = part(def, 'body', i + 1) + part(def, 'overlay', i + 1);
      (html.match(/assets\/[A-Za-z0-9._-]+/g) || []).forEach(function (p) { found[p] = true; });
      (def.assets || []).forEach(function (p) { found[p] = true; });
    });
    return Object.keys(found);
  }

  /**
   * Download all pictures and the video in the background and keep them in memory,
   * so a presenter on a weak connection never waits on a slide. The little status
   * in the controls shows the progress, then "All loaded".
   */
  function loadMedia() {
    var status = doc.getElementById('ui-load');
    HMS.hasVideo('assets/demo.mp4');                 // learn the video's shape early
    if (global.location.protocol === 'file:') { HMS.preloadMedia([], null); return; }

    loadingMedia = true;
    status.hidden = false;
    status.textContent = 'Loading 0%';
    wake();

    HMS.preloadMedia(mediaList(), function (fraction) {
      status.textContent = 'Loading ' + Math.round(fraction * 100) + '%';
    }).then(function (result) {
      loadingMedia = false;
      if (result.skipped || result.loaded < result.total) { status.hidden = true; return; }
      status.textContent = '\u2713 All loaded';
      status.classList.add('done');
      lastWake = 0; wake();
      global.setTimeout(function () { status.hidden = true; }, 6000);
    });
  }

  function start() {
    if (!total) {
      stage.classList.add('ready');
      stage.innerHTML = '<div class="deck-msg">No slides were loaded — check the &lt;script&gt; list in index.html.</div>';
      return;
    }

    fit();
    global.addEventListener('resize', fit);
    global.addEventListener('orientationchange', fit);
    if (global.ResizeObserver) new global.ResizeObserver(fit).observe(viewport);

    viewport.addEventListener('click', onClick);
    viewport.addEventListener('touchstart', onTouchStart, { passive: true });
    viewport.addEventListener('touchend', onTouchEnd, { passive: true });
    doc.addEventListener('keydown', onKey);

    bindButton(btnPrev, prev);
    bindButton(btnNext, next);
    bindButton(btnFull, toggleFullscreen);

    var onFullscreenChange = function () {
      btnFull.setAttribute('aria-pressed', fullscreenElement() ? 'true' : 'false');
      fit();
    };
    doc.addEventListener('fullscreenchange', onFullscreenChange);
    doc.addEventListener('webkitfullscreenchange', onFullscreenChange);

    doc.addEventListener('mousemove', wake, { passive: true });
    doc.addEventListener('mousedown', wake, { passive: true });
    doc.addEventListener('touchstart', wake, { passive: true });

    global.addEventListener('hashchange', function () {
      var want = readHash();
      var target = Math.max(0, Math.min(total - 1, want.slide));
      if (target !== index) go(target, want.step);
      else update();                       // put the canonical "#/n" back
    });

    var first = readHash();
    preload().then(function () {
      stage.classList.add('ready');
      go(first.slide, first.step);
      wake();
      if (first.slide === 0) showHint();
      loadMedia();
    });
  }

  HMS.deck = {
    next: next,
    prev: prev,
    go: function (n) { go(n - 1); },          // 1-based, like the URL
    get slide() { return index + 1; },
    get total() { return total; }
  };

  start();
})(window);
