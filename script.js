// Reveal on scroll with stagger support
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  }),
  { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Scroll progress bar
const progress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  progress.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
}, { passive: true });

// Theme toggle
const toggle = document.getElementById('themeToggle');
const html = document.documentElement;

function updateToggleIcon() {
  toggle.textContent = html.getAttribute('data-theme') === 'dark' ? '\u263E' : '\u2600';
}

// Initial theme is set by the inline script in <head>
updateToggleIcon();

toggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
  updateToggleIcon();
});

// Mobile hamburger
const hamburger = document.getElementById('navHamburger');
const navLinks = document.getElementById('navLinks');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
}

hamburger.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));

// Close mobile nav on link click, outside click or Escape
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', e => {
  if (!e.target.closest('nav')) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    setMenu(false);
    hamburger.focus();
  }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
