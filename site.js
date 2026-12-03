/* VALCY Interactive — site V3. No tracking, no runtime dependencies. */
(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const links = $('#primary-navigation');
  const menuButton = $('.menu-toggle');

  function closeMenu() {
    if (!links || !menuButton) return;
    links.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Apri il menu');
  }
  if (menuButton && links) {
    menuButton.addEventListener('click', () => {
      const open = !links.classList.contains('open');
      links.classList.toggle('open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    });
    links.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach((element) => observer.observe(element));
  } else {
    revealItems.forEach((element) => element.classList.add('visible'));
  }

  const scrollLine = $('.scroll-line');
  let scheduled = false;
  function paintProgress() {
    if (!scrollLine) return;
    const maximum = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maximum));
    scrollLine.style.width = (progress * 100).toFixed(2) + '%';
    scheduled = false;
  }
  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(paintProgress);
    }
  }, { passive: true });
  paintProgress();

  // Set a real HTTPS setup URL in config.js to activate the link.
  const downloadButton = $('#downloadLauncher');
  const downloadStatus = $('#downloadStatus');
  const value = window.VALCY_CONFIG && window.VALCY_CONFIG.launcherDownloadUrl;
  if (downloadButton && typeof value === 'string') {
    try {
      const url = new URL(value);
      if (url.protocol === 'https:') {
        downloadButton.setAttribute('href', url.toString());
        downloadButton.setAttribute('aria-disabled', 'false');
        downloadButton.removeAttribute('tabindex');
        downloadButton.classList.remove('is-disabled');
        if (downloadStatus) downloadStatus.textContent = 'DOWNLOAD WINDOWS DISPONIBILE';
      }
    } catch {
      // Ignore missing, incomplete or invalid URLs and keep the link disabled.
    }
  }
})();
