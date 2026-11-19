/* =====================================================================
   Raditya Naufal Pratama: portfolio behaviour
   Content lives in index.html; this file only adds interaction.
   ===================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  /* ---------- Theme toggle (remembers choice) ---------- */
  var themeBtn = document.querySelector('.theme-toggle');
  var metaThemes = document.querySelectorAll('meta[name="theme-color"]');

  function currentTheme() {
    var set = root.getAttribute('data-theme');
    if (set === 'light' || set === 'dark') return set;
    return darkQuery.matches ? 'dark' : 'light';
  }
  function syncThemeUI() {
    var t = currentTheme();
    if (themeBtn) themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    var color = t === 'dark' ? '#0B1220' : '#F6F7F9';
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

  /* ---------- Mobile menu ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var navList = document.getElementById('nav-list');

  function setMenu(open) {
    if (!navToggle || !navList) return;
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navList.setAttribute('data-open', String(open));
  }
  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    navList.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        navToggle.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (navToggle.getAttribute('aria-expanded') === 'true' && !e.target.closest('.site-nav')) setMenu(false);
    });
  }

  /* ---------- Active section in nav ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a'));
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

  /* ---------- Card filters ---------- */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card-grid .card'));
  var status = document.getElementById('filter-status');
  var labels = { all: 'items', experience: 'experience roles', project: 'projects' };

  // Keep the counts honest if cards are added or removed
  var counts = { all: cards.length, experience: 0, project: 0 };
  cards.forEach(function (c) { var t = c.getAttribute('data-type'); if (counts[t] !== undefined) counts[t]++; });
  Object.keys(counts).forEach(function (k) {
    var el = document.querySelector('[data-count="' + k + '"]');
    if (el) el.textContent = counts[k];
  });

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      var shown = 0;
      cards.forEach(function (card) {
        var match = f === 'all' || card.getAttribute('data-type') === f;
        card.hidden = !match;
        if (match) { shown++; card.classList.add('is-visible'); }
      });
      if (status) status.textContent = 'Showing ' + shown + ' ' + labels[f] + '.';
    });
  });

  /* ---------- Copy email ---------- */
  var copyBtn = document.querySelector('.copy-btn');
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
    var label = copyBtn.querySelector('.copy-text');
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

  /* ---------- Reveal on scroll ---------- */
  if (!reduceMotion.matches && 'IntersectionObserver' in window) {
    root.classList.add('motion-ok');
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    document.querySelectorAll('.reveal').forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Impact strip: focusable only when it scrolls (mobile) ---------- */
  var impact = document.querySelector('.impact');
  function syncImpactFocus() {
    if (!impact) return;
    if (impact.scrollWidth > impact.clientWidth + 1) impact.setAttribute('tabindex', '0');
    else impact.removeAttribute('tabindex');
  }
  syncImpactFocus();
  window.addEventListener('resize', syncImpactFocus);

  /* ---------- Footer year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
