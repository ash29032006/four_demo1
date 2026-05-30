const fs = require('fs');
const file = '/Users/ashwinharish/Desktop/four copy/js/global-webgl.js';
let code = fs.readFileSync(file, 'utf8');

// Replace the RingGeometry and its position
code = code.replace(
  /const saucerGlowGeo = new THREE\.RingGeometry\(0\.12, 0\.30, 64\);/,
  'const saucerGlowGeo = new THREE.RingGeometry(0.275, 0.315, 64);'
);

code = code.replace(
  /saucerGlowMesh\.position\.y = -0\.015; \/\/ Under the cup base/,
  'saucerGlowMesh.position.y = 0.021; // Raised to form a collar around the cup base so it never hides underneath'
);

fs.writeFileSync(file, code);
console.log('Patch applied successfully.');
