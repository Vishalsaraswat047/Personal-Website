import sharp from 'sharp';
import fs from 'fs';

const PORTRAIT_SRC = 'C:/Users/Visha/Downloads/WhatsApp Image 2026-12-18 at 6.03.54 PM.jpeg';
const OPENSLASH_SHOT = 'C:/Users/Visha/openslash/shots/home-top.png';

/* ---------- 1 · circular grayscale portrait (transparent outside the circle) ---------- */
const S = 1240;
const { data } = await sharp(PORTRAIT_SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const gray = Buffer.alloc(S * S * 4);
for (let i = 0; i < S * S; i++) {
  const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
  const l = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
  gray[i * 4] = l;
  gray[i * 4 + 1] = l;
  gray[i * 4 + 2] = l;
  gray[i * 4 + 3] = 255;
}
// circular alpha mask with a soft 1.6px edge
const cx = S / 2, cy = S / 2, radius = S / 2 - 3;
for (let y = 0; y < S; y++) {
  for (let x = 0; x < S; x++) {
    const d = Math.hypot(x - cx + 0.5, y - cy + 0.5);
    const a = Math.max(0, Math.min(1, (radius - d) / 1.8));
    gray[(y * S + x) * 4 + 3] = Math.round(a * 255);
  }
}
const portraitFull = sharp(gray, { raw: { width: S, height: S, channels: 4 } });
await portraitFull
  .clone()
  .resize(960, 960, { kernel: 'lanczos3' })
  .webp({ quality: 90 })
  .toFile('assets/img/portrait.webp');
await portraitFull
  .clone()
  .resize(560, 560, { kernel: 'lanczos3' })
  .webp({ quality: 90 })
  .toFile('assets/img/portrait-560.webp');
await portraitFull
  .clone()
  .resize(960, 960, { kernel: 'lanczos3' })
  .png({ compressionLevel: 9 })
  .toFile('assets/img/portrait.png');
console.log('portrait written');

/* ---------- 2 · OpenSlash ring visual: crop the dark hero stage from the live render ---------- */
let ringOk = false;
if (fs.existsSync(OPENSLASH_SHOT)) {
  const meta = await sharp(OPENSLASH_SHOT).metadata();
  const { data: shot, info } = await sharp(OPENSLASH_SHOT).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  // locate the dark hero stage card: dense dark columns / rows in the lower-right area
  const lumAt = (x, y) => { const i = (y * info.width + x) * 3; return 0.299 * shot[i] + 0.587 * shot[i + 1] + 0.114 * shot[i + 2]; };
  const isDark = (x, y) => lumAt(x, y) < 70;
  const yMinScan = 120, xMinScan = 700;
  const colCount = new Array(info.width).fill(0);
  for (let x = xMinScan; x < info.width; x++) for (let y = yMinScan; y < info.height; y += 2) if (isDark(x, y)) colCount[x]++;
  const rowCount = new Array(info.height).fill(0);
  for (let y = yMinScan; y < info.height; y++) for (let x = xMinScan; x < info.width; x += 2) if (isDark(x, y)) rowCount[y]++;
  const colMax = Math.max(...colCount.slice(xMinScan));
  const rowMax = Math.max(...rowCount.slice(yMinScan));
  const denseCols = [], denseRows = [];
  for (let x = xMinScan; x < info.width; x++) if (colCount[x] > colMax * 0.55) denseCols.push(x);
  for (let y = yMinScan; y < info.height; y++) if (rowCount[y] > rowMax * 0.55) denseRows.push(y);
  let x0 = denseCols[0], x1 = denseCols[denseCols.length - 1];
  let y0 = denseRows[0], y1 = denseRows[denseRows.length - 1];
  console.log('dense cols', denseCols.length, 'rows', denseRows.length, 'colMax', colMax, 'rowMax', rowMax);
  // inset a little so the card's rounded corners (and the light page behind them) are excluded
  x0 += 18; y0 += 18; x1 -= 18; y1 -= 18;
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  console.log('ring card bbox', x0, y0, w, h);
  if (w > 200 && h > 200) {
    await sharp(OPENSLASH_SHOT)
      .extract({ left: x0, top: y0, width: w, height: h })
      .resize({ width: 980 })
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile('assets/img/openslash-ring.jpg');
    // square crop around the ring for smaller uses
    const side = Math.min(w, h);
    await sharp(OPENSLASH_SHOT)
      .extract({ left: Math.round(x0 + (w - side) / 2), top: Math.round(y0 + (h - side) / 2), width: side, height: side })
      .resize(720, 720)
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile('assets/img/openslash-ring-square.jpg');
    ringOk = true;
  }
}
console.log('ring visual:', ringOk ? 'ok' : 'SKIPPED');

/* ---------- 3 · OpenSlash wordmark (light) ---------- */
const logoLight = 'C:/Users/Visha/openslash/assets/img/openslash-logo-light.png';
if (fs.existsSync(logoLight)) {
  fs.copyFileSync(logoLight, 'assets/img/openslash-logo-light.png');
  console.log('openslash logo copied');
}

/* ---------- 4 · OG image (1200 × 630) ---------- */
const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F4F3EF"/>
  <rect x="64" y="64" width="70" height="1" fill="#111111"/>
  <text x="64" y="96" font-family="Arial, Helvetica, sans-serif" font-size="15" letter-spacing="2.4" fill="#6B6A66">FOUNDER · TECHNOLOGY BUILDER · ENTREPRENEUR</text>
  <text x="62" y="250" font-family="Georgia, 'Times New Roman', serif" font-size="92" fill="#0E0E0E">Vishal Saraswat</text>
  <text x="64" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="40" font-style="italic" fill="#4B4A47">Building technology that makes</text>
  <text x="64" y="380" font-family="Georgia, 'Times New Roman', serif" font-size="40" font-style="italic" fill="#4B4A47">everyday life simpler.</text>
  <text x="64" y="548" font-family="Arial, Helvetica, sans-serif" font-size="17" fill="#6B6A66">Currently building OpenSlash — a personal AI operating system.</text>
  <line x1="64" y1="576" x2="1136" y2="576" stroke="#111111" stroke-opacity=".16"/>
  <circle cx="1020" cy="212" r="118" fill="none" stroke="#6A58F0" stroke-opacity=".55" stroke-width="1.2"/>
  <circle cx="1020" cy="212" r="74" fill="none" stroke="#0E0E0E" stroke-opacity=".55" stroke-width="14"/>
</svg>`;
await sharp(Buffer.from(ogSvg)).jpeg({ quality: 88, mozjpeg: true }).toFile('assets/img/og.jpg');
console.log('og written');
