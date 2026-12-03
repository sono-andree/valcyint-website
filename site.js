(() => {
  'use strict';

  document.querySelector('#year').textContent = String(new Date().getFullYear());

  const menuButton = document.querySelector('.menu-button');
  const menu = document.querySelector('#mainNav');

  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
  }

  menuButton.hidden = false;
  menuButton.addEventListener('click', (event) => {
    const open = menuButton.getAttribute('aria-expanded') === 'false';
    setMenu(open);
    if (open && event.detail === 0) menu.querySelector('a').focus();
  });
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(false);
      menuButton.focus();
    }
  });
  matchMedia('(min-width: 801px)').addEventListener('change', () => setMenu(false));

  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

    function activate(index, focus = false) {
      tabs.forEach((tab, position) => {
        const active = position === index;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        panels[position].hidden = !active;
      });
      if (focus) tabs[index].focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(index));
      tab.addEventListener('keydown', (event) => {
        let next;
        switch (event.key) {
          case 'ArrowRight':
          case 'ArrowDown':
            next = (index + 1) % tabs.length;
            break;
          case 'ArrowLeft':
          case 'ArrowUp':
            next = (index + tabs.length - 1) % tabs.length;
            break;
          case 'Home':
            next = 0;
            break;
          case 'End':
            next = tabs.length - 1;
            break;
          default:
            return;
        }
        event.preventDefault();
        activate(next, true);
      });
    });

    list.hidden = false;
  });

  const dialog = document.querySelector('#mapDialog');
  let activeImageLink;
  if (dialog && typeof dialog.showModal === 'function') {
    const dialogImage = dialog.querySelector('img');
    const caption = dialog.querySelector('figcaption');

    document.querySelectorAll('[data-lightbox]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        activeImageLink = link;
        dialogImage.src = link.href;
        dialogImage.alt = link.querySelector('img').alt;
        caption.textContent = link.parentElement.querySelector('figcaption strong').textContent;
        dialog.showModal();
      });
    });

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => activeImageLink?.focus());
  }

  function downloadUrl(raw) {
    if (typeof raw !== 'string' || !raw.trim()) return null;
    try {
      const url = new URL(raw);
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
    } catch {
      return null;
    }
  }

  // STRYKE si installa tramite VALCY Launcher, non dallo ZIP diretto.
  const launcherUrl = downloadUrl(window.VALCY_CONFIG?.launcherDownloadUrl);
  document.querySelectorAll('[data-download="stryke"]').forEach((link) => {
    link.href = '#launcher';
    link.hidden = false;
  });
  const strykeStatus = document.querySelector('[data-download-status="stryke"]');
  if (strykeStatus) strykeStatus.hidden = true;

  document.querySelectorAll('[data-download="launcher"]').forEach((link) => {
    if (launcherUrl) {
      link.href = launcherUrl;
      link.hidden = false;
    }
  });
  const launcherStatus = document.querySelector('[data-download-status="launcher"]');
  if (launcherStatus) launcherStatus.hidden = Boolean(launcherUrl);
})();
