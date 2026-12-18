(() => {
  'use strict';

  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const progress = document.getElementById('scrollProgress');
  const currentYear = document.getElementById('currentYear');
  const reportEmailLink = document.getElementById('reportEmailLink');
  const reportContext = document.getElementById('reportContext');
  const emailAddress = 'shubhangam_20231158@students.iisertirupati.ac.in';

  if (currentYear) currentYear.textContent = new Date().getFullYear();

  // Compact mobile navigation.
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');
      });
    });
    document.addEventListener('click', (event) => {
      if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');
      }
    });
  }

  // Scroll progress indicator.
  const updateProgress = () => {
    if (!progress) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const amount = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, amount))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  // Report requests lead to the contact section and prepare a project-specific email.
  document.querySelectorAll('[data-report-request]').forEach((link) => {
    link.addEventListener('click', () => {
      const project = link.getAttribute('data-report-request') || 'project report';
      const subject = `Request for project report — ${project}`;
      const body = `Hello Shubhangam,\n\nI am writing to request the project report for: ${project}.\n\nThank you.`;
      if (reportEmailLink) {
        reportEmailLink.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        reportEmailLink.setAttribute('aria-label', `Email Shubhangam to request the report for ${project}`);
      }
      if (reportContext) {
        reportContext.textContent = `You selected: “${project}”. At the email link below, you can send a request with this project title already included.`;
      }
    });
  });
})();
