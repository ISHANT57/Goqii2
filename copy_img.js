const fs = require('fs');
const path = require('path');

const src = 'C:\\Users\\GOQii-Ishant\\.gemini\\antigravity-ide\\brain\\tempmediaStorage\\media__1781672948657.png';
const dest = 'e:\\Goqii app\\goqii2\\public\\images\\plan_badges.png';

try {
  fs.copyFileSync(src, dest);
  console.log('Image copied successfully');
} catch (err) {
  console.error('Error copying image:', err);
}
