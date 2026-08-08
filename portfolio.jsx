/**
 * Portfolio.jsx
 * ─────────────────────────────────────────────────────────────
 * React entry-point that assembles the full Priyanshu Raj
 * portfolio from three separate source files:
 *
 *   index.html  →  HTML structure (loaded via dangerouslySetInnerHTML
 *                  or, more idiomatically, served as public/index.html)
 *   styles.css  →  All styling (imported below)
 *   script.js   →  All interactivity (imported below)
 *
 * ─────────────────────────────────────────────────────────────
 * FILE STRUCTURE (place these in your React project):
 *
 *   public/
 *     index.html          ← the HTML file (copy contents here)
 *   src/
 *     Portfolio.jsx       ← this file
 *     styles.css          ← the CSS file
 *     script.js           ← the JS file (called via useEffect)
 *
 * ─────────────────────────────────────────────────────────────
 * QUICK START:
 *   npx create-react-app priyanshu-portfolio
 *   cd priyanshu-portfolio
 *   # Copy index.html contents into public/index.html (replace existing)
 *   # Copy styles.css → src/styles.css
 *   # Copy script.js  → src/script.js  (exported as initAll)
 *   # Copy Portfolio.jsx → src/Portfolio.jsx
 *   # In src/App.js:
 *       import Portfolio from './Portfolio';
 *       export default function App() { return <Portfolio />; }
 *   npm start
 * ─────────────────────────────────────────────────────────────
 */

import React, { useEffect, useRef } from 'react';
import './styles.css';

const CONTACT_FORM_ENDPOINT = 'https://formsubmit.co/ajax/thakur2924@gmail.com';

async function submitContactForm({ name, email, subject, message, honeypot = '' }) {
  if (honeypot && honeypot.trim()) return { success: true };

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedSubject = subject.trim();
  const trimmedMessage = message.trim();

  const response = await fetch(CONTACT_FORM_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject || 'New portfolio message',
      message: trimmedMessage,
      _subject: trimmedSubject
        ? `Portfolio: ${trimmedSubject}`
        : `Portfolio message from ${trimmedName}`,
      _replyto: trimmedEmail,
      _template: 'table',
      _captcha: 'false',
    }),
  });

  let data = {};
  try {
    data = await response.json();
  } catch (_) {
    throw new Error('Unexpected response from mail service.');
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Failed to send message. Please try again.');
  }

  return data;
}

/* ─────────────────────────────────────────────────────────────
   CONSTANTS (kept here so JSX and vanilla JS share the same data)
───────────────────────────────────────────────────────────── */
const TYPING_TITLES = [
  'AI-Augmented Frontend Developer',
  'React Developer',
  'Tailwind CSS Builder',
  'UI/UX Implementer',
  'Component Architect',
];

const SKILLS = {
  'Frontend Development': [
    { name: 'HTML & CSS',               pct: 88 },
    { name: 'JavaScript (ES6+)',        pct: 85 },
    { name: 'React.js',                 pct: 80 },
    { name: 'Tailwind CSS',             pct: 78 },
  ],
  'Tools & Platforms': [
    { name: 'Git & GitHub',             pct: 85 },
    { name: 'Figma',                    pct: 72 },
    { name: 'Vercel & Netlify',         pct: 80 },
    { name: 'GitHub Pages',             pct: 75 },
  ],
  'Core Concepts & AI': [
    { name: 'React Hooks & State',      pct: 82 },
    { name: 'UI/UX Implementation',     pct: 78 },
    { name: 'Cross-Browser Compatibility', pct: 80 },
    { name: 'Python & AI Tools',        pct: 70 },
  ],
};

