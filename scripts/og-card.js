// Mergelog (Lane A) — OG social card generator (VAR-62)
// Produces a 1200x630 OG/Twitter card for the demand-test landing page.
// Cribbed from lane-c/var32-og-card/og-card.js — same Variety/Lane C v0 brand tokens
// (ink/paper/signal + Lato). Re-runnable: edit TITLE_LINES / SUBHEAD / META below.
//
// Requires @resvg/resvg-js. It is not a runtime dep of the Next app — this script
// only runs at authoring time to bake public/og.png. To run:
//   NODE_PATH=../lane-c/var32-og-card/node_modules node scripts/og-card.js
// (or `npm i -D @resvg/resvg-js` then `node scripts/og-card.js`)

const fs = require("node:fs");
const path = require("node:path");
const { Resvg } = require("@resvg/resvg-js");

// --- Lane C v0 brand tokens (shared across Variety) --------------------------
const TOKENS = {
  ink: "#0F172A", // slate-900 — canvas on dark, primary text on light
  paper: "#FAFAF7", // off-white — canvas on light, primary text on dark
  signal: "#F59E0B", // amber-500
  signalBright: "#FBBF24", // amber-400 — accent on dark variant
  mute: "#64748B", // slate-500
  muteDark: "#94A3B8", // slate-400
  pill: "#1E293B", // slate-800 — pill bg on dark
  font: "Lato",
};

// --- Card copy (single source of truth) --------------------------------------
const WORDMARK = "Mergelog";
const TITLE_LINES = ["Changelogs that", "ship themselves."];
const SUBHEAD = "Auto-drafted from your merged PRs & shipped Linear issues.";
const PILLS = ["New", "Improved", "Fixed"]; // the changelog grouping
const META_LEFT = "Linear & Vercel-native";
const META_RIGHT = "by Variety";

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// --- SVG layout (1200x630) ---------------------------------------------------
function buildSvg({ variant }) {
  const isDark = variant === "dark";
  const canvas = isDark ? TOKENS.ink : TOKENS.paper;
  const textPrimary = isDark ? TOKENS.paper : TOKENS.ink;
  const textMeta = isDark ? TOKENS.muteDark : TOKENS.mute;
  const accent = isDark ? TOKENS.signalBright : TOKENS.signal;
  const pillBg = isDark ? TOKENS.pill : "#EAEAE3";

  const W = 1200;
  const H = 630;
  const padX = 70;

  // Right-edge accent bar
  const accentW = 24;
  const accentX = W - 60 - accentW;

  // Wordmark (top-left)
  const wordmarkY = 110;
  const wordmarkSize = 38;

  // Title block
  const titleSize = 88;
  const titleLeading = 96;
  const titleTopY = 250;

  // Subhead
  const subSize = 34;
  const subY = titleTopY + titleLeading * (TITLE_LINES.length - 1) + 70;

  // Pills row
  const pillsY = subY + 56;
  const pillH = 50;
  const pillPadX = 26;
  const pillGap = 16;
  const pillFont = 26;
  const charW = pillFont * 0.56; // rough advance for Lato bold

  // Meta line (bottom)
  const metaY = H - 56;
  const metaSize = 22;

  const titleTspans = TITLE_LINES.map((line, i) => {
    const y = titleTopY + i * titleLeading;
    return `<text x="${padX}" y="${y}" font-family="${TOKENS.font}" font-weight="900" font-size="${titleSize}" fill="${textPrimary}" letter-spacing="-2">${esc(line)}</text>`;
  }).join("\n  ");

  let pillX = padX;
  const pills = PILLS.map((label, i) => {
    const w = Math.round(label.length * charW + pillPadX * 2);
    const isAccent = i === 0; // "New" highlighted in signal
    const bg = isAccent ? accent : pillBg;
    const fg = isAccent ? TOKENS.ink : textPrimary;
    const rect = `<rect x="${pillX}" y="${pillsY}" width="${w}" height="${pillH}" rx="25" fill="${bg}" />`;
    const txt = `<text x="${pillX + w / 2}" y="${pillsY + pillH / 2 + pillFont * 0.36}" font-family="${TOKENS.font}" font-weight="700" font-size="${pillFont}" fill="${fg}" text-anchor="middle">${esc(label)}</text>`;
    pillX += w + pillGap;
    return rect + "\n  " + txt;
  }).join("\n  ");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${canvas}" />
  <rect x="${accentX}" y="60" width="${accentW}" height="${H - 120}" fill="${accent}" />

  <!-- Wordmark with signal dot (matches site "Mergelog." mark) -->
  <text x="${padX}" y="${wordmarkY}" font-family="${TOKENS.font}" font-weight="900" font-size="${wordmarkSize}" fill="${textPrimary}" letter-spacing="-1">${esc(WORDMARK)}<tspan fill="${accent}">.</tspan></text>
  <line x1="${padX}" y1="${wordmarkY + 18}" x2="${padX + 64}" y2="${wordmarkY + 18}" stroke="${accent}" stroke-width="4" />

  <!-- Title -->
  ${titleTspans}

  <!-- Subhead -->
  <text x="${padX}" y="${subY}" font-family="${TOKENS.font}" font-weight="500" font-size="${subSize}" fill="${textMeta}">${esc(SUBHEAD)}</text>

  <!-- Changelog grouping pills -->
  ${pills}

  <!-- Meta -->
  <text x="${padX}" y="${metaY}" font-family="${TOKENS.font}" font-weight="700" font-size="${metaSize}" fill="${textPrimary}" letter-spacing="0.5">${esc(META_LEFT)}</text>
  <text x="${accentX - 24}" y="${metaY}" font-family="${TOKENS.font}" font-weight="500" font-size="${metaSize}" fill="${textMeta}" text-anchor="end">${esc(META_RIGHT)}</text>
</svg>`;
}

function renderPng(svg, outPath) {
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 1200 },
    font: { loadSystemFonts: true, defaultFontFamily: "Lato" },
    background: "#0F172A",
  });
  const png = resvg.render().asPng();
  fs.writeFileSync(outPath, png);
  return png.length;
}

function main() {
  const publicDir = path.join(__dirname, "..", "public");
  fs.mkdirSync(publicDir, { recursive: true });

  // Primary card: dark variant -> public/og.png
  const darkSvg = buildSvg({ variant: "dark" });
  fs.writeFileSync(path.join(publicDir, "og.svg"), darkSvg);
  const bytes = renderPng(darkSvg, path.join(publicDir, "og.png"));
  console.log(`public/og.png  ${(bytes / 1024).toFixed(1)} KB`);
}

main();
