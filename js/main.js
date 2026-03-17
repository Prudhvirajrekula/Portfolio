/* =========================================================
   PRUDHVI RAJ — PORTFOLIO JAVASCRIPT
   Premium interactions: GSAP, tsParticles, Typed, Swiper,
   VanillaTilt, custom cursor, magnetic buttons, copy email
   ========================================================= */

'use strict';

/* ── HELPERS ──────────────────────────────────────────── */
const qs  = (s, p = document) => p.querySelector(s);
const qsa = (s, p = document) => [...p.querySelectorAll(s)];

/* ── 1. PRELOADER ─────────────────────────────────────── */
window.addEventListener('load', () => {
  const preloader = qs('#preloader');
  if (!preloader) return;
  setTimeout(() => {
    preloader.classList.add('hide');
    setTimeout(() => {
      preloader.remove();
      // Kick off hero entrance after preloader
      animateHeroEntrance();
    }, 600);
  }, 2200);
});

/* ── 2. LENIS SMOOTH SCROLL (if available) ────────────── */
let lenis;
if (typeof Lenis !== 'undefined') {
  lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
  function rafLoop(time) {
    lenis.raf(time);
    requestAnimationFrame(rafLoop);
  }
  requestAnimationFrame(rafLoop);

  // Hook GSAP ScrollTrigger into Lenis
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
}

/* ── 3. GSAP SCROLLTRIGGER SETUP ──────────────────────── */
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* ── 4. CUSTOM CURSOR ─────────────────────────────────── */
(function initCursor() {
  // Disable on touch devices
  if (window.matchMedia('(hover: none)').matches) return;

  const dot  = qs('#cursorDot');
  const ring = qs('#cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Ring follows with slight lag
  function animRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();

  // Hover state on interactive elements
  const interactives = 'a, button, [data-tilt], .proj-card, .contact-card, .skill-cat-card';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactives)) ring.classList.add('hovering');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactives)) ring.classList.remove('hovering');
  });

  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
})();

/* ── 5. NAVBAR ─────────────────────────────────────────── */
(function initNavbar() {
  const navbar = qs('#navbar');
  if (!navbar) return;

  // Scrolled class
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveNavLink();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Active link tracking
  function updateActiveNavLink() {
    const sections = qsa('section[id], div[id="hero"]');
    const navLinks = qsa('.nav-link');
    const scrollY = window.scrollY + 120;

    let current = '';
    sections.forEach(section => {
      if (section.offsetTop <= scrollY) current = section.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  // Smooth scroll on nav link click
  qsa('.nav-link, .mobile-nav-link').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      const target = qs(href);
      if (!target) return;
      closeMobileNav();
      if (lenis) {
        lenis.scrollTo(target, { offset: -70, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

/* ── 6. MOBILE NAV ─────────────────────────────────────── */
function closeMobileNav() {
  const nav = qs('#mobileNav');
  const btn = qs('#hamburger');
  if (nav) nav.classList.remove('open');
  if (btn) { btn.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  document.body.style.overflow = '';
}

(function initMobileNav() {
  const btn   = qs('#hamburger');
  const nav   = qs('#mobileNav');
  const close = qs('#mobileNavClose');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  if (close) close.addEventListener('click', closeMobileNav);

  // Close on backdrop click
  nav.addEventListener('click', e => {
    if (e.target === nav) closeMobileNav();
  });
  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileNav();
  });
})();

/* ── 7. HERO ENTRANCE ANIMATION ───────────────────────── */
function animateHeroEntrance() {
  const heroName = qs('#heroName');
  if (!heroName) return;

  if (typeof gsap !== 'undefined') {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.hero-badge',
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6 }
    )
    .to('#heroName',
      { opacity: 1, y: 0, duration: 1, ease: 'power4.out' }, '-=0.2'
    )
    .fromTo('.hero-subtitle',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 }, '-=0.4'
    )
    .fromTo('.hero-description',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 }, '-=0.3'
    )
    .fromTo('.hero-ctas',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5 }, '-=0.3'
    )
    .fromTo('.tech-badge',
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.06 }, '-=0.2'
    );
  } else {
    // Fallback without GSAP
    heroName.style.opacity = '1';
    heroName.style.transition = 'opacity 0.8s ease';
  }

  // Start typed after hero reveals
  setTimeout(initTyped, 1200);
}

/* ── 8. TSPARTICLES ───────────────────────────────────── */
(function initParticles() {
  if (typeof tsParticles === 'undefined') return;
  tsParticles.load('tsparticles', {
    fpsLimit: 60,
    background: { color: { value: 'transparent' } },
    particles: {
      number: { value: 60, density: { enable: true, area: 900 } },
      color:  { value: ['#a855f7', '#ec4899', '#3b82f6', '#06b6d4'] },
      shape:  { type: 'circle' },
      opacity: {
        value: 0.4,
        random: true,
        animation: { enable: true, speed: 0.6, minimumValue: 0.1, sync: false }
      },
      size: {
        value: { min: 1, max: 3 },
        random: true,
        animation: { enable: true, speed: 2, minimumValue: 0.5, sync: false }
      },
      links: {
        enable: true,
        distance: 140,
        color: '#a855f7',
        opacity: 0.12,
        width: 1
      },
      move: {
        enable: true,
        speed: 0.5,
        direction: 'none',
        random: true,
        straight: false,
        outModes: { default: 'bounce' }
      }
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'grab' },
        onClick: { enable: false }
      },
      modes: {
        grab: { distance: 160, links: { opacity: 0.3 } }
      }
    },
    detectRetina: true
  });
})();

