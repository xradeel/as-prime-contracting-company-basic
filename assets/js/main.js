/* ================================================================
   AMA Contracting Company — Main JavaScript
   Interactions, animations, form, tabs, mobile menu
   © 2026 AMA Contracting Company. All Rights Reserved.
   ================================================================ */

document.addEventListener('DOMContentLoaded', function () {
  initNavbar();
  initMobileMenu();
  initServiceTabs();
  initProcessTabs();
  initScrollReveal();
  initContactForm();
  initFABs();
  initSmoothScroll();
  initActiveNavLinks();
  window.AMAi18n.initLanguage();
});

/* ----------------------------------------------------------------
   Navbar scroll behavior
   ---------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* ----------------------------------------------------------------
   Mobile menu (drawer)
   ---------------------------------------------------------------- */
function initMobileMenu() {
  const hamburger = document.querySelector('.nav-hamburger');
  const drawer = document.querySelector('.nav-drawer');
  const drawerLinks = document.querySelectorAll('.nav-drawer .nav-link');
  if (!hamburger || !drawer) return;

  hamburger.addEventListener('click', () => {
    const open = drawer.classList.contains('open');
    drawer.classList.toggle('open', !open);
    hamburger.classList.toggle('open', !open);
    document.body.style.overflow = open ? '' : 'hidden';
  });

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      drawer.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ----------------------------------------------------------------
   Service division tabs
   ---------------------------------------------------------------- */
function initServiceTabs() {
  const tabs = document.querySelectorAll('.service-tab');
  const panels = document.querySelectorAll('.service-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });
}

/* ----------------------------------------------------------------
   Process / Supply Model tabs
   ---------------------------------------------------------------- */
function initProcessTabs() {
  const tabs = document.querySelectorAll('.process-tab');
  const panels = document.querySelectorAll('.process-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });
}

/* ----------------------------------------------------------------
   Scroll reveal (IntersectionObserver)
   ---------------------------------------------------------------- */
function initScrollReveal() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -60px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ----------------------------------------------------------------
   Contact form
   ---------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const feedback = document.getElementById('formFeedback');
  const lang = () => document.documentElement.lang || 'en';
  const t = (key) => window.AMAi18n ? window.AMAi18n.translations[lang()].contact[key] : '';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    const name    = form.querySelector('#f-name');
    const company = form.querySelector('#f-company');
    const phone   = form.querySelector('#f-phone');
    const email   = form.querySelector('#f-email');
    const service = form.querySelector('#f-service');
    const details = form.querySelector('#f-details');

    let valid = true;

    if (!name.value.trim() || name.value.trim().length < 2) {
      showError(name); valid = false;
    }
    if (!company.value.trim()) {
      showError(company); valid = false;
    }
    if (!phone.value.trim() || !/^\+?[\d\s\-()]{7,15}$/.test(phone.value.trim())) {
      showError(phone); valid = false;
    }
    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showError(email); valid = false;
    }

    if (!valid) {
      showFeedback('error', t('error'));
      return;
    }

    // Build mailto fallback (no backend)
    const subject = encodeURIComponent('Proposal Request — AMA Contracting Company');
    const body = encodeURIComponent(
      `Name: ${name.value.trim()}\nCompany: ${company.value.trim()}\nPhone: ${phone.value.trim()}\nEmail: ${email.value.trim()}\nService: ${service.value}\nDetails:\n${details.value.trim()}`
    );
    window.location.href = `mailto:Infoprime282@gmail.com?subject=${subject}&body=${body}`;

    showFeedback('success', t('success'));
    form.reset();
    clearErrors();
  });

  function showError(input) {
    input.classList.add('error');
    const msg = input.nextElementSibling;
    if (msg && msg.classList.contains('form-error-msg')) {
      msg.classList.add('show');
    }
  }

  function clearErrors() {
    form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    form.querySelectorAll('.form-error-msg').forEach(el => el.classList.remove('show'));
    if (feedback) {
      feedback.className = 'form-feedback';
      feedback.textContent = '';
    }
  }

  function showFeedback(type, msg) {
    if (!feedback) return;
    feedback.className = `form-feedback ${type}`;
    feedback.textContent = msg;
    setTimeout(() => {
      if (type === 'success') {
        feedback.className = 'form-feedback';
        feedback.textContent = '';
      }
    }, 8000);
  }
}

/* ----------------------------------------------------------------
   Floating Action Buttons
   ---------------------------------------------------------------- */
function initFABs() {
  const fabTop = document.getElementById('fabTop');
  if (fabTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        fabTop.classList.add('visible');
      } else {
        fabTop.classList.remove('visible');
      }
    }, { passive: true });

    fabTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ----------------------------------------------------------------
   Smooth scroll for anchor links
   ---------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href.length > 1 && href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offset = 80; // navbar height
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });
}

/* ----------------------------------------------------------------
   Active nav link highlighting on scroll
   ---------------------------------------------------------------- */
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#navbar .nav-link[href^="#"], .nav-drawer .nav-link[href^="#"]');
  if (!sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' });

  sections.forEach(section => observer.observe(section));
}
