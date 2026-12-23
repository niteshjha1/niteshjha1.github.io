/* ==========================================================================
   Nitesh Kumar Jha — Portfolio Interactions
   ========================================================================== */
(function () {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const iconMoon = document.getElementById('icon-moon');
  const iconSun = document.getElementById('icon-sun');

  function syncThemeIcons() {
    const isDark = root.getAttribute('data-theme') === 'dark';
    if (iconMoon && iconSun) {
      iconMoon.hidden = isDark;
      iconSun.hidden = !isDark;
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }

  syncThemeIcons();

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      if (next === 'dark') {
        root.setAttribute('data-theme', 'dark');
      } else {
        root.removeAttribute('data-theme');
      }
      localStorage.setItem('nkj-theme', next);
      syncThemeIcons();
    });
  }

  // Mobile Menu Drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mobileNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // Experience Domain Filters
  const filterButtons = document.querySelectorAll('.filter-btn');
  const roleCards = document.querySelectorAll('.role-card');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach(function (b) {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      roleCards.forEach(function (card) {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.hidden = !show;
        if (show) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  // Print / Save CV
  const printBtn = document.getElementById('print-cv-btn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

  // Copy Email Address
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  const email = 'niteshjha1@gmail.com';

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      function showCopied() {
        const original = copyBtn.textContent;
        copyBtn.textContent = 'Copied to Clipboard';
        if (copyStatus) copyStatus.textContent = 'Copied!';
        setTimeout(function () {
          copyBtn.textContent = original;
          if (copyStatus) copyStatus.textContent = '';
        }, 2200);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showCopied).catch(showCopied);
      } else {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        showCopied();
      }
    });
  }

  // Scroll Reveal (reveals visible & passed elements immediately so fast scrolls/anchor jumps never leave gaps)
  const revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function revealInView() {
    const triggerBottom = window.innerHeight + 120;
    revealItems.forEach(function (el) {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom) {
        el.classList.add('is-visible');
      }
    });
  }

  // Active Navigation Highlighting (strictly single active link)
  const sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]')).filter(function (s) {
    return s.id !== 'top';
  });
  const navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));

  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let currentId = '';

    for (let i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= scrollPos) {
        currentId = sections[i].id;
      }
    }

    // If scrolled near bottom of page, highlight Contact
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40 && sections.length) {
      currentId = sections[sections.length - 1].id;
    }

    navLinks.forEach(function (link) {
      link.classList.toggle('active', currentId !== '' && link.getAttribute('href') === '#' + currentId);
    });
  }

  let ticking = false;
  function onScrollOrResize() {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        revealInView();
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });
  window.addEventListener('hashchange', function () {
    setTimeout(onScrollOrResize, 60);
  });

  // Initial pass
  revealInView();
  updateActiveNav();

  // Dynamic footer year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
