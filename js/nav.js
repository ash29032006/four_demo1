/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FOUR CAFE — NAVIGATION
   Fixed nav with scroll behavior + smooth scroll
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

(function() {
  'use strict';

  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav__link');
  const menuBtn = document.getElementById('nav-menu-btn');

  if (!nav) return;

  // ── Scroll-based nav background ──
  function updateNav() {
    const scrollY = window.scrollY;
    if (scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // ── Smooth scroll to sections ──
  navLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offset = nav.offsetHeight;
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // ── Mobile menu toggle ──
  if (menuBtn) {
    let isOpen = false;
    const navLinksContainer = document.getElementById('nav-links');

    menuBtn.addEventListener('click', function() {
      isOpen = !isOpen;
      const spans = menuBtn.querySelectorAll('span');

      if (isOpen) {
        navLinksContainer.style.display = 'flex';
        navLinksContainer.style.position = 'fixed';
        navLinksContainer.style.inset = '0';
        navLinksContainer.style.flexDirection = 'column';
        navLinksContainer.style.alignItems = 'center';
        navLinksContainer.style.justifyContent = 'center';
        navLinksContainer.style.backgroundColor = '#0A0A0A';
        navLinksContainer.style.zIndex = '999';
        navLinksContainer.style.gap = '32px';

        // Make links large serif on mobile
        navLinksContainer.querySelectorAll('.nav__link').forEach(function(l) {
          l.style.fontFamily = 'var(--font-display)';
          l.style.fontSize = '40px';
          l.style.letterSpacing = 'normal';
          l.style.textTransform = 'none';
        });

        // Animate links in
        gsap.fromTo(navLinksContainer.querySelectorAll('.nav__link'), {
          y: 20,
          opacity: 0
        }, {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.5,
          ease: 'power3.out'
        });

        // Hamburger → X
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        closeMenu(navLinksContainer, spans);
      }
    });

    // Close on link click
    navLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        if (isOpen) {
          isOpen = false;
          const spans = menuBtn.querySelectorAll('span');
          closeMenu(document.getElementById('nav-links'), spans);
        }
      });
    });

    function closeMenu(container, spans) {
      container.removeAttribute('style');
      container.querySelectorAll('.nav__link').forEach(function(l) {
        l.removeAttribute('style');
      });
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  }

  // ── GSAP On Load Stagger ──
  function initNavAnimations() {
    gsap.fromTo(navLinks, {
      opacity: 0,
      y: -10
    }, {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power3.out'
    });
  }

  if (document.body.classList.contains('loading')) {
    window.addEventListener('preloaderComplete', initNavAnimations);
  } else {
    initNavAnimations();
  }
})();
