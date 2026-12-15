// Regenerate the install icons from the game's star. Set CHROME_BIN to a Chromium executable.
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { execFileSync } = require('node:child_process');

const dir = path.resolve(__dirname, '../icons');
const svg = fs.readFileSync(path.join(dir, 'star.svg'), 'utf8')
  .replace('viewBox="-54 -54 108 108">', 'viewBox="-65 -65 130 130">\n<rect x="-65" y="-65" width="130" height="130" fill="#0b3548"/>');
const file = path.join(dir, 'icon.svg');
fs.writeFileSync(file, svg);

for (const size of [180, 192, 512]) {
  const png = path.join(dir, `icon-${size}.png`);
  execFileSync(process.env.CHROME_BIN || 'chromium', [
    '--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--window-size=${size},${size}`, `--screenshot=${png}`, pathToFileURL(file).href,
  ]);
  const bytes = fs.readFileSync(png);
  if (bytes.readUInt32BE(16) !== size || bytes.readUInt32BE(20) !== size) throw Error('Unexpected PNG size');
}
