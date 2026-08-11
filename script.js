// Mondol Group — shared interactivity
// Written defensively: a failure in any one feature must never hide page content.
// `.reveal` elements are visible by CSS default; this script only *enhances*
// them with a smooth entrance animation when it can.

(function () {
  try {
    document.documentElement.classList.add('js-ready');
  } catch (e) { /* no-op — content remains visible via CSS default */ }
})();

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Mobile nav toggle ----------
  try {
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('open');
        toggle.setAttribute('aria-expanded', links.classList.contains('open'));
      });
      links.querySelectorAll('a').forEach(a =>
        a.addEventListener('click', () => links.classList.remove('open'))
      );
    }
  } catch (e) { console.error('[nav-toggle]', e); }

  // ---------- Active nav link ----------
  try {
    const current = (location.pathname.split('/').pop() || 'index.html');
    document.querySelectorAll('.nav-links a').forEach(a => {
      const href = a.getAttribute('href');
      if (href === current || (current === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });
  } catch (e) { console.error('[active-link]', e); }

  // ---------- Smooth staggered reveal-on-scroll ----------
  try {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));

    // Stagger elements that share a direct parent, capped so long pages
    // don't end up with multi-second delays.
    const groups = new Map();
    revealEls.forEach(el => {
      const parent = el.parentElement;
      if (!groups.has(parent)) groups.set(parent, []);
      groups.get(parent).push(el);
    });
    groups.forEach(group => {
      group.forEach((el, i) => {
        const delay = Math.min(i, 5) * 0.08;
        el.style.setProperty('--reveal-delay', delay + 's');
      });
    });

    const revealNow = (el) => el.classList.add('in');

    if ('IntersectionObserver' in window && revealEls.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            revealNow(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(el => io.observe(el));

      // Safety net: if anything is still hidden after 2.5s (observer
      // mis-fire, zero-height container, etc.), reveal it anyway.
      window.setTimeout(() => {
        revealEls.forEach(el => { if (!el.classList.contains('in')) revealNow(el); });
      }, 2500);
    } else {
      revealEls.forEach(revealNow);
    }
  } catch (e) {
    console.error('[reveal]', e);
    // Absolute fallback — guarantee visibility no matter what broke above.
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  }

  // ---------- Animated counters ----------
  try {
    const counters = document.querySelectorAll('[data-count]');
    const animateCounter = (el) => {
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const decimals = el.getAttribute('data-decimals') ? parseInt(el.getAttribute('data-decimals'), 10) : 0;
      const duration = 1200;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (counters.length) {
      if ('IntersectionObserver' in window) {
        const ioc = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              ioc.unobserve(entry.target);
            }
          });
        }, { threshold: 0.4 });
        counters.forEach(el => ioc.observe(el));
        // Safety net for counters too.
        window.setTimeout(() => {
          counters.forEach(el => {
            if (el.textContent.trim() === '0') animateCounter(el);
          });
        }, 2500);
      } else {
        counters.forEach(animateCounter);
      }
    }
  } catch (e) { console.error('[counters]', e); }

  // ---------- Smooth same-page anchor scrolling (header offset aware) ----------
  try {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (evt) => {
        const id = a.getAttribute('href').slice(1);
        if (!id) return;
        const target = document.getElementById(id);
        if (!target) return;
        evt.preventDefault();
        const header = document.querySelector('.site-header');
        const offset = header ? header.offsetHeight + 12 : 0;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  } catch (e) { console.error('[anchor-scroll]', e); }

});
