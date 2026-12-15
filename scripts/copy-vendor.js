// Copia las librerías de node_modules a www/vendor (se ejecuta tras `npm install`)
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, '..', 'www', 'vendor');
fs.mkdirSync(out, { recursive: true });
const files = [
  ['jsqr/dist/jsQR.js', 'jsQR.min.js'],
  ['qrcode-generator/qrcode.js', 'qrcode.min.js']
];
for (const [from, to] of files) {
  try { fs.copyFileSync(path.join(__dirname, '..', 'node_modules', from), path.join(out, to)); console.log('✔', to); }
  catch (e) { console.warn('✖ no se pudo copiar', from, '(se usará el respaldo por CDN)'); }
}
