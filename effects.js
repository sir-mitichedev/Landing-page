/* ============================================================
   Nexora IT — scroll effects & gentle motion
   Vanilla JS, no libraries. Everything is opt-in through
   data-reveal attributes and degrades gracefully without JS.
   ============================================================ */

(function () {
  'use strict';

  window.__nexoraEffectsLoaded = true;

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var supportsObserver = 'IntersectionObserver' in window;

  /* ----------------------------------------------------------
     1. Scroll reveal
     Elements with [data-reveal] fade up once, the first time
     they enter the viewport. [data-reveal-delay] staggers groups.
     ---------------------------------------------------------- */
  var revealElements = document.querySelectorAll('[data-reveal]');

  revealElements.forEach(function (el) {
    var delay = el.getAttribute('data-reveal-delay');
    if (delay) {
      el.style.setProperty('--reveal-delay', delay + 'ms');
    }
  });

  if (prefersReducedMotion || !supportsObserver) {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ----------------------------------------------------------
     2. Stat counters
     Numbers tick up once when the stats row becomes visible.
     "10+", "120" and "2h" keep their suffix.
     ---------------------------------------------------------- */
  var counters = document.querySelectorAll('.stat-number');

  function animateCounter(el) {
    var original = el.textContent.trim();
    var parts = original.match(/^(\d+)(.*)$/);
    if (!parts) return;

    var target = parseInt(parts[1], 10);
    var suffix = parts[2];
    if (!target) return;

    var duration = 1200;
    var start = null;

    function tick(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;

      if (progress < 1) {
        window.requestAnimationFrame(tick);
      } else {
        el.textContent = target + suffix;
      }
    }

    el.textContent = '0' + suffix;
    window.requestAnimationFrame(tick);
  }

  if (!prefersReducedMotion && supportsObserver) {
    var counterObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.6 });

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  /* ----------------------------------------------------------
     3. Active navigation link
     The header link for the section currently being read gets
     a quiet underline. Links without a matching section (e.g.
     Contact) are ignored.
     ---------------------------------------------------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links .link'));
  var sectionLinks = navLinks.filter(function (link) {
    var href = link.getAttribute('href') || '';
    return href.length > 1 && href.charAt(0) === '#' && document.querySelector(href);
  });

  if (sectionLinks.length) {
    var sections = sectionLinks.map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    });

    var navTicking = false;

    var updateActiveNav = function () {
      var probe = window.innerHeight / 2;
      var current = null;

      for (var i = 0; i < sections.length; i += 1) {
        var rect = sections[i].getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe) {
          current = sections[i];
          break;
        }
      }

      sectionLinks.forEach(function (link) {
        link.classList.toggle(
          'is-active',
          Boolean(current) && link.getAttribute('href') === '#' + current.id
        );
      });
    };

    var requestNavUpdate = function () {
      if (navTicking) return;
      navTicking = true;
      window.requestAnimationFrame(function () {
        updateActiveNav();
        navTicking = false;
      });
    };

    window.addEventListener('scroll', requestNavUpdate, { passive: true });
    window.addEventListener('resize', requestNavUpdate);
    updateActiveNav();
  }

  /* ----------------------------------------------------------
     4. Mobile menu
     The header collapses below 900px. The toggle opens a flat
     cream panel with the same links and CTA.
     ---------------------------------------------------------- */
  var header = document.querySelector('.site-header');
  var menuToggle = header ? header.querySelector('.menu-toggle') : null;
  var primaryNav = document.getElementById('primary-nav');

  if (header && menuToggle && primaryNav) {
    var closeMenu = function () {
      header.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
    };

    menuToggle.addEventListener('click', function () {
      var isOpen = header.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    primaryNav.addEventListener('click', function (event) {
      if (event.target.closest('a, button')) {
        closeMenu();
      }
    });

    document.addEventListener('click', function (event) {
      if (header.classList.contains('menu-open') && !header.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('menu-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) {
        closeMenu();
      }
    });
  }
})();
