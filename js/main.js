/* ==========================================================
   Bridgeway Support Services — site scripts
   1. Mobile navigation toggle
   2. Smooth scroll for in-page links
   3. Reveal-on-scroll animation
   4. Contact form validation
   5. Footer year
   ========================================================== */

// Note: the 'js' class on <html> is added by a one-line script in each
// page's <head>, so the reveal animation never flashes content.

/* ---------- 1. Mobile navigation toggle ---------- */
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

if (navToggle && nav) {
  const setOpen = (open) => {
    nav.classList.toggle('nav--open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navToggle.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  };

  navToggle.addEventListener('click', () => {
    setOpen(navToggle.getAttribute('aria-expanded') !== 'true');
  });

  // Escape closes the menu and returns focus to the button
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('nav--open')) {
      setOpen(false);
      navToggle.focus();
    }
  });
}

/* ---------- 2. Smooth scroll for in-page (#) links ---------- */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });

    // Move keyboard focus to the target too (important for the skip link)
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
});

/* ---------- 3. Reveal-on-scroll ---------- */
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // animate once only
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

/* ---------- 4. Contact form validation ---------- */
const form = document.querySelector('.js-contact-form');

if (form) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Returns an error message, or '' when the field is fine
  const validate = (field) => {
    const value = field.value.trim();
    if (field.required && !value) return 'This field is required.';
    if (field.type === 'email' && value && !emailPattern.test(value)) {
      return 'Please enter a valid email address, like name@example.com.';
    }
    return '';
  };

  const showError = (field, message) => {
    const errorEl = document.getElementById(`${field.id}-error`);
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (errorEl) errorEl.textContent = message;
  };

  const fields = form.querySelectorAll('.form__input');

  // Re-check a field when the user leaves it
  fields.forEach((field) => {
    field.addEventListener('blur', () => showError(field, validate(field)));
  });

  form.addEventListener('submit', (event) => {
    let firstInvalid = null;

    fields.forEach((field) => {
      const message = validate(field);
      showError(field, message);
      if (message && !firstInvalid) firstInvalid = field;
    });

    // Stop the submit and send the user to the first problem
    if (firstInvalid) {
      event.preventDefault();
      firstInvalid.focus();
    }
  });
}

/* ---------- 5. Footer year ---------- */
document.querySelectorAll('.js-year').forEach((el) => {
  el.textContent = new Date().getFullYear();
});
