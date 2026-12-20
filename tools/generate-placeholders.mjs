// Generates the card patterns for projects without documentation images
// (assets/placeholders/<slug>.svg). A static, seeded echo of background.js:
// jittered points joined by hairlines. Deterministic: the same slug always gives
// the same pattern. Decorative only, never project documentation.
//
// Usage (no dependencies): node tools/generate-placeholders.mjs [slug ...]
// With no slugs it regenerates the three current patterns.
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
const W = 640, H = 667, COLS = 5, ROWS = 5, MARGIN = 92, MAX_D = 190;
const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const out = fileURLToPath(new URL("../assets/placeholders", import.meta.url));
const slugs = process.argv.length > 2 ? process.argv.slice(2) : ["this-n-that", "bqg", "sagrada-familia"];
mkdirSync(out, { recursive: true });
for (const slug of slugs) {
  const r = rng(hash(slug));
  const cw = (W - 2 * MARGIN) / (COLS - 1), ch = (H - 2 * MARGIN) / (ROWS - 1);
  const pts = [];
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
    if (r() < 0.22) continue; // leave gaps so each pattern differs
    pts.push([MARGIN + i * cw + (r() - 0.5) * cw * 0.7, MARGIN + j * ch + (r() - 0.5) * ch * 0.7, 1.1 + r() * 0.9]);
  }
  const lines = [];
  for (let a = 0; a < pts.length; a++) for (let b = a + 1; b < pts.length; b++) {
    const d = Math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1]);
    if (d < MAX_D) lines.push(`<line x1="${pts[a][0].toFixed(1)}" y1="${pts[a][1].toFixed(1)}" x2="${pts[b][0].toFixed(1)}" y2="${pts[b][1].toFixed(1)}" stroke-opacity="${(0.16 * (1 - d / MAX_D) + 0.04).toFixed(3)}"/>`);
  }
  const dots = pts.map(([x, y, rad]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(2)}"/>`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">
<rect width="${W}" height="${H}" fill="#111111"/>
<g stroke="#ffffff" stroke-width="1" fill="none">
${lines.join("\n")}
</g>
<g fill="#ffffff" fill-opacity="0.32">
${dots.join("\n")}
</g>
</svg>
`;
  writeFileSync(`${out}/${slug}.svg`, svg);
  console.log(slug, pts.length, "points", lines.length, "lines", svg.length, "bytes");
}
