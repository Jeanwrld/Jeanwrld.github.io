/* ── intro cleanup ──────────────────────────────────────────────────── */
const intro = document.getElementById('intro');
if (intro) {
  const seen = sessionStorage.getItem('hob-visited');
  if (seen) {
    intro.remove();
  } else {
    sessionStorage.setItem('hob-visited', '1');
    setTimeout(() => intro.remove(), 1800);
  }
}

/* ── nav: scrolled state ────────────────────────────────────────────── */
const nav = document.getElementById('nav');
let navTicking = false;

function syncNav() {
  nav.classList.toggle('is-scrolled', window.scrollY > 24);
  navTicking = false;
}

window.addEventListener('scroll', () => {
  if (!navTicking) {
    navTicking = true;
    requestAnimationFrame(syncNav);
  }
}, { passive: true });

syncNav();

/* ── scroll reveal ──────────────────────────────────────────────────── */
const revealables = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  revealables.forEach((el) => {
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.92) {
      el.classList.add('is-visible');
    } else {
      observer.observe(el);
    }
  });
} else {
  revealables.forEach((el) => el.classList.add('is-visible'));
}

/* ── mobile menu ────────────────────────────────────────────────────── */
const toggle = document.getElementById('navToggle');
const menu = document.getElementById('menu');

function closeMenu() {
  menu.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && menu.classList.contains('is-open')) {
      closeMenu();
    }
  });
}
