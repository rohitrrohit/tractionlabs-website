/**
 * Traction Labs — site behaviour.
 *
 * Deliberately one small file with no dependencies and no build step: the whole
 * site needs exactly two behaviours (mobile nav, scroll reveals). Splitting this
 * into ES modules would add a module graph and a server requirement for local
 * `file://` previews without making ~60 lines any easier to maintain.
 *
 * Everything here degrades safely: if this script fails to load or the browser
 * lacks IntersectionObserver, all content stays visible. Hidden-by-default
 * states are only ever applied by CSS classes that this script can undo.
 */

/* ---------------------------------------------------------------------------
 * Mobile navigation
 * Owns the open/closed state of the mobile menu and keeps aria-expanded in
 * sync. Do not toggle `.is-open` from anywhere else — this is the only owner.
 * ------------------------------------------------------------------------ */
(function initNav() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  if (!nav || !toggle) return;

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));

  // Any nav link closes the menu (links navigate to real pages, but on the
  // same page an anchor would otherwise leave the menu covering the content).
  nav.querySelectorAll('.nav__links a, .nav__cta').forEach((link) =>
    link.addEventListener('click', () => setOpen(false))
  );

  // Escape closes the menu — expected keyboard behaviour for a disclosure.
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
})();

/* ---------------------------------------------------------------------------
 * Scroll reveals
 *
 * The live Framer site animates elements in as they enter the viewport, using
 * two distinct treatments: a fade+rise for blocks, and a blur→sharpen for
 * section headings. `.reveal` and `.reveal-blur` in CSS define the hidden
 * state and the transition; this observer only adds `.is-in` at the right
 * moment. Elements are unobserved after firing so nothing re-animates on
 * scroll-up (matching the live site, which also only plays each reveal once).
 * ------------------------------------------------------------------------ */
(function initReveals() {
  const targets = document.querySelectorAll('.reveal, .reveal-blur');
  if (!targets.length) return;

  const showAll = () => targets.forEach((el) => el.classList.add('is-in'));

  // No IntersectionObserver (or reduced motion): show everything immediately
  // rather than risk leaving content permanently invisible.
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || prefersReduced) {
    showAll();
    return;
  }

  // Remaining (not yet revealed) targets. Shrinks as elements animate in so
  // the scroll fallback below gets cheaper over time and stops entirely.
  const pending = new Set(targets);

  const reveal = (el) => {
    el.classList.add('is-in');
    observer.unobserve(el);
    pending.delete(el);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) reveal(entry.target);
    },
    // Fires slightly before the element is fully in view so the motion reads as
    // "already settling" by the time the user's eye reaches it.
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  targets.forEach((el) => observer.observe(el));

  /**
   * IMPORTANT — do not remove this fallback.
   *
   * IntersectionObserver only reports when the intersection ratio *changes*.
   * A fast scroll (anchor jump, End/Home key, trackpad fling) can move an
   * element from below the viewport to above it between two frames: the ratio
   * goes 0 -> 0, no callback fires, and the element stays invisible forever.
   * Verified: without this, jumping the page in ~1200px steps left 18 of 44
   * elements permanently hidden.
   *
   * This pass sweeps anything already scrolled past and reveals it. It is
   * rAF-throttled, only iterates elements still pending, and unbinds itself
   * once everything has been revealed.
   */
  let ticking = false;
  const sweep = () => {
    ticking = false;
    for (const el of pending) {
      if (el.getBoundingClientRect().top < window.innerHeight) reveal(el);
    }
    if (!pending.size) {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    }
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(sweep);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  window.addEventListener('load', sweep);
  sweep(); // covers deep links that land mid-page
})();
