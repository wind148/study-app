const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#0284c7"/><stop offset="100%" style="stop-color:#38bdf8"/></linearGradient></defs><rect width="100" height="100" rx="20" fill="url(#grad)"/><path d="M50 15 L80 45 L80 85 L20 85 L20 45 Z" fill="white"/><path d="M50 25 L70 45 L50 40 L30 45 Z" fill="#0284c7"/></svg>`;

const publicDir = path.join(__dirname, '../public');

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

sharp(Buffer.from(svgContent))
  .resize(192, 192)
  .png()
  .toFile(path.join(publicDir, 'icon-192.png'))
  .then(() => console.log('icon-192.png created'))
  .catch(err => console.error('Error creating icon-192.png:', err));

sharp(Buffer.from(svgContent))
  .resize(512, 512)
  .png()
  .toFile(path.join(publicDir, 'icon-512.png'))
  .then(() => console.log('icon-512.png created'))
  .catch(err => console.error('Error creating icon-512.png:', err));
