/* ── Lucide icons ── */
lucide.createIcons();

/* ── Theme ── */
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

// On load
const savedTheme = localStorage.getItem('theme') || 'dark';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  // Re-init icons after theme switch (SVG colours update)
  lucide.createIcons();
});

/* ── Mobile nav ── */
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuToggle.classList.toggle('active');
});

// Close on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('active');
  });
});

/* ── Sticky nav shrink ── */
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Active nav link on scroll ── */
const sections = document.querySelectorAll('section[id], .hero[id]');
const navItems = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => observer.observe(s));

/* ── Scroll animations ── */
const animObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay || 0;
      setTimeout(() => el.classList.add('visible'), parseInt(delay));
      animObserver.unobserve(el);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-animate]').forEach(el => animObserver.observe(el));

/* ── Custom cursor ── */
const cursorDot  = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

if (cursorDot && cursorRing) {
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  });

  function animRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();

  // Enlarge on interactive elements
  document.querySelectorAll('a, button, .cert-card, .project-card, .skill-pill').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorRing.style.width  = '44px';
      cursorRing.style.height = '44px';
      cursorRing.style.opacity = '0.8';
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.style.width  = '28px';
      cursorRing.style.height = '28px';
      cursorRing.style.opacity = '0.5';
    });
  });
}

/* ── Cert modal ── */
const certModal  = document.getElementById('cert-modal');
const certFrame  = document.getElementById('cert-frame');
const certClose  = document.querySelector('.cert-close');
const backdrop   = document.querySelector('.cert-modal-backdrop');

document.querySelectorAll('.cert-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const file = btn.getAttribute('data-cert');
    if (!file) return;
    certFrame.src = file;
    certModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeModal() {
  certModal.classList.remove('open');
  certFrame.src = '';
  document.body.style.overflow = '';
}

certClose?.addEventListener('click', closeModal);
backdrop?.addEventListener('click', closeModal);
window.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ── Hero profile border glow on hover ── */
const heroImg = document.getElementById('hero-img');
if (heroImg) {
  heroImg.addEventListener('mouseenter', () =>
    heroImg.style.boxShadow = '0 0 40px rgba(59,130,246,0.4)');
  heroImg.addEventListener('mouseleave', () =>
    heroImg.style.boxShadow = '');
}