const PROJECTS = [
  {
    emoji: '✅',
    bg: 'linear-gradient(135deg,#0d1b3e,#1a3a6e)',
    title: 'Todo List Application',
    desc: 'A fully functional React task manager with controlled forms for adding, editing, and deleting tasks. Uses useState with a lazy initializer and useEffect to persist tasks in localStorage across sessions.',
    tags: ['React', 'JavaScript', 'localStorage', 'Hooks'],
    demo: 'https://todo-list-six-roan-90.vercel.app',
    github: 'https://github.com/Priyanshuthakur2929/todo-list',
  },
  {
    emoji: '📱',
    bg: 'linear-gradient(135deg,#1a0a2e,#3d1a6e)',
    title: 'Social Media Clone',
    desc: 'A frontend clone of a social platform\'s core UI, replicating feed layout and interactive elements with reusable, modular React components.',
    tags: ['React', 'CSS', 'Components', 'UI Clone'],
    demo: 'https://social-media-clone-kohl.vercel.app',
    github: 'https://github.com/Priyanshuthakur2929/social-media-clone',
  },
  {
    emoji: '🌐',
    bg: 'linear-gradient(135deg,#0a1a2e,#1a2a4e)',
    title: 'Personal Portfolio Website',
    desc: 'A responsive portfolio built with React and Tailwind CSS to showcase projects and skills. Leveraged AI-assisted development for rapid prototyping while implementing component structure and styling independently.',
    tags: ['React', 'Tailwind CSS', 'AI-Assisted', 'Responsive'],
    demo: 'https://my-portfolio-psi-flame-57.vercel.app',
    github: 'https://github.com/Priyanshuthakur2929/my_portfolio',
  },
  {
    emoji: '🧮',
    bg: 'linear-gradient(135deg,#0a1a0a,#1a3d1a)',
    title: 'Calculator Application',
    desc: 'A functional calculator handling core arithmetic operations and input validation using vanilla JavaScript, HTML, and CSS — deployed on Vercel for live public access.',
    tags: ['JavaScript', 'HTML', 'CSS', 'Vercel'],
    demo: 'https://calculator-version1-dun.vercel.app',
    github: 'https://github.com/Priyanshuthakur2929/Calculator-version1',
  },
];

const TIMELINE = [
  {
    icon: '💼',
    role: 'Web Development Intern',
    org: 'Cognify',
    date: 'Jan 2026 – Feb 2026',
    bullets: [
      'Built and styled responsive UI components using <strong>React</strong> and <strong>Tailwind CSS</strong> following established design guidelines.',
      'Debugged front-end issues to improve cross-browser consistency and user experience.',
      'Used Git and GitHub for version control within a collaborative team workflow, including branching and pull requests.',
    ],
  },
  {
    icon: '🎓',
    role: 'B.Tech – Computer Science',
    org: 'GNIT College, Indraprastha University, Noida',
    date: '2023 – 2027',
    bullets: [
      'Pursuing B.Tech in Computer Science — expected graduation 2027.',
      'Building a strong foundation in web development, data structures, and software engineering.',
    ],
  },
  {
    icon: '🐍',
    role: 'NPTEL — Python for Data Science',
    org: 'National Programme on Technology Enhanced Learning',
    date: 'Certified',
    bullets: [
      'Completed NPTEL certification in Python for Data Science.',
      'Applied Python fundamentals toward data-driven application development.',
    ],
  },
  {
    icon: '🤖',
    role: 'Introduction to Retrieval Augmented Generation',
    org: 'Professional Certification',
    date: 'Certified',
    bullets: [
      'Studied RAG concepts for combining retrieval systems with generative AI.',
      'Exploring how AI-assisted tools enhance modern frontend development workflows.',
    ],
  },
];

/* ─────────────────────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────────────────────── */

