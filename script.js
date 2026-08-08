/**
 * script.js — Priyanshu Raj Portfolio
 * Responsibilities:
 *  1. Theme toggle (dark / light) — persisted in localStorage
 *  2. Typing animation (Fira Code hero title)
 *  3. Sticky navbar + active link tracker (IntersectionObserver)
 *  4. Hamburger menu toggle
 *  5. Smooth scroll for all anchor links
 *  6. Scroll-reveal animations (IntersectionObserver)
 *  7. Animated progress bars (IntersectionObserver)
 *  8. Contact form submit / reset
 *  9. Footer year
 */

/* ─────────────────────────────────────────────────────────────
   1. THEME TOGGLE
───────────────────────────────────────────────────────────── */
(function initTheme() {
  const html       = document.documentElement;
  const btn        = document.getElementById('themeToggle');
  const icon       = document.getElementById('themeIcon');
  const STORAGE_KEY = 'pr-portfolio-theme';

  // Load saved preference
  const saved = localStorage.getItem(STORAGE_KEY) || 'dark';
  applyTheme(saved);

  btn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch (_) {}
  });

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
})();


/* ─────────────────────────────────────────────────────────────
   2. TYPING ANIMATION
───────────────────────────────────────────────────────────── */
(function initTyping() {
  const TITLES = [
    'AI-Augmented Frontend Developer',
    'React Developer',
    'Tailwind CSS Builder',
    'UI/UX Implementer',
    'Component Architect',
  ];

  const el     = document.getElementById('typedText');
  const cursor = document.getElementById('cursor');
  if (!el) return;

  let titleIdx   = 0;
  let charIdx    = 0;
  let isDeleting = false;
  let timer      = null;

  const SPEED_TYPE   = 90;
  const SPEED_DELETE = 50;
  const PAUSE_END    = 1800;
  const PAUSE_START  = 300;

  function tick() {
    const current = TITLES[titleIdx];

    if (!isDeleting) {
      charIdx++;
      el.textContent = current.slice(0, charIdx);

      if (charIdx === current.length) {
        // Full word — pause then start deleting
        clearTimeout(timer);
        timer = setTimeout(() => { isDeleting = true; tick(); }, PAUSE_END);
        return;
      }
    } else {
      charIdx--;
      el.textContent = current.slice(0, charIdx);

      if (charIdx === 0) {
        // Word deleted — move to next
        isDeleting = false;
        titleIdx   = (titleIdx + 1) % TITLES.length;
        clearTimeout(timer);
        timer = setTimeout(tick, PAUSE_START);
        return;
      }
    }

    timer = setTimeout(tick, isDeleting ? SPEED_DELETE : SPEED_TYPE);
  }

  // Start after short delay so page loads first
  setTimeout(tick, 600);
})();


/* ─────────────────────────────────────────────────────────────
   3. NAVBAR — active section tracking
───────────────────────────────────────────────────────────── */
(function initNavActiveTracker() {
  const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'contact'];
  const links       = document.querySelectorAll('.navbar__links a[data-section]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  SECTION_IDS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
})();


/* ─────────────────────────────────────────────────────────────
   4. HAMBURGER MENU
───────────────────────────────────────────────────────────── */
(function initHamburger() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });

  // Close on mobile link click
  menu.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.classList.remove('open');
    });
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      btn.classList.remove('open');
    }
  });
})();


/* ─────────────────────────────────────────────────────────────
   5. SMOOTH SCROLL — all anchor links
───────────────────────────────────────────────────────────── */
(function initSmoothScroll() {
  const NAVBAR_HEIGHT = 66;

  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;

    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.pageYOffset - NAVBAR_HEIGHT;
    window.scrollTo({ top, behavior: 'smooth' });
  });
})();


/* ─────────────────────────────────────────────────────────────
   6. SCROLL-REVEAL ANIMATIONS  (IntersectionObserver)
───────────────────────────────────────────────────────────── */
(function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  // Observe all .reveal elements
  function observeAll() {
    document.querySelectorAll('.reveal').forEach((el) => {
      if (!el.classList.contains('visible')) {
        observer.observe(el);
      }
    });
  }

  // Run once DOM ready, then re-run after a tick (catches late-rendered content)
  observeAll();
  setTimeout(observeAll, 100);
})();


/* ─────────────────────────────────────────────────────────────
   7. ANIMATED PROGRESS BARS  (IntersectionObserver)
───────────────────────────────────────────────────────────── */
(function initProgressBars() {
  const bars = document.querySelectorAll('.skill-item');
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const item    = entry.target;
          const pct     = parseInt(item.dataset.pct, 10) || 0;
          const barEl   = item.querySelector('.progress-bar');
          if (barEl) {
            // Small delay so CSS transition fires after paint
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                barEl.style.width = pct + '%';
              });
            });
          }
          observer.unobserve(item);
        }
      });
    },
    { threshold: 0.25 }
  );

  bars.forEach((bar) => observer.observe(bar));
})();


/* ─────────────────────────────────────────────────────────────
   8. CONTACT FORM  (FormSubmit → thakur2924@gmail.com)
───────────────────────────────────────────────────────────── */
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const reset   = document.getElementById('resetForm');
  const errorEl = document.getElementById('formError');

  if (!form || !success) return;

  const submitForm = window.submitContactForm;
  if (!submitForm) {
    console.error('contact-config.js must be loaded before script.js');
    return;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = form.querySelector('[name="name"]');
    const email   = form.querySelector('[name="email"]');
    const subject = form.querySelector('[name="subject"]');
    const message = form.querySelector('[name="message"]');
    const honeypot = form.querySelector('[name="_honey"]');

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      highlightEmpty([name, email, message]);
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = '⏳ Sending…';
    btn.disabled    = true;
    if (errorEl) {
      errorEl.hidden = true;
      errorEl.textContent = '';
    }

    try {
      await submitForm({
        name: name.value,
        email: email.value,
        subject: subject ? subject.value : '',
        message: message.value,
        honeypot: honeypot ? honeypot.value : '',
      });

      form.hidden    = true;
      success.hidden = false;
    } catch (err) {
      if (errorEl) {
        errorEl.textContent = err.message || 'Could not send message. Please email thakur2924@gmail.com directly.';
        errorEl.hidden = false;
      }
      btn.textContent = '📨 Send Message';
      btn.disabled    = false;
    }
  });

  if (reset) {
    reset.addEventListener('click', () => {
      form.reset();
      form.hidden    = false;
      success.hidden = true;
      if (errorEl) {
        errorEl.hidden = true;
        errorEl.textContent = '';
      }
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = '📨 Send Message';
      btn.disabled    = false;
    });
  }

  function highlightEmpty(fields) {
    fields.forEach((f) => {
      if (!f.value.trim()) {
        f.style.borderColor = '#f87171';
        f.addEventListener('input', () => { f.style.borderColor = ''; }, { once: true });
      }
    });
  }
})();


/* ─────────────────────────────────────────────────────────────
   9. FOOTER YEAR                             
───────────────────────────────────────────────────────────── */
(function setFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
})();
