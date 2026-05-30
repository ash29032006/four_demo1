/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FOUR CAFE — SCROLL ANIMATIONS
   GSAP ScrollTrigger orchestration for all sections
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

(function() {
  'use strict';

  // Check reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  gsap.registerPlugin(ScrollTrigger);

  // Wait for preloader to finish (or start immediately if no preloader)
  function init() {
    initRevealAnimations();
    initManifesto();
    initBrandRules();
    initRooms();
    initCuisine();
    initDrops();
    initMembership();
    initLocation();
    initParallaxEffects();
  }

  if (document.body.classList.contains('loading')) {
    window.addEventListener('preloaderComplete', function() {
      // Small delay for DOM reflow
      setTimeout(init, 100);
    });
  } else {
    init();
  }

  // ━━━ GENERIC REVEAL ANIMATIONS ━━━
  function initRevealAnimations() {
    // Other reveals can go here if needed
  }

  // ━━━ MANIFESTO — SCROLL THEATER ━━━
  function initManifesto() {
    const section = document.getElementById('manifesto');
    if (!section) return;

    // Create a scroll-driven timeline mapped to the 600vh height
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5,
        pin: false // using CSS sticky instead
      }
    });

    const L1 = document.getElementById('m-line-1');
    const L2_chars = document.querySelectorAll('#m-line-2 .m-char');
    const L3_words = document.querySelectorAll('#m-line-3 .m-word');
    const L4_text = document.querySelector('.manifesto__line-4-text');
    const L4_rule = document.getElementById('m-line-4-rule');
    const L5_cols = document.querySelectorAll('#m-line-5 .m-col');
    const L6 = document.getElementById('m-line-6');
    const L7_top = document.querySelector('.m-line-7-top');
    const L7_bottom = document.querySelector('.m-line-7-bottom');
    const flash = document.getElementById('manifesto-flash');

    // Each segment is roughly 14% of the scroll (1/7th).
    // Using an arbitrary 0-100 scale for GSAP timeline positioning

    // ── LINE 1: 0–14% ──
    tl.to(L1, { opacity: 1, y: 0, duration: 4, ease: 'power2.out' }, 0)
      .to(L1, { opacity: 0, duration: 2 }, 12);

    // ── LINE 2: 14–28% ──
    tl.to(L2_chars, {
      y: '0%',
      stagger: 0.5,
      duration: 6,
      ease: 'power3.out'
    }, 14)
    .to(L2_chars, { opacity: 0, duration: 2 }, 26);

    // ── LINE 3: 28–42% ──
    tl.to(L3_words, {
      opacity: 1,
      stagger: 1,
      duration: 2
    }, 28)
    .to(L3_words, { opacity: 0, duration: 2 }, 40);

    // ── LINE 4: 42–56% ──
    tl.to(L4_text, {
      opacity: 1,
      scale: 1,
      duration: 5,
      ease: 'power2.out'
    }, 42)
    .to(L4_rule, {
      clipPath: 'inset(0 0% 0 0)',
      duration: 4,
      ease: 'power2.inOut'
    }, 42)
    .to([L4_text, L4_rule], { opacity: 0, duration: 2 }, 54);

    // ── LINE 5: 56–70% ──
    tl.to(L5_cols, {
      opacity: 1,
      y: 0,
      stagger: 1,
      duration: 4,
      ease: 'power2.out'
    }, 56)
    .to(L5_cols, { opacity: 0, duration: 2 }, 68);

    // ── LINE 6: 70–85% ──
    tl.to(flash, { opacity: 1, duration: 0.1 }, 70)
      .to(flash, { opacity: 0, duration: 0.4 }, 70.1)
      .to(L6, {
        opacity: 1,
        letterSpacing: '0.12em',
        duration: 10,
        ease: 'power1.out'
      }, 70.1)
      .to(L6, { opacity: 0, duration: 2 }, 83);

    // ── LINE 7: 85–100% ──
    tl.to(L7_top, { opacity: 1, duration: 3 }, 85)
      .to(L7_bottom, { opacity: 1, duration: 3 }, 90)
      .to([L7_top, L7_bottom], { opacity: 0, duration: 3 }, 97);
  }

  // ━━━ BRAND RULES — SCROLL DRAW-IN ━━━
  function initBrandRules() {
    const allRules = gsap.utils.toArray('.brand-rules:not(.manifesto__rules)');

    allRules.forEach(function(group) {
      const lines = group.querySelectorAll('.brand-rules__line');

      ScrollTrigger.create({
        trigger: group,
        start: 'top 85%',
        once: true,
        onEnter: function() {
          lines.forEach(function(line, i) {
            gsap.to(line, {
              clipPath: 'inset(0 0% 0 0)',
              duration: 0.7,
              delay: i * 0.1,
              ease: 'power3.inOut'
            });
          });
        }
      });
    });
  }

  // ━━━ ROOMS — HORIZONTAL SCROLL THEATER ━━━
  function initRooms() {
    const section = document.getElementById('rooms');
    const track = document.getElementById('rooms-track');
    const panels = gsap.utils.toArray('.room-panel');
    const progressFill = document.getElementById('rooms-progress');
    
    if (!section || !track || panels.length === 0) return;

    // Horizontal scroll timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => "+=" + (track.scrollWidth - window.innerWidth),
        scrub: 1,
        pin: '#rooms-pin',
        snap: {
          snapTo: 1 / (panels.length - 1),
          duration: { min: 0.2, max: 0.6 },
          ease: "power1.inOut"
        }
      }
    });

    // Move track to the left
    tl.to(track, {
      xPercent: -100 * (panels.length - 1) / panels.length,
      ease: "none"
    }, 0);

    // Progress bar fill
    tl.to(progressFill, {
      height: '100%',
      ease: "none"
    }, 0);

    // Panel entry animations
    panels.forEach((panel, i) => {
      const bg = panel.querySelector('.room-panel__bg');
      const content = panel.querySelector('.room-panel__content');
      
      if (i === 0) {
        // First panel animates in as section enters
        gsap.to(bg, { scale: 1, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: section, start: 'top 60%' } });
        gsap.to(content, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 60%' } });
      } else {
        // Subsequent panels animate in as they scroll into view horizontally
        gsap.to(bg, {
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: tl,
            start: "left 75%",
            toggleActions: "play none none reverse"
          }
        });

        gsap.to(content, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: tl,
            start: "left 75%",
            toggleActions: "play none none reverse"
          }
        });
      }
    });
  }

  // ━━━ CUISINE — EDITORIAL REVEALS ━━━
  function initCuisine() {
    const section = document.getElementById('cuisine');
    if (!section) return;

    // Opening Statement
    const openTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: '.cuisine__opening',
        start: 'top 80%',
        once: true
      }
    });

    openTimeline
      .to('#c-open-1', { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
      .to('#c-open-rule', { clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'power2.inOut' }, 0.2)
      .to('#c-open-2', { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0.4);

    // Editorial Grid
    const gridTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: '.cuisine__grid',
        start: 'top 75%',
        once: true
      }
    });

    gridTimeline
      .to('#c-col-1 .cuisine__img', { scale: 1, duration: 1, ease: 'power2.out' }, 0)
      .to('#c-col-2', { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 0.2)
      .to('#c-col-3', { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0.2)
      .to('#c-col-3 .cuisine__img', { scale: 1, duration: 1, ease: 'power2.out' }, 0.2);

    // Menu Teaser
    const teaserTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: '.cuisine__teaser',
        start: 'top 85%',
        once: true
      }
    });

    teaserTimeline
      .to('#c-teaser-1', { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
      .to('#c-teaser-2', { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0.2)
      .from('#c-teaser-cta', { opacity: 0, duration: 0.6 }, 0.6);
  }

  // ━━━ DROPS — STAGGERED GRID REVEAL ━━━
  function initDrops() {
    const section = document.getElementById('drops');
    if (!section) return;

    // Grid Stagger
    const cards = gsap.utils.toArray('.d-card');
    if (cards.length > 0) {
      gsap.from(cards, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.drops__grid',
          start: 'top 80%',
          once: true
        }
      });
    }

    // CTA Reveal
    const ctaText = gsap.utils.toArray('.d-cta-text');
    if (ctaText.length > 0) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.drops__cta-wrap',
          start: 'top 85%',
          once: true
        }
      });
      tl.to(ctaText, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.3,
        ease: 'power3.out'
      }).from('.d-cta-btn', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power3.out'
      }, "-=0.4");
    }
  }

  // ━━━ MEMBERSHIP — TIER CARDS ━━━
  function initMembership() {
    const section = document.getElementById('membership');
    if (!section) return;

    // Header
    gsap.utils.toArray(section.querySelectorAll('.membership__header .reveal')).forEach(function(el, i) {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section.querySelector('.membership__header'),
          start: 'top 80%',
          once: true
        }
      });
    });

    // Tier cards
    gsap.utils.toArray('.tier-card').forEach(function(card, i) {
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section.querySelector('.membership__tiers'),
          start: 'top 80%',
          once: true
        }
      });
    });
  }

  // ━━━ LOCATION ━━━
  function initLocation() {
    const section = document.getElementById('location');
    if (!section) return;

    gsap.utils.toArray(section.querySelectorAll('.reveal')).forEach(function(el, i) {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true
        }
      });
    });
  }

  // ━━━ GENERAL PARALLAX ━━━
  function initParallaxEffects() {
    // Pour section content
    const pourContent = document.querySelector('.pour__content');
    if (pourContent) {
      gsap.utils.toArray(pourContent.querySelectorAll('.reveal')).forEach(function(el, i) {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: pourContent,
            start: 'top 80%',
            once: true
          }
        });
      });
    }

    // Star dividers — subtle rotation on scroll
    gsap.utils.toArray('.brand-star').forEach(function(star) {
      gsap.to(star, {
        rotation: 180,
        ease: 'none',
        scrollTrigger: {
          trigger: star,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2
        }
      });
    });

    // Footer reveal
    const footer = document.getElementById('footer');
    if (footer) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footer,
          start: 'top 85%',
          once: true
        }
      });
      tl.to('.f-anim', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out'
      }).to('.f-anim-final', {
        opacity: 1,
        duration: 1,
        ease: 'power2.out'
      }, "+=0.4");
    }
  }
})();
