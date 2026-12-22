// Regenerates the social share image and app icons from the brand assets.
// Run: node scripts/make-seo-images.mjs   (needs the sharp devDependency)
// The wordmark paths are read from src/components/Wordmark.astro, never redrawn here.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = (f) => join(root, "public", f);
const BLUE = "#4988C4";
const BG = "#1e1e1e";

const favicon = readFileSync(pub("favicon.svg"), "utf8");

// Pull the drawn paths out of the Wordmark component and resolve its CSS/JSX bits.
const wm = readFileSync(join(root, "src/components/Wordmark.astro"), "utf8");
const body = wm.slice(wm.indexOf("<svg"), wm.indexOf("</svg>") + 6);
const inner = body
  .replace(/^<svg[^>]*>/, "")
  .replace("</svg>", "")
  .replace(/id=\{id\}/g, 'id="vein"')
  .replace(/mask=\{`url\(#\$\{id\}\)`\}/g, 'mask="url(#vein)"')
  .replaceAll("var(--primary-color)", BLUE);
const wordmark = (w, x, y) => {
  const h = (w * 48) / 178;
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="-3 -4 178 48" fill="none" stroke="#ffffff" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
};

const iconDataUri = "data:image/svg+xml;base64," + Buffer.from(favicon).toString("base64");

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="85%" cy="15%" r="70%"><stop offset="0" stop-color="${BLUE}" stop-opacity="0.35"/><stop offset="1" stop-color="${BLUE}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="${BG}"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="0" y="618" width="1200" height="12" fill="${BLUE}"/>
  <image href="${iconDataUri}" x="90" y="84" width="112" height="112"/>
  ${wordmark(700, 84, 210)}
  <text x="90" y="494" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="700" fill="#ffffff">Free focus app for Windows</text>
  <text x="90" y="552" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#a9b4c2">Tasks, goals, habits, notes and a focus timer. Offline.</text>
  <text x="1110" y="150" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="26" fill="${BLUE}">shuuchuu.com</text>
</svg>`;

await sharp(Buffer.from(og)).png().toFile(pub("og.png"));

const icon = (size, svg = favicon) => sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png();
await icon(192).toFile(pub("icon-192.png"));
await icon(512).toFile(pub("icon-512.png"));
await icon(32).toFile(pub("favicon-32.png"));
// Apple masks the corners itself, so give it a full-bleed square.
await icon(180, favicon.replace('rx="14.08"', 'rx="0"')).toFile(pub("apple-touch-icon.png"));
console.log("wrote og.png, icon-192.png, icon-512.png, apple-touch-icon.png, favicon-32.png");