/* ── 9. TYPED.JS ──────────────────────────────────────── */
function initTyped() {
  const el = qs('#typed-text');
  if (!el || typeof Typed === 'undefined') return;
  new Typed('#typed-text', {
    strings: ['Data Analyst', 'AI Engineer', 'ML Engineer', 'Data Engineer'],
    typeSpeed:  80,
    backSpeed:  45,
    backDelay:  2200,
    startDelay: 200,
    loop:       true,
    cursorChar: '|'
  });
}

/* ── 10. SCROLL ANIMATIONS (IntersectionObserver) ──────── */
(function initScrollAnims() {
  const els = qsa('[data-anim]');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const delay = parseInt(el.dataset.animDelay || 0, 10);
      setTimeout(() => el.classList.add('anim-visible'), delay);
      observer.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
})();

/* ── 11. STATS COUNTER ─────────────────────────────────── */
(function initCounters() {
  const counters = qsa('.count-up');
  if (!counters.length) return;

  function countUp(el) {
    const target   = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const duration = 1800;
    const start    = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const current = ease * target;
      el.textContent = current.toFixed(decimals);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      countUp(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

/* ── 12. TIMELINE LINE FILL (GSAP ScrollTrigger) ──────── */
(function initTimelineFill() {
  const fill = qs('#timelineFill');
  if (!fill || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.to(fill, {
    height: '100%',
    ease: 'none',
    scrollTrigger: {
      trigger: '.timeline',
      start: 'top 80%',
      end:   'bottom 60%',
      scrub: 0.5
    }
  });
})();

/* ── 13. SWIPER (CERTIFICATIONS) ──────────────────────── */
(function initSwiper() {
  if (typeof Swiper === 'undefined') return;
  new Swiper('.certs-swiper', {
    slidesPerView:  1,
    spaceBetween:   20,
    grabCursor:     true,
    loop:           true,
    autoplay: {
      delay:            3500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    pagination: {
      el:        '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.cert-next',
      prevEl: '.cert-prev'
    },
    breakpoints: {
      576:  { slidesPerView: 2 },
      992:  { slidesPerView: 3 },
      1200: { slidesPerView: 4 }
    }
  });
})();

/* ── 14. VANILLA TILT (PROJECT & SKILL CARDS) ─────────── */
(function initTilt() {
  if (typeof VanillaTilt === 'undefined') return;
  // Only on non-touch devices
  if (window.matchMedia('(hover: none)').matches) return;

  VanillaTilt.init(qsa('[data-tilt]'), {
    max:       8,
    speed:     400,
    glare:     true,
    'max-glare': 0.08,
    scale:     1.02
  });
})();

/* ── 15. MAGNETIC BUTTONS ─────────────────────────────── */
(function initMagnetic() {
  if (window.matchMedia('(hover: none)').matches) return;

  qsa('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = (e.clientX - cx) * 0.25;
      const dy   = (e.clientY - cy) * 0.25;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();

/* ── 16. COPY EMAIL TO CLIPBOARD ───────────────────────── */
(function initCopyEmail() {
  qsa('.copy-email-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email;
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied to clipboard!');
      } catch {
        // Fallback for older browsers
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.cssText = 'position:fixed;opacity:0;';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('Email copied to clipboard!');
      }
    });
  });
})();

/* ── 17. TOAST ─────────────────────────────────────────── */
function showToast(msg) {
  const toast = qs('#toast');
  if (!toast) return;
  toast.innerHTML = `<i class="fa-solid fa-check"></i> ${msg}`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ── 18. GSAP SKILL CARD ENTRANCE ──────────────────────── */
(function initSkillsAnim() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.fromTo('.skill-cat-card',
    { opacity: 0, y: 40, rotateX: 15, scale: 0.95 },
    {
      opacity:  1,
      y:        0,
      rotateX:  0,
      scale:    1,
      stagger:  0.07,
      duration: 0.7,
      ease:     'power3.out',
      scrollTrigger: {
        trigger: '#skills',
        start:   'top 75%',
        once:    true
      }
    }
  );
})();

/* ── 19. GSAP PROJECT CARD ENTRANCE ────────────────────── */
(function initProjectsAnim() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.fromTo('.proj-card',
    { opacity: 0, y: 50 },
    {
      opacity:  1,
      y:        0,
      stagger:  0.09,
      duration: 0.7,
      ease:     'power3.out',
      scrollTrigger: {
        trigger: '#projects',
        start:   'top 75%',
        once:    true
      }
    }
  );
})();

/* ── 20. SECTION HEADING REVEALS (GSAP) ────────────────── */
(function initHeadingReveal() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  qsa('.section-heading').forEach(el => {
    gsap.from(el, {
      opacity:  0,
      y:        30,
      duration: 0.8,
      ease:     'power3.out',
      scrollTrigger: {
        trigger: el,
        start:   'top 85%',
        once:    true
      }
    });
  });
})();

/* ── 21. CONTACT CARD HOVER BURST ──────────────────────── */
(function initContactBurst() {
  qsa('.contact-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      // Small burst of dots
      for (let i = 0; i < 6; i++) {
        const dot = document.createElement('span');
        dot.style.cssText = `
          position:absolute;
          width:6px;height:6px;
          border-radius:50%;
          background:var(--accent-purple);
          opacity:0.8;
          pointer-events:none;
          z-index:10;
          left:50%;top:50%;
          transform:translate(-50%,-50%);
          animation:burstDot 0.6s ease forwards;
          --angle:${i * 60}deg;
        `;
        card.appendChild(dot);
        setTimeout(() => dot.remove(), 700);
      }
    });
  });

  // Inject burst keyframe if not present
  if (!qs('#burst-style')) {
    const style = document.createElement('style');
    style.id = 'burst-style';
    style.textContent = `
      @keyframes burstDot {
        0%   { transform: translate(-50%,-50%) scale(0); opacity:0.8; }
        100% {
          transform: translate(
            calc(-50% + cos(var(--angle)) * 40px),
            calc(-50% + sin(var(--angle)) * 40px)
          ) scale(1);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
})();

/* ── 22. REDUCED MOTION: disable JS animations ─────────── */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // Kill all GSAP animations if loaded
  if (typeof gsap !== 'undefined') {
    gsap.globalTimeline.pause();
  }
  // Remove tilt
  qsa('[data-tilt]').forEach(el => {
    if (el._tilt) el._tilt.destroy();
  });
  // Force show all anim elements
  qsa('[data-anim]').forEach(el => el.classList.add('anim-visible'));
}
