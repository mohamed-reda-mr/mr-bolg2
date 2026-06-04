
'use strict';

/* ─── HERO ORBIT ─── */
(function heroOrbit() {
  const dot1 = document.querySelector('.orbit-dot:not(.orbit-dot-2)');
  const dot2 = document.querySelector('.orbit-dot-2');
  if (!dot1 || !dot2) return;

  const cx = 160, cy = 160;
  let a1 = 0, a2 = 130;

  function tick() {
    a1 += 0.35; a2 -= 0.55;
    const r1 = a1 * Math.PI / 180;
    const r2 = a2 * Math.PI / 180;
    const R1 = 159, R2 = 123;
    dot1.style.left = (cx + R1 * Math.cos(r1) - 4) + 'px';
    dot1.style.top  = (cy + R1 * Math.sin(r1) - 4) + 'px';
    dot2.style.left = (cx + R2 * Math.cos(r2) - 3) + 'px';
    dot2.style.top  = (cy + R2 * Math.sin(r2) - 3) + 'px';
    requestAnimationFrame(tick);
  }
  tick();
})();

/* ─── SVG PATH DRAW (article card illustrations) ─── */
(function initSvgDraw() {
  const DRAW_CLASS = 'draw-path';
  document.querySelectorAll(`.${DRAW_CLASS}`).forEach(path => {
    try {
      const len = path.getTotalLength();
      path.style.strokeDasharray  = len;
      path.style.strokeDashoffset = len;
      path.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.16,1,0.3,1)';
    } catch (_) {}
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      target.querySelectorAll(`.${DRAW_CLASS}`).forEach(path => {
        if (isIntersecting) {
          path.style.strokeDashoffset = '0';
        } else {
          try {
            path.style.strokeDashoffset = path.getTotalLength();
          } catch (_) {}
        }
      });
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.art-card, .guide-card, .timeline-content')
    .forEach(el => obs.observe(el));
})();

/* ─── TILT ON CARDS (subtle, desktop only) ─── */
(function cardTilt() {
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.art-card, .guide-card, .cat-tile').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-5px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ─── COUNTER ANIMATION ─── */
(function counters() {
  function animCount(el) {
    const raw    = el.dataset.count || '0';
    const suffix = el.dataset.suffix || '';
    const target = parseFloat(raw);
    const dur    = 1300;
    const start  = performance.now();

    function step(now) {
      const p   = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      const val = target < 10
        ? (target * ease).toFixed(1)
        : Math.round(target * ease);
      el.textContent = val + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('[data-count]').forEach(animCount);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.hero-stats').forEach(el => obs.observe(el));
})();

/* ─── PARALLAX HERO GLOW ─── */
(function parallax() {
  const glow = document.querySelector('.hero-glow');
  if (!glow) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    glow.style.transform = `translateY(calc(-50% + ${y * 0.08}px))`;
  }, { passive: true });
})();