/** Inject script.js logic via useEffect after mount */
function usePortfolioScripts() {
  useEffect(() => {
    /* ── Theme ── */
    const html        = document.documentElement;
    const themeBtn    = document.getElementById('themeToggle');
    const themeIcon   = document.getElementById('themeIcon');
    const THEME_KEY   = 'pr-portfolio-theme';

    function applyTheme(t) {
      html.setAttribute('data-theme', t);
      if (themeIcon) themeIcon.textContent = t === 'dark' ? '☀️' : '🌙';
    }
    const saved = (() => { try { return localStorage.getItem(THEME_KEY) || 'dark'; } catch { return 'dark'; } })();
    applyTheme(saved);
    const onTheme = () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
    };
    themeBtn?.addEventListener('click', onTheme);

    /* ── Typing ── */
    const typedEl = document.getElementById('typedText');
    let titleIdx = 0, charIdx = 0, isDeleting = false, typingTimer = null;
    function tick() {
      const cur = TYPING_TITLES[titleIdx];
      if (!isDeleting) { charIdx++; if (typedEl) typedEl.textContent = cur.slice(0, charIdx); }
      else              { charIdx--; if (typedEl) typedEl.textContent = cur.slice(0, charIdx); }
      if (!isDeleting && charIdx === cur.length) {
        clearTimeout(typingTimer); typingTimer = setTimeout(() => { isDeleting = true; tick(); }, 1800); return;
      }
      if (isDeleting && charIdx === 0) {
        isDeleting = false; titleIdx = (titleIdx + 1) % TYPING_TITLES.length;
        clearTimeout(typingTimer); typingTimer = setTimeout(tick, 300); return;
      }
      typingTimer = setTimeout(tick, isDeleting ? 50 : 90);
    }
    typingTimer = setTimeout(tick, 600);

    /* ── Active nav ── */
    const navLinks = document.querySelectorAll('.navbar__links a[data-section]');
    const sectionObserver = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === e.target.id)); }),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ['about','skills','projects','experience','contact'].forEach(id => { const el = document.getElementById(id); if (el) sectionObserver.observe(el); });

    /* ── Hamburger ── */
    const hamburger  = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const onHam = () => { const o = mobileMenu?.classList.toggle('open'); hamburger?.classList.toggle('open', o); };
    hamburger?.addEventListener('click', onHam);
    mobileMenu?.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => { mobileMenu.classList.remove('open'); hamburger?.classList.remove('open'); }));
    const onOutside = e => { if (!hamburger?.contains(e.target) && !mobileMenu?.contains(e.target)) { mobileMenu?.classList.remove('open'); hamburger?.classList.remove('open'); } };
    document.addEventListener('click', onOutside);

    /* ── Smooth scroll ── */
    const OFFSET = 66;
    const onScroll = e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - OFFSET, behavior: 'smooth' });
    };
    document.addEventListener('click', onScroll);

    /* ── Scroll-reveal ── */
    const revealObserver = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    /* ── Progress bars ── */
    const barObserver = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          const pct = parseInt(e.target.dataset.pct, 10) || 0;
          const bar = e.target.querySelector('.progress-bar');
          if (bar) requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = pct + '%'; }));
          barObserver.unobserve(e.target);
        }
      }),
      { threshold: 0.25 }
    );
    document.querySelectorAll('.skill-item').forEach(el => barObserver.observe(el));

    /* ── Footer year ── */
    const fy = document.getElementById('footerYear');
    if (fy) fy.textContent = new Date().getFullYear();

    /* ── Cleanup ── */
    return () => {
      themeBtn?.removeEventListener('click', onTheme);
      hamburger?.removeEventListener('click', onHam);
      document.removeEventListener('click', onOutside);
      document.removeEventListener('click', onScroll);
      clearTimeout(typingTimer);
      sectionObserver.disconnect();
      revealObserver.disconnect();
      barObserver.disconnect();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}

/** Contact form logic */
function useContactForm() {
  const formRef = useRef(null);
  const [sent, setSent] = React.useState(false);
  const [error, setError] = React.useState('');
  const [sending, setSending] = React.useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const f = formRef.current;
    const name = f.querySelector('[name="name"]');
    const email = f.querySelector('[name="email"]');
    const subject = f.querySelector('[name="subject"]');
    const msg = f.querySelector('[name="message"]');
    const honeypot = f.querySelector('[name="_honey"]');

    if (!name.value.trim() || !email.value.trim() || !msg.value.trim()) {
      [name, email, msg].forEach(el => {
        if (!el.value.trim()) {
          el.style.borderColor = '#f87171';
          el.addEventListener('input', () => { el.style.borderColor = ''; }, { once: true });
        }
      });
      return;
    }

    const btn = f.querySelector('button[type="submit"]');
    btn.textContent = '⏳ Sending…';
    btn.disabled = true;
    setSending(true);

    try {
      await submitContactForm({
        name: name.value,
        email: email.value,
        subject: subject ? subject.value : '',
        message: msg.value,
        honeypot: honeypot ? honeypot.value : '',
      });
      setSent(true);
    } catch (err) {
      setError(err.message || 'Could not send message. Please email thakur2924@gmail.com directly.');
      btn.textContent = '📨 Send Message';
      btn.disabled = false;
    } finally {
      setSending(false);
    }
  }

  function handleReset() {
    setSent(false);
    setError('');
    setSending(false);
    formRef.current?.reset();
    const btn = formRef.current?.querySelector('button[type="submit"]');
    if (btn) { btn.textContent = '📨 Send Message'; btn.disabled = false; }
  }

  return { formRef, sent, error, sending, handleSubmit, handleReset };
}

