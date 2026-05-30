/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FOUR CAFE — WEBGL V2 PREMIUM OVERHAUL
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

(function () {
  'use strict';

  if (typeof THREE === 'undefined' || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  const isMobile = window.innerWidth < 768;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ━━ 1. SMOOTH SCROLL (LENIS) ━━
  let lenis;
  if (typeof Lenis !== 'undefined' && !prefersReducedMotion) {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // ━━ 2. SCENE SETUP ━━
  const canvas = document.getElementById('global-webgl');
  if (!canvas) return;

  // Mobile Fallback Canvas Size
  if (isMobile) {
    canvas.style.height = '60vh';
  }

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.01, 100);
  camera.position.set(0, 1.4, 0.05);
  camera.lookAt(0, 0.68, 0);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance"
  });
  renderer.localClippingEnabled = true;
  renderer.setClearColor(0x000000, 0); // Transparent to show HTML background if any, or #000
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ━━ 3. LIGHTING (Cinematic Start) ━━
  const ambientLight = new THREE.AmbientLight(0xFAF8F5, 0.3);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xFAF8F5, 1.2);
  dirLight.position.set(2, 4, 3);
  scene.add(dirLight);

  const pointLight = new THREE.PointLight(0xB8AD9A, 0.8);
  pointLight.position.set(-2, 0, 2);
  scene.add(pointLight);

  // ━━ 4. GEOMETRY (PART 1) ━━
  const scene_group = new THREE.Group();
  scene.add(scene_group);

  const ceramicMat = new THREE.MeshStandardMaterial({
    color: 0x111111,
    roughness: 0.82,
    metalness: 0.04
  });

  // Cup Lathe
  const cupPoints = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.28, 0.02),
    new THREE.Vector2(0.26, 0.06),
    new THREE.Vector2(0.24, 0.18),
    new THREE.Vector2(0.27, 0.38),
    new THREE.Vector2(0.32, 0.58),
    new THREE.Vector2(0.34, 0.68),
    new THREE.Vector2(0.35, 0.72),
    new THREE.Vector2(0.355, 0.74),
    new THREE.Vector2(0.34, 0.76)
  ];
  const cupGeo = new THREE.LatheGeometry(cupPoints, 64);
  cupGeo.computeVertexNormals();
  const cup = new THREE.Mesh(cupGeo, ceramicMat);
  scene_group.add(cup);

  // Handle
  const handleGeo = new THREE.TorusGeometry(0.13, 0.028, 16, 24, Math.PI);
  handleGeo.computeVertexNormals();
  const handle = new THREE.Mesh(handleGeo, ceramicMat);
  handle.rotation.y = Math.PI / 2;
  handle.rotation.z = Math.PI / 2;
  handle.position.set(0.36, 0.38, 0);
  scene_group.add(handle);

  // Saucer
  const saucerPoints = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.25, 0),
    new THREE.Vector2(0.3, 0.02),
    new THREE.Vector2(0.6, 0.05),
    new THREE.Vector2(0.65, 0.08),
    new THREE.Vector2(0.64, 0.09),
    new THREE.Vector2(0.6, 0.07),
    new THREE.Vector2(0, 0.02)
  ];
  const saucerGeo = new THREE.LatheGeometry(saucerPoints, 64);
  saucerGeo.computeVertexNormals();
  const saucer = new THREE.Mesh(saucerGeo, ceramicMat);
  saucer.position.y = -0.02;
  scene_group.add(saucer);

  // Saucer Glow (Orange Coffee Effect)
  const saucerGlowLight = new THREE.PointLight(0xe8a040, 0, 0.8);
  saucerGlowLight.position.set(0, 0.05, 0);
  scene_group.add(saucerGlowLight);

  // The premium neon ring sitting perfectly on the outer plate (matching the vibe of the 2nd image)
  const plateRingGeo = new THREE.TorusGeometry(0.50, 0.004, 16, 128);
  const plateRingMat = new THREE.MeshStandardMaterial({
    color: 0xc47830,
    emissive: 0xff8833, // Premium warm coffee neon
    emissiveIntensity: 1.5,
    transparent: true,
    opacity: 0.9,
  });
  const plateRing = new THREE.Mesh(plateRingGeo, plateRingMat);
  plateRing.rotation.x = -Math.PI / 2;
  plateRing.position.y = 0.04; // Precisely matching the saucer slope at r=0.50
  saucer.add(plateRing);

  // ━━ 5. CREMA TEXTURE (PART 2) ━━
  function generateCremaTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    // Radial gradient
    const grad = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
    grad.addColorStop(0, '#1a0902');
    grad.addColorStop(0.2, '#2d1204');
    grad.addColorStop(0.4, '#6b3510');
    grad.addColorStop(0.6, '#8c4a1a');
    grad.addColorStop(0.8, '#a05820');
    grad.addColorStop(1, '#3d1a08');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Swirls
    ctx.globalAlpha = 0.18;
    ctx.strokeStyle = '#c47830';
    ctx.lineWidth = 12;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(256, 256, 120 + i * 20, i, i + Math.PI);
      ctx.stroke();
    }

    // Micro-bubbles
    ctx.globalAlpha = 0.22;
    for (let i = 0; i < 180; i++) {
      ctx.fillStyle = (i % 2 === 0) ? '#d4821a' : '#0d0503';
      const angle = Math.random() * Math.PI * 2;
      const radius = 180 + Math.random() * 60;
      ctx.beginPath();
      ctx.arc(256 + Math.cos(angle) * radius, 256 + Math.sin(angle) * radius, Math.random() * 3 + 1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Tiger stripe
    ctx.globalAlpha = 0.12;
    ctx.strokeStyle = '#e8a040';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(256, 256, 160, 0, Math.PI * 1.2);
    ctx.stroke();

    return new THREE.CanvasTexture(c);
  }

  const coffeeGeo = new THREE.CircleGeometry(0.34, 64);
  const posAttribute = coffeeGeo.attributes.position;
  // Meniscus displacement
  for (let i = 0; i < posAttribute.count; i++) {
    const x = posAttribute.getX(i);
    const y = posAttribute.getY(i);
    const distSq = x * x + y * y;
    // z is 0 originally. We displace z (which becomes y after rotation)
    const displacement = 0.008 * (distSq * 100); // Scale up distSq for visible effect
    posAttribute.setZ(i, -displacement); // -z because rotation.x = -PI/2 points z up
  }
  coffeeGeo.computeVertexNormals();

  const coffeeMat = new THREE.MeshStandardMaterial({
    map: generateCremaTexture(),
    roughness: 0.1,
    metalness: 0.1
  });
  const coffeeSurface = new THREE.Mesh(coffeeGeo, coffeeMat);
  coffeeSurface.position.y = 0.68;
  coffeeSurface.rotation.x = -Math.PI / 2;
  scene_group.add(coffeeSurface);

  // ━━ 6. LIQUID FILL MESH (PART 3) ━━
  // Replaced clipped cylinder with a dynamic rising coffeeSurface (crema cap)
  // to prevent bulging through the Lathe walls and hollow clipping artifacts.

  // ━━ 7. STEAM SHADER (PART 4) ━━
  let steamWisps = [];
  const clock = new THREE.Clock();

  if (!isMobile) {
    const steamVertexShader = `
      uniform float uTime;
      varying vec2 vUv;
      varying float vAlphaFade;
      void main() {
        vUv = uv;
        vec3 pos = position;
        // Horizontal sway
        pos.x += sin(uTime * 0.5 + pos.y * 5.0) * 0.05;
        pos.z += cos(uTime * 0.6 + pos.y * 4.0) * 0.05;
        
        // Alpha fade with Y (uv.y is 0 to 1)
        vAlphaFade = smoothstep(1.0, 0.2, uv.y) * smoothstep(0.0, 0.2, uv.y);
        
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;

    const steamFragmentShader = `
      uniform float uTime;
      varying vec2 vUv;
      varying float vAlphaFade;
      
      // Hash noise function
      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i + vec2(0.0,0.0)), hash(i + vec2(1.0,0.0)), u.x),
                   mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x), u.y);
      }
      
      void main() {
        vec2 scrolledUV = vUv + vec2(0.0, -uTime * 0.12);
        float n = noise(scrolledUV * 4.0) * 0.5 + noise(scrolledUV * 8.0) * 0.25;
        
        // Radial falloff from center
        float dist = distance(vUv, vec2(0.5, 0.5));
        float radial = smoothstep(0.5, 0.2, dist);
        
        float alpha = n * radial * vAlphaFade * 0.4;
        
        gl_FragColor = vec4(0.96, 0.94, 0.91, alpha); // #F5F0E8
      }
    `;

    const steamGeo = new THREE.PlaneGeometry(0.18, 0.55, 8, 16);

    for (let i = 0; i < 4; i++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: steamVertexShader,
        fragmentShader: steamFragmentShader,
        uniforms: { uTime: { value: 0 } },
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.NormalBlending
      });
      const wisp = new THREE.Mesh(steamGeo, mat);
      wisp.position.set(
        (Math.random() - 0.5) * 0.1,
        0.82 + Math.random() * 0.8,
        (Math.random() - 0.5) * 0.1
      );
      wisp.rotation.y = Math.random() * Math.PI;
      scene_group.add(wisp);
      steamWisps.push(wisp);
    }
  } else {
    // Mobile basic points steam
    const mobileSteamGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(30 * 3);
    for (let i = 0; i < 30; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.1;
      pos[i * 3 + 1] = 0.82 + Math.random() * 0.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
    }
    mobileSteamGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mobileSteamMat = new THREE.PointsMaterial({ color: 0xF5F0E8, size: 0.05, transparent: true, opacity: 0.3 });
    const mobileSteam = new THREE.Points(mobileSteamGeo, mobileSteamMat);
    scene_group.add(mobileSteam);
  }

  // Splash Particles (Act 4)
  const splashGeo = new THREE.BufferGeometry();
  const splashPos = new Float32Array(120 * 3);
  const splashVel = [];
  for (let i = 0; i < 120; i++) {
    splashPos[i * 3] = 0; splashPos[i * 3 + 1] = -100; splashPos[i * 3 + 2] = 0; // hidden initially
    splashVel.push({
      x: (Math.random() - 0.5) * 0.02,
      y: 0.02 + Math.random() * 0.04,
      z: (Math.random() - 0.5) * 0.02
    });
  }
  splashGeo.setAttribute('position', new THREE.BufferAttribute(splashPos, 3));
  const splashMat = new THREE.PointsMaterial({ color: 0x3d1a08, size: 0.02 });
  const splashParticles = new THREE.Points(splashGeo, splashMat);
  scene_group.add(splashParticles);
  let splashActive = false;
  let splashLife = 0;

  function fireSplash(currentY) {
    splashActive = true;
    splashLife = 1.0;
    for (let i = 0; i < 120; i++) {
      splashPos[i * 3] = (Math.random() - 0.5) * 0.1;
      splashPos[i * 3 + 1] = currentY;
      splashPos[i * 3 + 2] = (Math.random() - 0.5) * 0.1;

      splashVel[i].x = (Math.random() - 0.5) * 0.03;
      splashVel[i].y = 0.02 + Math.random() * 0.03;
      splashVel[i].z = (Math.random() - 0.5) * 0.03;
    }
    splashMat.opacity = 1.0;
    splashMat.transparent = true;
  }

  // ━━ 8. CINEMATIC SCROLL TIMELINE (PART 5) ━━
  let globalProgress = 0;

  if (!isMobile) {
    const heroSec = document.getElementById('hero');
    const manifestoSec = document.getElementById('manifesto');
    const pourSec = document.getElementById('pour');
    const roomsSec = document.getElementById('rooms');
    const dropsSec = document.getElementById('drops');

    // ACT 2: HERO SPIRAL REVEAL
    if (heroSec) {
      const hudHero = document.getElementById('hud-hero');
      ScrollTrigger.create({
        trigger: heroSec,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          const pAct = self.progress;
          globalProgress = pAct * 0.2; // roughly map to start for idle spin
          camera.position.x = Math.sin(pAct * Math.PI * 0.6) * 0.8 * pAct;
          camera.position.y = 1.4 - (pAct * 0.9);
          camera.position.z = 0.05 + (pAct * 1.8);
          camera.fov = 35 + (pAct * 15);
          camera.updateProjectionMatrix();
          camera.lookAt(0, 0.68 - (pAct * 0.38), 0);

          if (hudHero) {
            hudHero.style.opacity = pAct < 0.2 ? pAct * 5 : (1 - pAct) * 1.25; // fade in fast, fade out slow
          }
        }
      });
    }

    // ACT 3: MANIFESTO SILHOUETTE
    if (manifestoSec) {
      ScrollTrigger.create({
        trigger: manifestoSec,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          const pAct = self.progress;
          scene_group.rotation.y = pAct * Math.PI * 0.6;
          dirLight.intensity = 1.2 - (pAct * 0.7);
          ambientLight.intensity = 0.3 - (pAct * 0.18);
          camera.position.y = 0.5 - (pAct * 0.25);
          camera.lookAt(0, 0.3, 0);
        }
      });
    }

    // ACT 4: THE POUR (PREMIUM SLOW MOTION)
    if (pourSec) {
      const hudPour = document.getElementById('hud-pour');
      const hp1 = document.getElementById('hud-pour-1');
      const hp2 = document.getElementById('hud-pour-2');
      const hp3 = document.getElementById('hud-pour-3');

      // Pin the pour section massively so the user watches the whole pour in ultra slow motion
      ScrollTrigger.create({
        trigger: pourSec,
        start: "top top",
        end: "+=400%", // Extends the scroll heavily for a luxurious, deliberate pace
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const pAct = self.progress;
          coffeeSurface.visible = true;

          // Animate the liquid rising from the bottom to the top (y: 0.05 to 0.68)
          const currentY = 0.05 + (pAct * 0.63);
          coffeeSurface.position.y = currentY;

          // Calculate exact inner radius of the cup at currentY to perfectly fit
          // Inner profile approximates: r = 0.22 + (y - 0.18)^2 * 0.5
          const r = 0.22 + Math.pow(currentY - 0.18, 2) * 0.5;
          coffeeSurface.scale.setScalar(r / 0.34); // Base geometry radius is 0.34

          if (pAct > 0.5 && pAct < 0.6 && !splashActive) {
            fireSplash(currentY);
          }
          if (pAct >= 0.6) splashActive = false;

          dirLight.intensity = 0.5 + (pAct * 0.7);
          ambientLight.intensity = 0.12 + (pAct * 0.18);

          // Orange coffee reflection effect
          saucerGlowLight.intensity = 0.5 + Math.pow(pAct, 2) * 3.5;

          // Plate neon ring smoothly pulsing, never vanishing
          plateRingMat.emissiveIntensity = 1.5 + Math.pow(pAct, 1.5) * 1.5;
          plateRingMat.opacity = 0.9 + (pAct * 0.1);

          // Cinematic camera pan UP to look DOWN into the cup so the pour is visible
          camera.position.y = 0.25 + (pAct * 0.6); // rises to 0.85
          camera.position.z = 1.49 - (pAct * 0.4); // slightly move in over the cup
          camera.lookAt(0, 0.3 + (pAct * 0.38), 0);

          // HUD Extraction metrics sequence
          if (hudPour) {
            hudPour.style.opacity = (pAct > 0.1 && pAct < 0.9) ? 1 : 0;
            if (hp1) { hp1.style.opacity = pAct > 0.2 ? Math.min((pAct - 0.2) * 5, 1) : 0; hp1.style.transform = `translateY(${Math.max(10 - (pAct - 0.2) * 50, 0)}px)`; }
            if (hp2) { hp2.style.opacity = pAct > 0.4 ? Math.min((pAct - 0.4) * 5, 1) : 0; hp2.style.transform = `translateY(${Math.max(10 - (pAct - 0.4) * 50, 0)}px)`; }
            if (hp3) { hp3.style.opacity = pAct > 0.6 ? Math.min((pAct - 0.6) * 5, 1) : 0; hp3.style.transform = `translateY(${Math.max(10 - (pAct - 0.6) * 50, 0)}px)`; }
          }
        }
      });
    }

    // ACT 5: ROOMS EXIT
    if (roomsSec) {
      ScrollTrigger.create({
        trigger: roomsSec,
        start: "top bottom",
        end: "top top",
        scrub: 1,
        onUpdate: (self) => {
          const pAct = self.progress;
          scene_group.position.x = pAct * -3.5;
          renderer.domElement.style.opacity = 1 - (pAct * 0.9);
        }
      });
    }

    // ACT 5b: DROPS SNAP BACK
    if (dropsSec) {
      ScrollTrigger.create({
        trigger: dropsSec,
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          const pAct = self.progress;
          scene_group.position.x = -3.5 + (pAct * 2.5);
          scene_group.rotation.y = (Math.PI * 0.6) + (pAct * Math.PI * 0.5);
          camera.fov = 50 - (pAct * 8);
          camera.updateProjectionMatrix();
          renderer.domElement.style.opacity = pAct * 0.95;
        }
      });
    }
  } else {
    // Mobile static setup
    scene_group.rotation.x = 0.2;
    scene_group.rotation.y = 25 * (Math.PI / 180);
    camera.position.set(0, 0.8, 1.8);
    camera.lookAt(0, 0.3, 0);
    coffeeSurface.visible = true;
    coffeeSurface.position.y = 0.68;
    coffeeSurface.scale.setScalar(1);
  }

  // ━━ DOM OVERLAYS ANIMATION (PART 6) ━━
  const titleOverlay = document.getElementById('overlay-title');
  const manifestoOverlay = document.getElementById('overlay-manifesto');
  const pourOverlay = document.getElementById('overlay-pour');

  setTimeout(() => {
    if (titleOverlay) {
      titleOverlay.style.transition = "opacity 1s ease";
      titleOverlay.style.opacity = 1;
    }
  }, 600);

  const manifestoSec = document.getElementById('manifesto');
  if (manifestoSec && manifestoOverlay) {
    ScrollTrigger.create({
      trigger: manifestoSec,
      start: "top center",
      end: "bottom center",
      scrub: 1,
      onUpdate: (self) => {
        manifestoOverlay.style.opacity = Math.sin(self.progress * Math.PI);
      }
    });
  }

  const pourSec2 = document.getElementById('pour');
  if (pourSec2 && pourOverlay) {
    ScrollTrigger.create({
      trigger: pourSec2,
      start: "top top",
      end: "+=150%",
      scrub: 1,
      onUpdate: (self) => {
        // Fade text in at the end of the pour
        if (self.progress > 0.7) {
          pourOverlay.style.opacity = Math.sin(((self.progress - 0.7) / 0.3) * Math.PI);
        } else {
          pourOverlay.style.opacity = 0;
        }
      }
    });
  }


  // ━━ 9. RENDER LOOP ━━
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Crema Swirl Spin (Act 1 idle spin)
    if (globalProgress < 0.05 && !prefersReducedMotion) {
      coffeeSurface.rotation.z = -t * (Math.PI * 2 / 14); // 14s spin
    }

    // Steam Wisps
    if (!isMobile) {
      steamWisps.forEach(wisp => {
        wisp.position.y += 0.0015;
        if (wisp.position.y > 1.6) {
          wisp.position.y = 0.82;
        }
        wisp.material.uniforms.uTime.value = t;
      });
    }

    // Cinematic Slow-Motion Splash Particles Physics
    if (splashActive && splashLife > 0) {
      splashLife -= 0.005; // Fade out extremely slowly
      splashMat.opacity = splashLife;
      for (let i = 0; i < 120; i++) {
        // High drag and low gravity for Phantom Camera slow-mo effect
        splashVel[i].y -= 0.0003;
        splashVel[i].x *= 0.98;
        splashVel[i].z *= 0.98;
        splashVel[i].y *= 0.99; // slight air resistance on Y

        splashPos[i * 3] += splashVel[i].x;
        splashPos[i * 3 + 1] += splashVel[i].y;
        splashPos[i * 3 + 2] += splashVel[i].z;
      }
      splashGeo.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }

  animate();
})();
