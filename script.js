const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  document.body.classList.toggle('nav-open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Menü schliessen' : 'Menü öffnen');
});

links.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    document.body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Header elevation on scroll
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Section headings & standalone blocks reveal too
document
  .querySelectorAll('.section-kicker, .section-title, .section-lead, .history h3')
  .forEach((el) => el.classList.add('reveal'));

// Stagger reveal children inside grids/lists
const staggerGroups = document.querySelectorAll(
  '.facts-grid, .news-grid, .cards-grid, .verein-grid, .contact-grid, .jobs-grid, .timeline'
);
staggerGroups.forEach((group) => {
  [...group.children].forEach((child, i) => {
    if (child.classList.contains('reveal')) {
      child.style.setProperty('--stagger', `${Math.min(i * 90, 540)}ms`);
    }
  });
});

// Slight stagger between kicker, title and lead of each section
document.querySelectorAll('.section .container').forEach((container) => {
  const title = container.querySelector(':scope > .section-title');
  const lead = container.querySelector(':scope > .section-lead');
  if (title) title.style.setProperty('--stagger', '90ms');
  if (lead) lead.style.setProperty('--stagger', '180ms');
});

// Scroll reveal
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Count-up for the facts strip
const animateCount = (el) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const duration = 1400;
  const start = performance.now();
  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (!reducedMotion) animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

document.querySelectorAll('[data-count]').forEach((el) => countObserver.observe(el));
