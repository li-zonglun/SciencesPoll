/**
 * SciencesPoll — Shared Floating Navigation + Beta Banner
 * Injected via JS so every page shares a single source of truth.
 */

(function () {
  'use strict';

  const pages = [
    { label: 'Polls', href: 'index.html' },
    { label: 'About & Methodology', href: 'about.html' },
    { label: 'Contact', href: 'contact.html' },
  ];

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  // Build beta banner
  const bannerHTML = `
    <div class="beta-banner" id="beta-banner">
      <span class="beta-banner__icon">🚧</span>
      Beta — This site is currently in testing and displays sample data.
    </div>
  `;

  // Build nav HTML
  const linksHTML = pages
    .map(
      (p) =>
        `<a href="${p.href}" class="nav__link${
          currentPath === p.href ? ' active' : ''
        }">${p.label}</a>`
    )
    .join('');

  const navHTML = `
    <nav class="nav" id="main-nav" role="navigation" aria-label="Main navigation">
      <div class="nav__inner">
        <a href="index.html" class="nav__logo" aria-label="SciencesPoll Home">
          <img src="logo-transparent.png" alt="SciencesPoll" class="nav__logo-img" width="120" height="42" />
        </a>
        <div class="nav__links" id="nav-links">
          ${linksHTML}
        </div>
      </div>
    </nav>
  `;

  // Insert banner + nav at top of body
  document.body.classList.add('has-beta-banner');
  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('afterbegin', bannerHTML);

  // Dynamically calculate banner height to prevent overlapping logo on mobile
  function updateBannerHeight() {
    const banner = document.getElementById('beta-banner');
    if (banner) {
      document.body.style.setProperty('--banner-height', banner.offsetHeight + 'px');
    }
  }
  updateBannerHeight();
  window.addEventListener('resize', updateBannerHeight);

  // Hamburger toggle removed per user request: links are now always visible

  // Shrink on scroll
  const nav = document.getElementById('main-nav');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        nav.classList.toggle('scrolled', window.scrollY > 40);
        ticking = false;
      });
      ticking = true;
    }
  });

  // Scroll-reveal observer
  const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');
  if (revealElements.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    revealElements.forEach((el) => observer.observe(el));
  }
})();
