const fs = require('fs');
const file = '/Users/ashwinharish/Desktop/four copy/js/global-webgl.js';
let code = fs.readFileSync(file, 'utf8');

// 1. Remove the saucerGlowMesh and cupGlowMesh completely
const removeRegex = /\/\/ Saucer Glow \(Orange Coffee Effect on Plate\)[\s\S]*?scene_group\.add\(cupGlowMesh\);/g;

const replacement = `// Saucer Glow (Orange Coffee Effect on Plate)
  const saucerGlowLight = new THREE.PointLight(0xe8a040, 1.0, 1.5);
  saucerGlowLight.position.set(0, 0.05, 0);
  scene_group.add(saucerGlowLight);

  // The sleek neon ring sitting perfectly on the outer plate (matching the 2nd image)
  const plateRingGeo = new THREE.TorusGeometry(0.52, 0.004, 16, 128);
  const plateRingMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 1.5,
    transparent: true,
    opacity: 0.9,
  });
  const plateRing = new THREE.Mesh(plateRingGeo, plateRingMat);
  plateRing.rotation.x = -Math.PI / 2;
  plateRing.position.y = 0.042; // Precisely matching the saucer slope at r=0.52
  saucer.add(plateRing);`;

code = code.replace(removeRegex, replacement);

// 2. Update the scroll trigger in pourSec to animate the plateRing and light
const scrollRegex = /\/\/ Orange coffee reflection effect on the plate[\s\S]*?cupGlowMat\.opacity = 0\.9 \+ \(pAct \* 0\.05\);/g;

const scrollReplacement = `// Orange coffee reflection effect on the plate (smoothly pulsing, never vanishing)
          saucerGlowLight.intensity = 0.5 + Math.pow(pAct, 2) * 3.5;

          // Plate neon ring smoothly pulsing, never vanishing
          plateRingMat.emissiveIntensity = 1.5 + Math.pow(pAct, 1.5) * 1.0;
          plateRingMat.opacity = 0.9 + (pAct * 0.1);`;

code = code.replace(scrollRegex, scrollReplacement);

fs.writeFileSync(file, code);
console.log('Rings fixed successfully.');
