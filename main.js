const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

const initYear = () => {
  const el = qs('[data-year]');
  if (!el) return;
  el.textContent = String(new Date().getFullYear());
};

const initMobileNav = () => {
  const toggle = qs('.nav__toggle');
  const links = qs('[data-nav-links]');

  if (!toggle || !links) return;

  const setOpen = (open) => {
    links.classList.toggle('nav__links--open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.contains('nav__links--open');
    setOpen(!isOpen);
  });

  qsa('a', links).forEach((a) => {
    a.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.closest('.nav')) return;
    setOpen(false);
  });
};

const initTilt = () => {
  const items = qsa('[data-tilt]');
  if (!items.length) return;

  const strength = 10;

  items.forEach((el) => {
    let raf = 0;

    const onMove = (e) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rx = (0.5 - y) * strength;
      const ry = (x - 0.5) * strength;

      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `rotateX(${clamp(rx, -strength, strength)}deg) rotateY(${clamp(
          ry,
          -strength,
          strength
        )}deg)`;
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(raf);
      el.style.transform = 'rotateX(0deg) rotateY(0deg)';
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
  });
};

const initFakeSubmit = () => {
  const btn = qs('[data-fake-submit]');
  const toast = qs('[data-toast]');

  if (!btn || !toast) return;

  const show = () => {
    toast.classList.add('toast--show');
    window.setTimeout(() => toast.classList.remove('toast--show'), 3400);
  };

  btn.addEventListener('click', show);
};

initYear();
initMobileNav();
initTilt();
initFakeSubmit();
