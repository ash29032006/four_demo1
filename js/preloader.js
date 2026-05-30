/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FOUR CAFE — PRELOADER
   Exact sequence: ≡ rules → FOUR → CAFE → hold → fade out
   3 seconds total, GSAP timeline
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

(function() {
  'use strict';

  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  // Check reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    gsap.set(preloader, { display: 'none' });
    document.body.classList.remove('loading');
    window.dispatchEvent(new CustomEvent('preloaderComplete'));
    sessionStorage.setItem('four_visited', 'true');
    return;
  }

  // Elements
  const rule1    = document.getElementById('preloader-rule-1');
  const rule2    = document.getElementById('preloader-rule-2');
  const rule3    = document.getElementById('preloader-rule-3');
  const wordmark = document.getElementById('preloader-four');
  const cafe     = document.getElementById('preloader-cafe');
  const logoGroup = preloader.querySelector('.preloader__logo-group');

  // Session skip: if already visited, jump to exit
  const hasVisited = sessionStorage.getItem('four_visited');

  function onComplete() {
    gsap.set(preloader, { display: 'none' });
    document.body.classList.remove('loading');
    sessionStorage.setItem('four_visited', 'true');

    // Refresh ScrollTrigger after preloader is gone
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }

    // Dispatch event for other scripts
    window.dispatchEvent(new CustomEvent('preloaderComplete'));
  }

  if (hasVisited) {
    // Skip to the end — show logo briefly then exit
    gsap.set([rule1, rule2, rule3], { clipPath: 'inset(0 0% 0 0)' });
    gsap.set(wordmark, { opacity: 1 });
    gsap.set(cafe, { opacity: 1 });

    const skipTl = gsap.timeline({ onComplete: onComplete });

    // Quick scale-down + fade (same as 2500ms step)
    skipTl.to(logoGroup, {
      scale: 0.95,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.inOut',
      delay: 0.2
    })
    .to(preloader, {
      opacity: 0,
      duration: 0.2,
      ease: 'power2.inOut'
    });

    return;
  }

  // ━━ FULL SEQUENCE (3 seconds total) ━━
  const tl = gsap.timeline({ onComplete: onComplete });

  // 0ms → 300ms: Black screen, nothing visible
  tl.to({}, { duration: 0.3 })

  // 300ms: Rule 1 draws in — clip-path reveal, 400ms
  .to(rule1, {
    clipPath: 'inset(0 0% 0 0)',
    duration: 0.4,
    ease: 'power3.inOut'
  })

  // 700ms: Rule 2 draws in
  .to(rule2, {
    clipPath: 'inset(0 0% 0 0)',
    duration: 0.3,
    ease: 'power3.inOut'
  })

  // 1000ms: Rule 3 draws in (≡ mark now formed)
  .to(rule3, {
    clipPath: 'inset(0 0% 0 0)',
    duration: 0.3,
    ease: 'power3.inOut'
  })

  // 1300ms: "FOUR" fades in above the rules
  .to(wordmark, {
    opacity: 1,
    duration: 0.4,
    ease: 'power2.out'
  })

  // 1700ms: "CAFE" fades in below
  .to(cafe, {
    opacity: 1,
    duration: 0.3,
    ease: 'power2.out'
  })

  // 2000ms: Hold for 500ms (full logo visible)
  .to({}, { duration: 0.5 })

  // 2500ms: Logo scales to 0.95 + fades out
  .to(logoGroup, {
    scale: 0.95,
    opacity: 0,
    duration: 0.3,
    ease: 'power2.inOut'
  })

  // 2800ms: Preloader div fades out, reveal site
  .to(preloader, {
    opacity: 0,
    duration: 0.2,
    ease: 'power2.inOut'
  });

})();