/* ─────────────────────────────────────────────────────────────
   SVG ICONS
───────────────────────────────────────────────────────────── */
const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.88 10.95.58.1.79-.25.79-.56v-2.03c-3.2.7-3.87-1.54-3.87-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.1-.75.4-1.27.73-1.56-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.03 11.03 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.07.78 2.16v3.2c0 .31.2.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
  </svg>
);
const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98A2.49 2.49 0 0 1 4.98 3.5zM3 8.94h3.97V21H3V8.94zm6.22 0H13v1.66h.05c.54-1.02 1.85-2.1 3.81-2.1C20.97 8.5 21 12.1 21 15.5V21h-3.97v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.27-1.89 2.59V21H9.22V8.94z"/>
  </svg>
);
const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

/* ─────────────────────────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────────────────────────── */

function Navbar() {
  return (
    <header className="navbar" id="navbar">
      <div className="container">
        <div className="navbar__inner">
          <a className="navbar__logo" href="#hero">
            <span className="logo-bracket">&lt;</span>PR<span className="logo-bracket">/&gt;</span>
          </a>
          <ul className="navbar__links" id="navLinks">
            {['about','skills','projects','experience','contact'].map(id => (
              <li key={id}><a href={`#${id}`} data-section={id}>{id.charAt(0).toUpperCase() + id.slice(1)}</a></li>
            ))}
          </ul>
          <div className="navbar__right">
            <button className="theme-toggle" id="themeToggle" aria-label="Toggle theme">
              <span className="theme-icon" id="themeIcon">☀️</span>
            </button>
            <button className="hamburger" id="hamburger" aria-label="Toggle menu">
              <span/><span/><span/>
            </button>
          </div>
        </div>
      </div>
      <div className="mobile-menu" id="mobileMenu">
        {['about','skills','projects','experience','contact'].map(id => (
          <a key={id} href={`#${id}`} className="mobile-link">
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </a>
        ))}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__bg-grid"/>
      <div className="hero__orb hero__orb--1"/>
      <div className="hero__orb hero__orb--2"/>
      <div className="container hero__container">
        <div className="hero__content">
          <p className="hero__greeting">
            <span className="greeting-line"/>
            Hello, World! 👋
          </p>
          <h1 className="hero__name">
            I'm <span className="name-accent">Priyanshu</span><br/>Raj
          </h1>
          <div className="hero__title-row">
            <span className="title-prefix">&gt;&nbsp;</span>
            <span id="typedText" className="typed-text"/>
            <span className="cursor" id="cursor"/>
          </div>
          <p className="hero__tagline">
            AI-augmented frontend developer building responsive, user-centric web applications
            with <strong>React</strong> and <strong>Tailwind CSS</strong>. Focused on accessible
            interfaces, performance, and deploying production apps via Vercel, Netlify, and GitHub Pages.
          </p>
          <div className="hero__meta">
            <span className="meta-chip"><span>📍</span> Noida, India</span>
            <span className="meta-chip"><span>🎓</span> B.Tech CSE · IPU · 2027</span>
            <span className="meta-chip"><span>📞</span> +91 73238 42595</span>
          </div>
          <div className="hero__ctas">
            <a href="#projects" className="btn btn-primary">🚀 View My Work</a>
            <a href="#contact"  className="btn btn-outline">💬 Contact Me</a>
          </div>
        </div>
        <div className="hero__visual">
          <div className="avatar-ring">
            <div className="avatar-circle">PR</div>
            <div className="ring ring-1"/><div className="ring ring-2"/>
            <div className="orbit-dot orbit-dot--1"/>
            <div className="orbit-dot orbit-dot--2"/>
            <div className="orbit-dot orbit-dot--3"/>
          </div>
          <div className="floating-card card-react">⚛️ React</div>
          <div className="floating-card card-tailwind">🎨 Tailwind</div>
          <div className="floating-card card-git">🌿 Git</div>
        </div>
      </div>
      <div className="scroll-hint">
        <span>scroll</span>
        <div className="scroll-line"/>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section section--alt" id="about">
      <div className="container">
        <p className="section-label reveal">01 · About</p>
        <div className="about__grid">
          <div className="about__left reveal">
            <div className="about__avatar-wrap">
              <div className="about__avatar">PR</div>
              <div className="about__avatar-deco"/>
            </div>
            <div className="about__stats">
              {[['4+','Projects'],['Cognify','Intern'],['NPTEL','Certified'],['2','Certifications']].map(([n,l]) => (
                <div className="stat-chip" key={l}>
                  <span className="stat-num">{n}</span>
                  <span className="stat-label">{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about__right">
            <h2 className="section-title reveal">Building the <span>web</span>,<br/>one component at a time</h2>
            <div className="objective-card reveal reveal-delay-1">
              <p className="objective-label">🎯 Professional Summary</p>
              <p className="objective-text">
                AI-augmented frontend developer with hands-on experience building responsive,
                user-centric web applications using <strong>HTML, CSS, JavaScript, React,</strong> and{' '}
                <strong>Tailwind CSS</strong>. Skilled in translating UI/UX designs into functional,
                accessible interfaces with attention to performance and cross-browser compatibility.
                Experienced in Git/GitHub workflows and deploying production applications via{' '}
                <strong>Vercel, Netlify,</strong> and <strong>GitHub Pages</strong>. NPTEL-certified
                in Python for Data Science, with a growing focus on AI-assisted development.
              </p>
            </div>
            <div className="edu-card reveal reveal-delay-2">
              <div className="edu-card__icon">🎓</div>
              <div className="edu-card__body">
                <p className="edu-card__degree">B.Tech in Computer Science</p>
                <p className="edu-card__uni">GNIT College, Indraprastha University, Noida</p>
                <p className="edu-card__meta">2023 – 2027 (Expected)</p>
              </div>
            </div>
            <div className="badges-row reveal reveal-delay-3">
              <span className="badge badge--gold">🏅 NPTEL — Python for Data Science</span>
              <span className="badge badge--blue">🤖 Introduction to RAG</span>
              <span className="badge badge--green">💼 Cognify Web Dev Intern</span>
            </div>
            <div className="strengths-grid reveal reveal-delay-4">
              {[['📱','Responsive Design'],['⚛️','React Hooks & State'],['🎨','UI/UX Implementation'],['🌐','Cross-Browser Compatible']].map(([icon,label]) => (
                <div className="strength-item" key={label}><span>{icon}</span> {label}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <p className="section-label reveal">02 · Skills</p>
        <h2 className="section-title reveal">Technical <span>Arsenal</span></h2>
        <p className="section-desc reveal">Skills built through coursework, internships, and real projects.</p>
        <div className="skills__groups">
          {Object.entries(SKILLS).map(([group, items], gi) => (
            <div className={`skill-group reveal${gi > 0 ? ` reveal-delay-${gi}` : ''}`} key={group}>
              <h3 className="skill-group__title">{group}</h3>
              {items.map(({ name, pct }) => (
                <div className="skill-item" data-pct={pct} key={name}>
                  <div className="skill-item__head">
                    <span className="skill-name">{name}</span>
                    <span className="skill-pct">{pct}%</span>
                  </div>
                  <div className="progress-track"><div className="progress-bar"/></div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="tech-row reveal">
          {['HTML','CSS','JavaScript','React','Tailwind CSS','Python','Git','GitHub','Figma','Vercel','Netlify','GitHub Pages','AI Tools'].map(t => (
            <span className="tech-chip" key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section section--alt" id="projects">
      <div className="container">
        <p className="section-label reveal">03 · Projects</p>
        <h2 className="section-title reveal">Featured <span>Work</span></h2>
        <p className="section-desc reveal">Projects built from scratch — solving real problems with clean code and thoughtful design.</p>
        <div className="projects__grid">
          {PROJECTS.map((p, i) => (
            <article className={`project-card reveal${i > 0 ? ` reveal-delay-${i}` : ''}`} key={p.title}>
              <div className="project-card__thumb" style={{ background: p.bg }}>
                <span className="project-emoji">{p.emoji}</span>
                <div className="project-card__overlay">
                  <a href={p.demo} className="btn-overlay">Live Demo ↗</a>
                  <a href={p.github} target="_blank" rel="noreferrer" className="btn-overlay">GitHub ↗</a>
                </div>
              </div>
              <div className="project-card__body">
                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__desc">{p.desc}</p>
                <div className="project-tags">{p.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
                <div className="project-actions">
                  <a href={p.demo} className="btn btn-primary btn-sm">Live Demo</a>
                  <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">GitHub</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <p className="section-label reveal">04 · Experience</p>
        <h2 className="section-title reveal">Experience &amp; <span>Education</span></h2>
        <p className="section-desc reveal">Internship experience, education, and certifications that shaped my frontend journey.</p>
        <div className="timeline">
          {TIMELINE.map((item, i) => (
            <div className={`timeline-item reveal${i > 0 ? ` reveal-delay-${i % 3 + 1}` : ''}`} key={item.role}>
              <div className="timeline-dot">{item.icon}</div>
              <div className="timeline-body">
                <div className="timeline-body__head">
                  <div>
                    <p className="t-role">{item.role}</p>
                    <p className="t-company">{item.org}</p>
                  </div>
                  <span className="t-date">{item.date}</span>
                </div>
                <ul className="t-bullets">
                  {item.bullets.map(b => (
                    <li key={b} dangerouslySetInnerHTML={{ __html: b.replace(/<strong>/g,'<strong>').replace(/<\/strong>/g,'</strong>') }}/>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { formRef, sent, error, sending, handleSubmit, handleReset } = useContactForm();
  return (
    <section className="section section--alt" id="contact">
      <div className="container">
        <p className="section-label reveal">05 · Contact</p>
        <h2 className="section-title reveal">Let's <span>Connect</span></h2>
        <div className="contact__inner">
          <div className="contact__info">
            <h3 className="contact__info-title reveal">Get in Touch</h3>
            <p className="contact__info-text reveal reveal-delay-1">
              Whether it's a project collaboration, internship opportunity, or just a
              chat about tech — I'm always happy to connect!
            </p>
            <div className="contact-details reveal reveal-delay-2">
              {[
                { icon:'📞', label:'Phone',    value:'+91 73238 42595',         href:'tel:+917323842595' },
                { icon:'📧', label:'Email',    value:'thakur2924@gmail.com', href:'mailto:thakur2924@gmail.com' },
                { icon:'📍', label:'Location', value:'Noida, India',             href: null },
              ].map(({ icon, label, value, href }) => (
                href
                  ? <a key={label} className="contact-detail-item" href={href}>
                      <span className="cd-icon">{icon}</span>
                      <div><span className="cd-label">{label}</span><span className="cd-value">{value}</span></div>
                    </a>
                  : <div key={label} className="contact-detail-item">
                      <span className="cd-icon">{icon}</span>
                      <div><span className="cd-label">{label}</span><span className="cd-value">{value}</span></div>
                    </div>
              ))}
            </div>
            <div className="social-links reveal reveal-delay-3">
              <a className="social-link" href="https://github.com/Priyanshuthakur2929" target="_blank" rel="noreferrer" title="GitHub"><GithubIcon/></a>
              <a className="social-link" href="https://www.linkedin.com/in/priyanshuthakur2929" target="_blank" rel="noreferrer" title="LinkedIn"><LinkedinIcon/></a>
            </div>
          </div>

          <div className="contact__form-wrap reveal reveal-delay-2">
            {sent ? (
              <div className="form-success">
                <div className="form-success__icon">🎉</div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out — Priyanshu will get back to you soon!</p>
                <button className="btn btn-outline" onClick={handleReset}>Send Another</button>
              </div>
            ) : (
              <form className="contact__form" ref={formRef} onSubmit={handleSubmit} noValidate>
                <input type="text" name="_honey" className="form-honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                {error ? <div className="form-error" role="alert">{error}</div> : null}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fname">Name</label>
                    <input type="text" id="fname" name="name" placeholder="Your Name" required/>
                  </div>
                  <div className="form-group">
                    <label htmlFor="femail">Email</label>
                    <input type="email" id="femail" name="email" placeholder="your@email.com" required/>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="fsubject">Subject</label>
                  <input type="text" id="fsubject" name="subject" placeholder="Internship, project collab, or just hello..."/>
                </div>
                <div className="form-group">
                  <label htmlFor="fmessage">Message</label>
                  <textarea id="fmessage" name="message" rows={5} placeholder="Tell me more..." required/>
                </div>
                <button type="submit" className="btn btn-primary btn-full" disabled={sending}>
                  {sending ? '⏳ Sending…' : '📨 Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <p className="footer__copy">
            © <span id="footerYear">{new Date().getFullYear()}</span>{' '}
            <span className="footer-name">Priyanshu Raj</span> · Built with ❤️ &amp; ⚛️ React
          </p>
          <nav className="footer__nav">
            {['about','skills','projects','experience','contact'].map(id => (
              <a key={id} href={`#${id}`}>{id.charAt(0).toUpperCase() + id.slice(1)}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────────
   ROOT EXPORT
───────────────────────────────────────────────────────────── */
export default function Portfolio() {
  usePortfolioScripts();  // ← Runs all script.js logic after mount

  return (
    <>
      <Navbar/>
      <main>
        <Hero/>
        <About/>
        <Skills/>
        <Projects/>
        <Experience/>
        <Contact/>
      </main>
      <Footer/>
    </>
  );
}
