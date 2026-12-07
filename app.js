(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Current year and reading progress.
  const year = $('#yearNow');
  if (year) year.textContent = new Date().getFullYear();
  const progress = $('#readingProgress');
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Reveal sections gently as they enter the viewport.
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-visible'));

  // Mobile navigation.
  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    $$('a', mainNav).forEach(link => link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // Searchable quick navigation (Ctrl/Cmd + K).
  const overlay = $('#commandOverlay');
  const openButton = $('#openCommand');
  const closeButton = $('#closeCommand');
  const search = $('#commandSearch');
  const options = $('#commandOptions');
  const openPalette = () => {
    if (!overlay) return;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    if (search) { search.value = ''; filterOptions(''); search.focus(); }
  };
  const closePalette = () => {
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    if (openButton) openButton.focus();
  };
  const filterOptions = query => {
    if (!options) return;
    const q = query.trim().toLowerCase();
    $$('button[data-target]', options).forEach(button => {
      button.hidden = !button.textContent.toLowerCase().includes(q);
    });
  };
  if (openButton) openButton.addEventListener('click', openPalette);
  if (closeButton) closeButton.addEventListener('click', closePalette);
  if (search) search.addEventListener('input', () => filterOptions(search.value));
  if (options) options.addEventListener('click', event => {
    const button = event.target.closest('button[data-target]');
    if (!button) return;
    const target = $(button.dataset.target);
    closePalette();
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  if (overlay) overlay.addEventListener('click', event => { if (event.target === overlay) closePalette(); });
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault(); openPalette();
    }
    if (event.key === 'Escape' && overlay?.classList.contains('open')) closePalette();
  });
})();
