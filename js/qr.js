// Zero-dependency QR Code generator (ISO/IEC 18004): byte mode, error correction level M, versions 1–6
// (up to 106 bytes, plenty for a cast link). ES2015 only so 2019-era Smart TV browsers can run it.
const QR = (function () {
  // Per version at level M: total codewords, EC codewords per block, number of blocks (all blocks equal for V1–6 M).
  const VERSIONS = [null,
    { total: 26, ec: 10, blocks: 1 },
    { total: 44, ec: 16, blocks: 1 },
    { total: 70, ec: 26, blocks: 1 },
    { total: 100, ec: 18, blocks: 2 },
    { total: 134, ec: 24, blocks: 2 },
    { total: 172, ec: 16, blocks: 4 },
  ];
  const ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34]];
  const EC_M = 0; // format bits for level M

  function utf8(text) {
    if (typeof TextEncoder !== 'undefined') return Array.from(new TextEncoder().encode(text));
    const s = unescape(encodeURIComponent(text));
    const out = [];
    for (let i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
    return out;
  }

  // ---------- Reed-Solomon over GF(256), polynomial 0x11D ----------
  function gfMul(x, y) {
    let z = 0;
    for (let i = 7; i >= 0; i--) {
      z = (z << 1) ^ ((z >>> 7) * 0x11d);
      z ^= ((y >>> i) & 1) * x;
    }
    return z;
  }
  function rsDivisor(degree) {
    const result = [];
    for (let i = 0; i < degree - 1; i++) result.push(0);
    result.push(1);
    let root = 1;
    for (let i = 0; i < degree; i++) {
      for (let j = 0; j < degree; j++) {
        result[j] = gfMul(result[j], root);
        if (j + 1 < degree) result[j] ^= result[j + 1];
      }
      root = gfMul(root, 2);
    }
    return result;
  }
  function rsRemainder(data, divisor) {
    const result = divisor.map(function () { return 0; });
    data.forEach(function (b) {
      const factor = b ^ result.shift();
      result.push(0);
      divisor.forEach(function (coef, i) { result[i] ^= gfMul(coef, factor); });
    });
    return result;
  }

  // ---------- data codewords ----------
  function dataCodewords(bytes, ver) {
    const info = VERSIONS[ver];
    const capacityBits = (info.total - info.ec * info.blocks) * 8;
    const bits = [];
    const push = function (val, len) { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    push(4, 4); // byte mode
    push(bytes.length, 8); // count: 8 bits for versions 1–9
    bytes.forEach(function (b) { push(b, 8); });
    push(0, Math.min(4, capacityBits - bits.length)); // terminator
    while (bits.length % 8) bits.push(0);
    const words = [];
    for (let i = 0; i < bits.length; i += 8) {
      let w = 0;
      for (let j = 0; j < 8; j++) w = (w << 1) | bits[i + j];
      words.push(w);
    }
    for (let pad = 0xec; words.length < capacityBits / 8; pad ^= 0xec ^ 0x11) words.push(pad);
    return words;
  }

  function interleave(data, ver) {
    const info = VERSIONS[ver];
    const per = data.length / info.blocks;
    const divisor = rsDivisor(info.ec);
    const blocks = [];
    const ecs = [];
    for (let b = 0; b < info.blocks; b++) {
      const block = data.slice(b * per, (b + 1) * per);
      blocks.push(block);
      ecs.push(rsRemainder(block, divisor));
    }
    const out = [];
    for (let i = 0; i < per; i++) blocks.forEach(function (bl) { out.push(bl[i]); });
    for (let i = 0; i < info.ec; i++) ecs.forEach(function (e) { out.push(e[i]); });
    return out;
  }

  // ---------- matrix ----------
  function makeGrid(size, fill) {
    const g = [];
    for (let y = 0; y < size; y++) {
      const row = [];
      for (let x = 0; x < size; x++) row.push(fill);
      g.push(row);
    }
    return g;
  }

  function drawFunctionPatterns(ver, m, fn) {
    const size = m.length;
    const set = function (x, y, dark) { m[y][x] = dark; fn[y][x] = true; };
    for (let i = 0; i < size; i++) { // timing patterns
      set(6, i, i % 2 === 0);
      set(i, 6, i % 2 === 0);
    }
    const finder = function (cx, cy) {
      for (let dy = -4; dy <= 4; dy++) {
        for (let dx = -4; dx <= 4; dx++) {
          const x = cx + dx;
          const y = cy + dy;
          if (x < 0 || y < 0 || x >= size || y >= size) continue;
          const d = Math.max(Math.abs(dx), Math.abs(dy)); // separator ring (d = 4) is light
          set(x, y, d !== 2 && d !== 4);
        }
      }
    };
    finder(3, 3);
    finder(size - 4, 3);
    finder(3, size - 4);
    const pos = ALIGN[ver];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        if ((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) continue;
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) set(pos[i] + dx, pos[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
        }
      }
    }
    drawFormat(m, fn, 0); // reserve the format areas; real bits drawn after masking
    set(8, size - 8, true); // dark module
  }

  function formatBits(mask) {
    const data = (EC_M << 3) | mask;
    let rem = data;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    return ((data << 10) | rem) ^ 0x5412;
  }

  function drawFormat(m, fn, mask) {
    const size = m.length;
    const bits = formatBits(mask);
    const bit = function (i) { return ((bits >>> i) & 1) === 1; };
    const set = function (x, y, dark) { m[y][x] = dark; fn[y][x] = true; };
    for (let i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6));
    set(8, 8, bit(7));
    set(7, 8, bit(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
  }

  function drawCodewords(m, fn, words) {
    const size = m.length;
    let i = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        for (let j = 0; j < 2; j++) {
          const x = right - j;
          const upward = ((right + 1) & 2) === 0;
          const y = upward ? size - 1 - vert : vert;
          if (!fn[y][x] && i < words.length * 8) {
            m[y][x] = ((words[i >>> 3] >>> (7 - (i & 7))) & 1) === 1;
            i++;
          }
        }
      }
    }
  }

  const MASKS = [
    function (x, y) { return (x + y) % 2 === 0; },
    function (x, y) { return y % 2 === 0; },
    function (x) { return x % 3 === 0; },
    function (x, y) { return (x + y) % 3 === 0; },
    function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; },
    function (x, y) { return (x * y) % 2 + (x * y) % 3 === 0; },
    function (x, y) { return ((x * y) % 2 + (x * y) % 3) % 2 === 0; },
    function (x, y) { return ((x + y) % 2 + (x * y) % 3) % 2 === 0; },
  ];
  function applyMask(m, fn, mask) {
    const f = MASKS[mask];
    for (let y = 0; y < m.length; y++) {
      for (let x = 0; x < m.length; x++) if (!fn[y][x] && f(x, y)) m[y][x] = !m[y][x];
    }
  }

  // Standard penalty rules N1–N4 (runs, 2×2 blocks, finder-like patterns, dark balance).
  function penalty(m) {
    const size = m.length;
    let score = 0;
    const line = function (get) {
      let s = 0;
      for (let a = 0; a < size; a++) {
        let run = 1;
        for (let b = 1; b <= size; b++) {
          if (b < size && get(a, b) === get(a, b - 1)) run++;
          else {
            if (run >= 5) s += 3 + run - 5;
            run = 1;
          }
        }
        for (let b = 0; b + 11 <= size; b++) {
          let p1 = true;
          let p2 = true;
          const pat = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
          for (let k = 0; k < 11; k++) {
            const v = get(a, b + k) ? 1 : 0;
            if (v !== pat[k]) p1 = false;
            if (v !== pat[10 - k]) p2 = false;
          }
          if (p1) s += 40;
          if (p2) s += 40;
        }
      }
      return s;
    };
    score += line(function (y, x) { return m[y][x]; });
    score += line(function (x, y) { return m[y][x]; });
    let dark = 0;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (m[y][x]) dark++;
        if (x < size - 1 && y < size - 1 && m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) score += 3;
      }
    }
    score += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
    return score;
  }

  // Returns { version, size, mask, modules } where modules[y][x] is true for dark (no quiet zone).
  function encode(text) {
    const bytes = utf8(String(text));
    let ver = 1;
    while (ver <= 6 && bytes.length > (VERSIONS[ver].total - VERSIONS[ver].ec * VERSIONS[ver].blocks) - 2) ver++;
    if (ver > 6) throw new Error('QR: text too long (' + bytes.length + ' bytes, max 106)');
    const words = interleave(dataCodewords(bytes, ver), ver);
    const size = ver * 4 + 17;
    const base = makeGrid(size, false);
    const fn = makeGrid(size, false);
    drawFunctionPatterns(ver, base, fn);
    drawCodewords(base, fn, words);
    let best = null;
    for (let mask = 0; mask < 8; mask++) {
      const m = base.map(function (row) { return row.slice(); });
      applyMask(m, fn, mask);
      drawFormat(m, fn, mask);
      const p = penalty(m);
      if (!best || p < best.p) best = { p: p, mask: mask, m: m };
    }
    return { version: ver, size: size, mask: best.mask, modules: best.m };
  }

  // Crisp SVG: one path of horizontal runs, 4-module quiet zone, scales to any size via CSS.
  function svg(text, opts) {
    const o = opts || {};
    const q = encode(text);
    const border = o.border == null ? 4 : o.border;
    const n = q.size + border * 2;
    let d = '';
    q.modules.forEach(function (row, y) {
      for (let x = 0; x < q.size; x++) {
        if (!row[x]) continue;
        let w = 1;
        while (x + w < q.size && row[x + w]) w++;
        d += 'M' + (x + border) + ' ' + (y + border) + 'h' + w + 'v1h-' + w + 'z';
        x += w - 1;
      }
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges"'
      + (o.label ? ' role="img" aria-label="' + String(o.label).replace(/[&<>"]/g, '') + '"' : ' aria-hidden="true"') + '>'
      + '<rect width="' + n + '" height="' + n + '" fill="' + (o.light || '#ffffff') + '"/>'
      + '<path d="' + d + '" fill="' + (o.dark || '#000000') + '"/></svg>';
  }

  return { encode: encode, svg: svg };
})();
if (typeof window !== 'undefined') window.QR = QR;
if (typeof module !== 'undefined') module.exports = QR;
