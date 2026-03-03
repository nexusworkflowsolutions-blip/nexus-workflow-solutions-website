/* ============================================================
   Nexus Workflow Solutions — Main JS
   nexusworkflowsolutions.com
   ============================================================ */

'use strict';

/* ── Mobile nav toggle ── */
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ── Smooth-scroll offset for sticky nav ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const navH = document.querySelector('.nav-wrapper')?.offsetHeight ?? 68;
    const top  = target.getBoundingClientRect().top + window.scrollY - navH - 12;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── SVG gradient for ring chart ── */
(function injectRingGradient() {
  const svg = document.querySelector('.metric-ring svg');
  if (!svg) return;
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `
    <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%"   stop-color="#22D3EE"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient>`;
  svg.prepend(defs);
})();

/* ── Intersection Observer — animate ring when visible ── */
const ringProgress = document.querySelector('.ring-progress');
if (ringProgress) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        ringProgress.style.animation = 'none';
        void ringProgress.offsetWidth; // reflow
        ringProgress.style.animation = 'ringFill 1.4s ease-out both';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  observer.observe(ringProgress);
}

/* ── Contact form — client-side feedback ── */
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (form && formSuccess) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    // Basic validation
    const requiredFields = form.querySelectorAll('[required]');
    let valid = true;
    requiredFields.forEach(field => {
      field.style.borderColor = '';
      if (!field.value.trim()) {
        field.style.borderColor = '#EF4444';
        valid = false;
      }
    });
    if (!valid) return;

    // Email format check
    const emailField = form.querySelector('#email');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField && !emailRe.test(emailField.value.trim())) {
      emailField.style.borderColor = '#EF4444';
      emailField.focus();
      return;
    }

    // Simulate submission (replace with real endpoint / Netlify / Formspree)
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.hidden = true;
      formSuccess.hidden = false;
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 800);
  });

  // Clear error highlight on input
  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => { field.style.borderColor = ''; });
  });
}

/* ── Scroll-based nav shadow ── */
const navWrapper = document.querySelector('.nav-wrapper');
if (navWrapper) {
  window.addEventListener('scroll', () => {
    navWrapper.style.boxShadow = window.scrollY > 10
      ? '0 2px 16px rgba(15,23,42,.09)'
      : '';
  }, { passive: true });
}
