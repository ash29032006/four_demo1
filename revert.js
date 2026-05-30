const fs = require('fs');
const file = '/Users/ashwinharish/Desktop/four copy/js/global-webgl.js';
let code = fs.readFileSync(file, 'utf8');

// Undo the saucer glow modifications back to the zero-opacity starting state
code = code.replace(
  /\/\/ Saucer Glow \(Orange Coffee Effect on Plate\)[\s\S]*?scene_group\.add\(saucerGlowMesh\);/g,
`// Saucer Glow (Orange Coffee Effect)
  const saucerGlowLight = new THREE.PointLight(0xe8a040, 0, 0.8);
  saucerGlowLight.position.set(0, 0.05, 0);
  scene_group.add(saucerGlowLight);

  const saucerGlowGeo = new THREE.RingGeometry(0.12, 0.28, 64);
  const saucerGlowMat = new THREE.MeshStandardMaterial({
    color: 0xc47830,
    emissive: 0xe8a040,
    emissiveIntensity: 0,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide
  });
  const saucerGlowMesh = new THREE.Mesh(saucerGlowGeo, saucerGlowMat);
  saucerGlowMesh.rotation.x = -Math.PI / 2;
  saucerGlowMesh.position.y = -0.015;
  scene_group.add(saucerGlowMesh);`
);

// Completely remove the cup glow mesh section
code = code.replace(
  /\/\/ A thin neon ring wrapping around the middle of the cup itself[\s\S]*?scene_group\.add\(cupGlowMesh\);\n  scene_group\.add\(saucerGlowMesh\);/g,
  ''
);

// Undo the scroll trigger modifications back to the original fade-in animation
code = code.replace(
  /\/\/ Orange coffee reflection on plate \(pulsing smoothly, never vanishing, not turning white\)[\s\S]*?\/\/ Neon ring around the cup waist[\s\S]*?cupGlowMat\.opacity = 0\.9 \+ \(pAct \* 0\.1\);/g,
`// Orange coffee reflection effect
          saucerGlowLight.intensity = Math.pow(pAct, 2) * 4.0;
          saucerGlowMat.emissiveIntensity = Math.pow(pAct, 1.5) * 2.5;
          saucerGlowMat.opacity = pAct * 0.95;`
);

fs.writeFileSync(file, code);
console.log('Reverted successfully.');
