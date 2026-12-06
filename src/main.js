const loader = document.getElementById('loader');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --------------------------------------------------------------------------
   Intro loader
   -------------------------------------------------------------------------- */

function startSite() {
  document.body.classList.remove('is-loading');
  document.body.classList.add('is-ready');
}

if (!loader) {
  startSite();
} else if (reduced) {
  const pct = document.getElementById('loaderPct');
  const bar = document.getElementById('loaderBar');
  if (pct) pct.textContent = '100';
  if (bar) bar.style.transform = 'scaleX(1)';
  loader.style.transition = 'none';
  setTimeout(() => {
    loader.classList.add('is-done');
    startSite();
    setTimeout(() => loader.remove(), 60);
  }, 900);
} else {
  const pct = document.getElementById('loaderPct');
  const bar = document.getElementById('loaderBar');
  const t0 = performance.now();
  const duration = 1850;

  const tick = (now) => {
    const t = Math.min(1, (now - t0) / duration);
    const eased = 1 - Math.pow(1 - t, 3);

    if (pct) pct.textContent = String(Math.round(eased * 100));
    if (bar) bar.style.transform = `scaleX(${eased})`;

    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(() => {
        loader.classList.add('is-done');
        startSite();
        setTimeout(() => loader.remove(), 950);
      }, 180);
    }
  };

  requestAnimationFrame(tick);
}

/* --------------------------------------------------------------------------
   Header state + scroll progress
   -------------------------------------------------------------------------- */

const header = document.getElementById('siteHeader');
const progressBar = document.getElementById('progressBar');

function onScroll() {
  const y = window.scrollY;
  if (header) header.classList.toggle('is-scrolled', y > 24);
  if (progressBar) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, y / max) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  }
  if (parallaxImg) {
    parallaxImg.style.transform = `translate3d(0, ${Math.min(y * 0.12, 90)}px, 0) scale(1.04)`;
  }
}

const parallaxImg = document.querySelector('[data-parallax]');
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
onScroll();

/* --------------------------------------------------------------------------
   Mobile menu
   -------------------------------------------------------------------------- */

const menuBtn = document.querySelector('.menu-btn');
const mobileMenu = document.getElementById('mobileMenu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      document.body.classList.remove('menu-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
      document.body.classList.remove('menu-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* --------------------------------------------------------------------------
   Scroll reveals
   -------------------------------------------------------------------------- */

const revealTargets = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-inview'));
}

/* --------------------------------------------------------------------------
   Count-up numbers
   -------------------------------------------------------------------------- */

const counters = document.querySelectorAll('[data-count]');

function animateCounter(el) {
  const target = parseFloat(el.dataset.count || '0');
  const decimals = (el.dataset.count.split('.')[1] || '').length;
  const suffix = el.dataset.suffix || '';
  const duration = 1400;
  const t0 = performance.now();

  const step = (now) => {
    const t = Math.min(1, (now - t0) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const value = target * eased;
    el.textContent =
      (decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString('en-US')) + suffix;
    if (t < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

if (counters.length && 'IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((el) => counterObserver.observe(el));
} else {
  counters.forEach((el) => {
    el.textContent = el.dataset.count + (el.dataset.suffix || '');
  });
}

/* --------------------------------------------------------------------------
   Draggable rail
   -------------------------------------------------------------------------- */

document.querySelectorAll('.rail').forEach((rail) => {
  let down = false;
  let startX = 0;
  let startLeft = 0;
  let moved = 0;

  rail.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') return;
    down = true;
    moved = 0;
    startX = event.clientX;
    startLeft = rail.scrollLeft;
    rail.classList.add('is-dragging');
  });

  rail.addEventListener('pointermove', (event) => {
    if (!down) return;
    const delta = event.clientX - startX;
    moved = Math.abs(delta);
    rail.scrollLeft = startLeft - delta;
  });

  const release = () => {
    down = false;
    rail.classList.remove('is-dragging');
  };

  rail.addEventListener('pointerup', release);
  rail.addEventListener('pointerleave', release);
  rail.addEventListener('click', (event) => {
    if (moved > 6) event.preventDefault();
  });
});

/* --------------------------------------------------------------------------
   Signature draw-in
   -------------------------------------------------------------------------- */

const signature = document.querySelector('.signature svg path');

if (signature) {
  const length = signature.getTotalLength();
  signature.style.strokeDasharray = `${length}`;
  signature.style.strokeDashoffset = `${length}`;
  signature.style.transition = reduced
    ? 'none'
    : 'stroke-dashoffset 2.6s cubic-bezier(0.6, 0, 0.3, 1)';

  if (reduced) {
    signature.style.strokeDashoffset = '0';
  } else if ('IntersectionObserver' in window) {
    const sigObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            signature.style.strokeDashoffset = '0';
            sigObserver.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    sigObserver.observe(signature.closest('.signature'));
  } else {
    signature.style.strokeDashoffset = '0';
  }
}

/* --------------------------------------------------------------------------
   Lime cursor follower
   -------------------------------------------------------------------------- */

if (window.matchMedia('(pointer: fine)').matches && !reduced) {
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  cursor.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cursor);

  let cx = window.innerWidth / 2;
  let cy = window.innerHeight / 2;
  let tx = cx;
  let ty = cy;

  window.addEventListener('mousemove', (event) => {
    tx = event.clientX;
    ty = event.clientY;
    cursor.classList.add('is-active');
  });

  document.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));

  const interactive = 'a, button, .rail__item, .card, .fig, .list-row';

  document.addEventListener('mouseover', (event) => {
    if (event.target.closest(interactive)) cursor.classList.add('is-hover');
  });

  document.addEventListener('mouseout', (event) => {
    if (event.target.closest(interactive)) cursor.classList.remove('is-hover');
  });

  const follow = () => {
    cx += (tx - cx) * 0.16;
    cy += (ty - cy) * 0.16;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(follow);
  };
  requestAnimationFrame(follow);
}

/* --------------------------------------------------------------------------
   Soft page transitions + footer year
   -------------------------------------------------------------------------- */

document.querySelectorAll('a[href$=".html"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      link.target === '_blank' ||
      reduced
    ) {
      return;
    }
    const url = new URL(link.href, window.location.href);
    if (url.pathname === window.location.pathname) return;

    event.preventDefault();
    document.documentElement.classList.add('is-exiting');
    setTimeout(() => {
      window.location.href = link.href;
    }, 240);
  });
});

document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
