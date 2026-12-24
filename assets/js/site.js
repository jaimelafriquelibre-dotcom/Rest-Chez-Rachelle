const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = document.querySelectorAll('.reveal');

if (!reduceMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  reveals.forEach((element) => revealObserver.observe(element));
} else {
  reveals.forEach((element) => element.classList.add('in'));
}

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#site-links');
const setMenuOpen = (open) => {
  if (!menuButton || !menu) return;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  menu.classList.toggle('is-open', open);
};

menuButton?.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});
menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setMenuOpen(false);
    menuButton?.focus();
  }
});
window.matchMedia('(min-width: 761px)').addEventListener('change', () => setMenuOpen(false));

const scenes = [...document.querySelectorAll('main section[id]')];
const dots = [...document.querySelectorAll('.dots a')];
if ('IntersectionObserver' in window && scenes.length && dots.length) {
  const sceneObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const sceneIndex = scenes.indexOf(entry.target);
      const activeDot = Math.min(sceneIndex, dots.length - 1);
      dots.forEach((dot, index) => {
        if (index === activeDot) dot.setAttribute('aria-current', 'step');
        else dot.removeAttribute('aria-current');
        dot.classList.toggle('active', index === activeDot);
      });
    });
  }, { threshold: 0.45 });
  scenes.forEach((scene) => sceneObserver.observe(scene));
}

const progress = document.querySelector('.progress');
let progressPending = false;
const updateProgress = () => {
  if (!progress) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  progressPending = false;
};
window.addEventListener('scroll', () => {
  if (progressPending) return;
  progressPending = true;
  window.requestAnimationFrame(updateProgress);
}, { passive: true });
updateProgress();
