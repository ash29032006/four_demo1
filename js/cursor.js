/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FOUR CAFE — CUSTOM CURSOR
   Ownitt-style circle cursor with hover scaling
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

(function() {
  'use strict';

  const cursor = document.getElementById('cursor');
  if (!cursor) return;

  // Check for touch device
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouchDevice) {
    cursor.style.display = 'none';
    return;
  }

  // Use GSAP quickTo for smooth trailing
  const xTo = gsap.quickTo(cursor, 'left', { duration: 0.5, ease: 'power3.out' });
  const yTo = gsap.quickTo(cursor, 'top', { duration: 0.5, ease: 'power3.out' });

  // Track mouse
  document.addEventListener('mousemove', function(e) {
    xTo(e.clientX);
    yTo(e.clientY);
  });

  // Hover targets
  const hoverTargets = 'a, button, .room-card, .drop-card, .tier-card__cta, .nav__link, .location__cta';

  document.addEventListener('mouseover', function(e) {
    if (e.target.closest(hoverTargets)) {
      cursor.classList.add('hover');
    }
  });

  document.addEventListener('mouseout', function(e) {
    if (e.target.closest(hoverTargets)) {
      cursor.classList.remove('hover');
    }
  });

  // Hide when leaving window
  document.addEventListener('mouseleave', function() {
    gsap.to(cursor, { opacity: 0, duration: 0.3 });
  });

  document.addEventListener('mouseenter', function() {
    gsap.to(cursor, { opacity: 1, duration: 0.3 });
  });
})();
