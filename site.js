/* VALCY Interactive V4 — original vanilla JS, no tracking. */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Responsive navigation.
  const menuButton = $('.menu-button');
  const menu = $('#mainNav');
  function closeMenu() {
    menu?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Apri il menu');
  }
  menuButton?.addEventListener('click', () => {
    const open = !menu?.classList.contains('open');
    menu?.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
  });
  menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  // Featured carousel. Pause while interacted with and on hidden browser tabs.
  const slides = $$('.feature-slide');
  const tabs = $$('.slide-tab');
  const count = $('#currentSlide');
  const previous = $('#prevSlide');
  const next = $('#nextSlide');
  const featured = $('.featured');
  const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIndex = 0;
  let intervalId = null;
  let paused = false;

  function setSlide(index) {
    if (!slides.length) return;
    activeIndex = ((index % slides.length) + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const current = i === activeIndex;
      slide.classList.toggle('is-active', current);
      slide.setAttribute('aria-hidden', String(!current));
      slide.querySelectorAll('a,button,input').forEach((element) => {
        if (current) element.removeAttribute('tabindex');
        else element.setAttribute('tabindex', '-1');
      });
    });
    tabs.forEach((tab, i) => {
      const current = i === activeIndex;
      tab.classList.toggle('is-current', current);
      tab.setAttribute('aria-pressed', String(current));
      // Re-trigger progress line after manual navigation.
      if (current) {
        const bar = tab.querySelector('.tab-progress');
        if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
      }
    });
    if (count) count.textContent = String(activeIndex + 1).padStart(2, '0');
  }
  function stopRotation() {
    if (intervalId !== null) clearInterval(intervalId);
    intervalId = null;
  }
  function startRotation() {
    stopRotation();
    if (prefersReducedMotion || paused || document.hidden || !slides.length) return;
    intervalId = window.setInterval(() => setSlide(activeIndex + 1), 9000);
  }
  function select(index) {
    setSlide(index);
    startRotation();
  }
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    select(Number(tab.dataset.targetSlide));
  }));
  previous?.addEventListener('click', () => select(activeIndex - 1));
  next?.addEventListener('click', () => select(activeIndex + 1));
  featured?.addEventListener('mouseenter', () => { paused = true; stopRotation(); });
  featured?.addEventListener('mouseleave', () => { paused = false; startRotation(); });
  featured?.addEventListener('focusin', () => { paused = true; stopRotation(); });
  featured?.addEventListener('focusout', (event) => {
    if (!featured.contains(event.relatedTarget)) { paused = false; startRotation(); }
  });
  document.addEventListener('visibilitychange', startRotation);
  setSlide(0);
  startRotation();

  // Top reading progress, passive and throttled.
  const progressBar = $('.scroll-fill');
  let scheduled = false;
  function paintProgress() {
    if (!progressBar) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progressBar.style.width = (100 * Math.max(0, Math.min(1, window.scrollY / max))).toFixed(2) + '%';
    scheduled = false;
  }
  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(paintProgress);
    }
  }, { passive: true });
  paintProgress();

  // Do not display a working download until an actual HTTPS installer URL is configured.
  const downloadButton = $('#downloadLauncher');
  const downloadStatus = $('#downloadStatus');
  const rawUrl = window.VALCY_CONFIG?.launcherDownloadUrl;
  if (downloadButton && typeof rawUrl === 'string' && rawUrl.trim()) {
    try {
      const url = new URL(rawUrl);
      if (url.protocol === 'https:') {
        downloadButton.href = url.toString();
        downloadButton.classList.remove('is-disabled');
        downloadButton.setAttribute('aria-disabled', 'false');
        downloadButton.removeAttribute('tabindex');
        if (downloadStatus) downloadStatus.textContent = 'DISPONIBILE PER WINDOWS';
      }
    } catch { /* Leave unavailable on bad URL. */ }
  }
})();
