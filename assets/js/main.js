/* =====================================================================
   Raditya Naufal Pratama: portfolio behaviour
   Content lives in index.html; this file only adds interaction.
   Every feature is optional: if this file fails, the page still reads
   and works (links open, sections are visible, details expand).
   ===================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  // Tell the <head> fail-safe that the script loaded (see index.html).
  window.__rnpReady = true;

  /* ---------- Theme toggle (remembers choice) ---------- */
  var themeBtn = $('.theme-toggle');
  var metaThemes = $$('meta[name="theme-color"]');

  function currentTheme() {
    var set = root.getAttribute('data-theme');
    if (set === 'light' || set === 'dark') return set;
    return darkQuery.matches ? 'dark' : 'light';
  }
  function syncThemeUI() {
    var t = currentTheme();
    if (themeBtn) themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    var color = t === 'dark' ? '#121617' : '#F4F1EA';
    metaThemes.forEach(function (m) { m.setAttribute('content', color); });
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('rnp-theme', next); } catch (e) {}
      syncThemeUI();
    });
  }
  if (darkQuery.addEventListener) darkQuery.addEventListener('change', syncThemeUI);
  syncThemeUI();

  /* ---------- Mobile menu (full-height sheet) ---------- */
  var navToggle = $('.nav-toggle');
  var navList = document.getElementById('nav-list');
  var navLabel = navToggle ? $('.nav-toggle-label', navToggle) : null;
  var inertTargets = [$('main'), $('.site-footer')].filter(Boolean);
  var desktopNav = window.matchMedia('(min-width: 1024px)');

  function setMenu(open, returnFocus) {
    if (!navToggle || !navList) return;
    navToggle.setAttribute('aria-expanded', String(open));
    if (navLabel) navLabel.textContent = open ? 'Close' : 'Menu';
    navList.setAttribute('data-open', String(open));
    root.classList.toggle('menu-open', open);
    inertTargets.forEach(function (el) { if (open) el.setAttribute('inert', ''); else el.removeAttribute('inert'); });
    if (open) {
      var first = $('a', navList);
      if (first) setTimeout(function () { first.focus(); }, 60);
    } else if (returnFocus) {
      navToggle.focus();
    }
  }
  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      setMenu(navToggle.getAttribute('aria-expanded') !== 'true', true);
    });
    navList.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false, false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') setMenu(false, true);
    });
    var onBreakpoint = function () { if (desktopNav.matches) setMenu(false, false); };
    if (desktopNav.addEventListener) desktopNav.addEventListener('change', onBreakpoint);
  }

  /* ---------- Header: solid after scrolling, hides on the way down ---------- */
  var header = $('.site-header');
  var lastY = window.scrollY;
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 8);
      var goingDown = y > lastY + 4;
      var goingUp = y < lastY - 4;
      if (root.classList.contains('menu-open') || y < 240 || goingUp) header.classList.remove('is-hidden');
      else if (goingDown) header.classList.add('is-hidden');
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  // Never keep the header hidden while something inside it has focus.
  if (header) header.addEventListener('focusin', function () { header.classList.remove('is-hidden'); });
  onScroll();

  /* ---------- Active section in nav ---------- */
  var navLinks = $$('.nav-list a');
  if ('IntersectionObserver' in window && navLinks.length) {
    var sections = navLinks
      .map(function (a) { return document.querySelector(a.getAttribute('href')); })
      .filter(Boolean);
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { navObserver.observe(s); });
  }

  /* ---------- Reveal on scroll (+ timeline nodes) ---------- */
  var revealTargets = $$('.reveal, .tl-item');
  if (root.classList.contains('motion-ok') && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Ledger figures count up once (the real number is in the HTML) ---------- */
  var counters = $$('[data-count-to]');
  function easeOutExpo(t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }
  function runCounter(el) {
    var to = parseFloat(el.getAttribute('data-count-to'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var final = el.getAttribute('data-final') || el.textContent;
    var start = null;
    var duration = 1400;
    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      el.textContent = (to * easeOutExpo(p)).toFixed(decimals);
      if (p < 1) window.requestAnimationFrame(frame);
      else el.textContent = final;
    }
    window.requestAnimationFrame(frame);
  }
  if (counters.length && root.classList.contains('motion-ok') && 'IntersectionObserver' in window) {
    counters.forEach(function (el) {
      // Screen readers get the final figure; the animated digits are decorative.
      var num = el.closest('.ledger-num');
      if (num && !num.querySelector('.sr-only')) {
        var sr = document.createElement('span');
        sr.className = 'sr-only';
        sr.textContent = num.textContent.replace(/\s+/g, '');
        Array.prototype.forEach.call(num.children, function (c) { c.setAttribute('aria-hidden', 'true'); });
        num.appendChild(sr);
      }
      el.setAttribute('data-final', el.textContent);
      el.textContent = (0).toFixed(parseInt(el.getAttribute('data-decimals') || '0', 10));
    });
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        $$('[data-count-to]', entry.target).forEach(runCounter);
        countObserver.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    $$('.ledger-item').forEach(function (li) { if ($('[data-count-to]', li)) countObserver.observe(li); });
  }

  /* ---------- Photo viewer ---------- */
  var viewer = document.getElementById('viewer');
  var links = $$('.gallery-link');
  if (viewer && typeof viewer.showModal === 'function' && links.length) {
    var vImg = $('.viewer-img', viewer);
    var vText = $('.viewer-text', viewer);
    var vCount = $('.viewer-count', viewer);
    var index = 0;
    var opener = null;

    var show = function (i, dir) {
      index = (i + links.length) % links.length;
      var a = links[index];
      var thumb = $('img', a);
      vImg.src = a.getAttribute('href');
      vImg.alt = thumb ? thumb.alt : '';
      vText.textContent = a.getAttribute('data-caption') || '';
      vCount.textContent = (index + 1) + ' / ' + links.length;
      if (dir) {
        vImg.style.setProperty('--dir', String(dir));
        vImg.classList.remove('is-swapping');
        void vImg.offsetWidth; // restart the animation
        vImg.classList.add('is-swapping');
      }
      // Warm the neighbours so arrowing feels instant.
      [index + 1, index - 1].forEach(function (n) {
        var l = links[(n + links.length) % links.length];
        var pre = new Image(); pre.src = l.getAttribute('href');
      });
    };
    var open = function (i) {
      opener = document.activeElement;
      show(i, 0);
      viewer.showModal();
      root.classList.add('viewer-open');
    };
    var close = function () { viewer.close(); };

    links.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // let "open in new tab" work
        e.preventDefault();
        open(i);
      });
    });
    $('.viewer-prev', viewer).addEventListener('click', function () { show(index - 1, -1); });
    $('.viewer-next', viewer).addEventListener('click', function () { show(index + 1, 1); });
    $('.viewer-close', viewer).addEventListener('click', close);
    viewer.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1, 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1, -1); }
    });
    // Click on the dark area (not the photo or a button) closes.
    viewer.addEventListener('click', function (e) {
      if (e.target === viewer || e.target.classList.contains('viewer-inner')) close();
    });
    viewer.addEventListener('close', function () {
      root.classList.remove('viewer-open');
      if (opener && opener.focus) opener.focus();
    });
    // Swipe on touch screens.
    var sx = null, sy = null;
    viewer.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') { sx = e.clientX; sy = e.clientY; } });
    viewer.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      sx = sy = null;
    });
  }

  /* ---------- Copy email ---------- */
  var copyBtn = $('.copy-btn');
  var copyStatus = document.getElementById('copy-status');
  var copyTimer;

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }
  function showCopied(ok) {
    var label = $('.copy-text', copyBtn);
    copyBtn.classList.toggle('is-copied', ok);
    label.textContent = ok ? 'Copied' : 'Press Ctrl+C';
    if (copyStatus) copyStatus.textContent = ok ? 'Email address copied to clipboard.' : 'Copy failed. Select the email address to copy it.';
    clearTimeout(copyTimer);
    copyTimer = setTimeout(function () {
      copyBtn.classList.remove('is-copied');
      label.textContent = 'Copy email';
    }, 2200);
  }
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = copyBtn.getAttribute('data-copy');
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { showCopied(true); }, function () { showCopied(fallbackCopy(text)); });
      } else {
        showCopied(fallbackCopy(text));
      }
    });
  }

  /* ---------- Footer year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
