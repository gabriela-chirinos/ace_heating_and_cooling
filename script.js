/* ACES Heating & Cooling — Pitch Mockup Animations */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ─── Nav scroll state ───
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ─── Mobile menu ───
const burger = document.querySelector('.nav-burger');
const mobileMenu = document.getElementById('mobile-menu');
if (burger && mobileMenu) {
  mobileMenu.style.display = 'flex';
  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    mobileMenu.setAttribute('aria-hidden', !open);
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
      burger.setAttribute('aria-expanded', false);
      mobileMenu.setAttribute('aria-hidden', true);
    });
  });
}

// ─── CountUp utility ───
function animateCount(el, target, duration, suffix) {
  const start = performance.now();
  const from = target > 100 ? target - 8 : 0;
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(from + (target - from) * eased);
    el.textContent = current + (suffix || '');
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// ─── GSAP animations ───
if (!prefersReducedMotion && typeof gsap !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Hero — staggered entrance
  const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  heroTl
    .from('.hero-pills', { y: 24, opacity: 0, duration: 0.7 })
    .from('.hero h1', { y: 32, opacity: 0, duration: 0.8 }, '-=0.4')
    .from('.hero-sub', { y: 20, opacity: 0, duration: 0.7 }, '-=0.5')
    .from('.hero-cta-block', { y: 20, opacity: 0, duration: 0.6 }, '-=0.45')
    .from('.hero-availability', { y: 10, opacity: 0, duration: 0.5 }, '-=0.35')
    .from('.hero-trust-row .htrust', {
      y: 12, opacity: 0, duration: 0.5, stagger: 0.1
    }, '-=0.3')
    .from('.hero-form-card', {
      x: 40, opacity: 0, duration: 0.9, ease: 'power3.out'
    }, 0.3);

  // Stats strip — stagger in, then countUp on numbered values
  gsap.from('.stat-block', {
    scrollTrigger: {
      trigger: '.stats-strip',
      start: 'top 88%',
      onEnter: () => {
        document.querySelectorAll('.stat-val[data-target]').forEach(el => {
          const target = parseInt(el.getAttribute('data-target'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          animateCount(el, target, 1400, suffix);
        });
      }
    },
    y: 20, opacity: 0, duration: 0.55, stagger: 0.1, ease: 'power3.out'
  });

  // Work gallery — clip-reveal stagger
  gsap.from('.gallery-item', {
    scrollTrigger: { trigger: '.gallery-strip', start: 'top 88%' },
    opacity: 0, scale: 0.96, duration: 0.65, stagger: 0.12, ease: 'power3.out'
  });

  // Problems section
  gsap.from('.problems .eyebrow, .problems h2, .problems .lead', {
    scrollTrigger: { trigger: '.problems', start: 'top 80%' },
    y: 24, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out'
  });
  gsap.from('.prob-item', {
    scrollTrigger: { trigger: '.prob-list', start: 'top 82%' },
    x: -20, opacity: 0, duration: 0.5, stagger: 0.07, ease: 'power3.out'
  });
  gsap.from('.solution-card', {
    scrollTrigger: { trigger: '.solution-col', start: 'top 82%' },
    y: 30, opacity: 0, duration: 0.7, ease: 'power3.out'
  });
  gsap.from('.thermo-card-inline', {
    scrollTrigger: { trigger: '.solution-col', start: 'top 72%' },
    y: 24, opacity: 0, duration: 0.7, ease: 'power3.out'
  });

  // Service cards
  gsap.from('.service-card', {
    scrollTrigger: { trigger: '.services-grid', start: 'top 82%' },
    y: 40, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out'
  });

  // Certificate + service areas — two-column slide-in
  const certTl = gsap.timeline({
    scrollTrigger: { trigger: '.cert-section', start: 'top 72%' }
  });
  certTl
    .from('.cert-badge', {
      scale: 0.55, opacity: 0, duration: 0.9, ease: 'back.out(1.3)'
    })
    .from('.cert-left .eyebrow, .cert-left h2', {
      y: 20, opacity: 0, duration: 0.55, stagger: 0.12, ease: 'power3.out'
    }, 0.3)
    .from('.cert-left > p, .cert-sub', {
      y: 16, opacity: 0, duration: 0.55, stagger: 0.1, ease: 'power3.out'
    }, 0.5)
    .from('.cert-stat', {
      y: 14, opacity: 0, duration: 0.45, stagger: 0.09, ease: 'power3.out'
    }, 0.65)
    .from('.cert-right', {
      x: 36, opacity: 0, duration: 0.75, ease: 'power3.out'
    }, 0.25)
    .from('.sa-state li', {
      x: 10, opacity: 0, duration: 0.35, stagger: 0.04, ease: 'power3.out'
    }, 0.55)
    .from('.sa-county-badge', {
      y: 10, opacity: 0, duration: 0.45, ease: 'power3.out'
    }, 0.9);

  // Reviews
  gsap.from('.review-card', {
    scrollTrigger: { trigger: '.reviews-grid', start: 'top 82%' },
    y: 36, opacity: 0, duration: 0.65, stagger: 0.13, ease: 'power3.out'
  });

  // Contact
  gsap.from('.contact-content', {
    scrollTrigger: { trigger: '.contact', start: 'top 82%' },
    x: -30, opacity: 0, duration: 0.8, ease: 'power3.out'
  });
  gsap.from('.contact-form', {
    scrollTrigger: { trigger: '.contact', start: 'top 82%' },
    x: 30, opacity: 0, duration: 0.8, ease: 'power3.out'
  });

  ScrollTrigger.refresh();
}

// ─── Form submit (demo) ───
const heroForm = document.querySelector('.hero-form');
if (heroForm) {
  heroForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = heroForm.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Request Received!';
    btn.style.background = 'oklch(50% 0.15 145)';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.disabled = false;
      heroForm.reset();
    }, 3000);
  });
}

const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Request Received!';
    btn.style.background = 'oklch(50% 0.15 145)';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
}
