// ===== WasiatKu Main JS =====

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.innerHTML = navLinks.classList.contains('open') ? '✕' : '&#9776;';
  });
}

// Close nav on link click (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.innerHTML = '&#9776;';
  });
});

// Animate on scroll (intersection observer)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.why-card, .step-card, .feature-item, .service-card, .testimonial-card, .faq-mini-card'
).forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Smooth counter animation for hero stats
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 2000;
  const step = Math.ceil(target / (duration / 16));
  const interval = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target.toLocaleString() + suffix;
      clearInterval(interval);
    } else {
      el.textContent = start.toLocaleString() + suffix;
    }
  }, 16);
}

// Run counter when hero stats come into view
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  const counterObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      const counters = heroStats.querySelectorAll('.stat-num[data-target]');
      counters.forEach(c => {
        animateCounter(c, parseInt(c.dataset.target), c.dataset.suffix || '');
      });
      counterObs.unobserve(heroStats);
    }
  }, { threshold: 0.5 });
  counterObs.observe(heroStats);
}
