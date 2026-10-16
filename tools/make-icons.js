// Draws the app icons (an eight-point star on teal) as PNG and SVG. Run: node tools/make-icons.js
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT = path.join(__dirname, '..', 'icons');
fs.mkdirSync(OUT, { recursive: true });

const BG_TOP = [17, 74, 72];
const BG_BOTTOM = [8, 38, 40];
const GOLD = [242, 193, 78];
const GOLD_DEEP = [217, 160, 48];
const CREAM = [255, 250, 240];

// Inside a square of half-size h centred at 0, rotated by angle a.
function inSquare(x, y, h, a) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return Math.abs(x * c + y * s) <= h && Math.abs(-x * s + y * c) <= h;
}
const inStar = (x, y, h) => inSquare(x, y, h, 0) || inSquare(x, y, h, Math.PI / 4);

// Colour of one point; coordinates run from -1 to 1 across the icon.
function colorAt(x, y) {
  const r = Math.hypot(x, y);
  if (inStar(x, y, 0.2) && r < 0.3) return CREAM;
  if (r < 0.34) return BG_BOTTOM;
  if (inStar(x, y, 0.46)) return y < 0 ? GOLD : GOLD_DEEP;
  const k = (y + 1) / 2;
  return BG_TOP.map((v, i) => Math.round(v + (BG_BOTTOM[i] - v) * k));
}

function crcTable() {
  const table = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table.push(c >>> 0);
  }
  return table;
}
const CRC = crcTable();
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function png(size) {
  const SS = 4; // supersampling for smooth edges
  const raw = Buffer.alloc((size * 3 + 1) * size);
  for (let py = 0; py < size; py++) {
    raw[py * (size * 3 + 1)] = 0;
    for (let px = 0; px < size; px++) {
      const sum = [0, 0, 0];
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const x = ((px + (sx + 0.5) / SS) / size) * 2 - 1;
          const y = ((py + (sy + 0.5) / SS) / size) * 2 - 1;
          colorAt(x, y).forEach((v, i) => { sum[i] += v; });
        }
      }
      const o = py * (size * 3 + 1) + 1 + px * 3;
      sum.forEach((v, i) => { raw[o + i] = Math.round(v / (SS * SS)); });
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

for (const size of [180, 192, 512]) fs.writeFileSync(path.join(OUT, `icon-${size}.png`), png(size));

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 2 2">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(${BG_TOP})"/><stop offset="1" stop-color="rgb(${BG_BOTTOM})"/></linearGradient></defs>
  <rect x="-1" y="-1" width="2" height="2" rx="0.42" fill="url(#bg)"/>
  <g fill="rgb(${GOLD})"><rect x="-0.46" y="-0.46" width="0.92" height="0.92"/><rect x="-0.46" y="-0.46" width="0.92" height="0.92" transform="rotate(45)"/></g>
  <circle r="0.34" fill="rgb(${BG_BOTTOM})"/>
  <g fill="rgb(${CREAM})"><rect x="-0.2" y="-0.2" width="0.4" height="0.4"/><rect x="-0.2" y="-0.2" width="0.4" height="0.4" transform="rotate(45)"/></g>
</svg>
`;
fs.writeFileSync(path.join(OUT, 'icon.svg'), svg);
console.log('icons written to', OUT);
