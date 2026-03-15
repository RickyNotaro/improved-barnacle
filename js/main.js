(function () {
  'use strict';

  // --- Theme Toggle ---
  var toggle = document.getElementById('theme-toggle');
  var html = document.documentElement;

  toggle.addEventListener('click', function () {
    var current = html.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // --- Mobile Navigation ---
  var hamburger = document.getElementById('nav-hamburger');
  var navList = document.getElementById('nav-list');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    navList.classList.toggle('open');
  });

  // Close mobile nav when a link is clicked
  navList.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      navList.classList.remove('open');
    });
  });

  // --- Header Shadow on Scroll ---
  var header = document.getElementById('header');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  // --- Scroll Reveal ---
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveals = document.querySelectorAll('.reveal');

  if (prefersReducedMotion) {
    reveals.forEach(function (el) {
      el.classList.add('revealed');
    });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  // --- Active Nav Link ---
  var sections = document.querySelectorAll('main .section, .hero');
  var navLinks = document.querySelectorAll('.nav__link');

  var navObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var id = entry.target.getAttribute('id');
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, {
    rootMargin: '-' + (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 64) + 'px 0px -40% 0px',
    threshold: 0
  });

  sections.forEach(function (section) {
    navObserver.observe(section);
  });

})();
