const fs = require('fs');
const file = '/Users/ashwinharish/Desktop/four copy/js/global-webgl.js';
let code = fs.readFileSync(file, 'utf8');

// Replace the RingGeometry with a thick TorusGeometry that sits higher
code = code.replace(
  /const saucerGlowGeo = new THREE\.RingGeometry\(0\.275, 0\.315, 64\);/,
  'const saucerGlowGeo = new THREE.TorusGeometry(0.28, 0.01, 16, 64);'
);

code = code.replace(
  /saucerGlowMesh\.position\.y = 0\.021; \/\/ Raised to form a collar around the cup base so it never hides underneath/,
  'saucerGlowMesh.position.y = 0.035; // Raised and made thicker (Torus) to clear the saucer slope completely'
);

fs.writeFileSync(file, code);
console.log('Patch 2 applied successfully.');
