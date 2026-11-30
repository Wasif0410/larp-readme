#!/usr/bin/env node
/**
 * Writes a README logo banner in two variants: logo-light.svg and logo-dark.svg.
 * A simple isometric block next to the project's name, with an optional tag pill.
 *
 *   node make-logo.mjs --name "my-project" [--tag beta] [--out docs/assets] [--style banner --tagline "…"]
 *                      [--colors "#fee6cc,#bcd3ef,#c3e1b2"] [--accent "#d0743a"] [--font serif|mono]
 *
 * Text widths are pinned with textLength: GitHub shows SVGs as images, so web fonts never
 * load and the reader's fallback font would otherwise change the layout.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]?.startsWith("--") ? "true" : all[i + 1]]] : acc), []),
);
if (!args.name || args.name === "true") {
  console.error('Usage: node make-logo.mjs --name "Project" [--tag demo] [--out docs/assets] [--colors top,left,right] [--accent #hex] [--font serif|mono] [--style banner --tagline "…"]');
  process.exit(1);
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const hex = (s, fallback) => (/^#[0-9a-f]{3,8}$/i.test(s ?? "") ? s : fallback);
const given = (args.colors ?? "").split(",").map((c) => c.trim());
const [top, left, right] = ["#fee6cc", "#bcd3ef", "#c3e1b2"].map((fallback, i) => hex(given[i], fallback));
const accent = hex(args.accent, "#d0743a");
const mono = args.font === "mono";
const out = args.out && args.out !== "true" ? args.out : "docs/assets";
const tag = args.tag && args.tag !== "true" ? args.tag : "";

const INK = "#211e1b";
const FONT = mono
  ? "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
  : "'Instrument Serif', Georgia, 'Times New Roman', serif";
const MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const SIZE = mono ? 64 : 78;
const PER_CHAR = mono ? 0.6 : 0.41; // average advance per character, in em

const slash = args.name.startsWith("/");
const word = slash ? args.name.slice(1) : args.name;
const textX = slash ? 180 : 140;
const textW = Math.round(word.length * SIZE * PER_CHAR);
let end = textX + textW;

const block = (outline) => `
  <g transform="translate(0 4) scale(3.75)">
    <path d="M16 3.5 28 10v12L16 28.5 4 22V10Z" fill="${INK}"${outline ? ` stroke="${outline}" stroke-width="0.9" stroke-linejoin="round"` : ""}/>
    <path d="M16 5.6 26.1 11 16 16.4 5.9 11Z" fill="${top}"/>
    <path d="M5.9 11 16 16.4v10L5.9 21Z" fill="${left}"/>
    <path d="M26.1 11 16 16.4v10l10.1-5.4Z" fill="${right}"/>
    <path d="M16 16.4v10M5.9 11 16 16.4 26.1 11" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
  </g>`;

let pill = "";
if (tag) {
  const x = end + 18, w = Math.round(tag.length * 30 * 0.6 + 34);
  pill = `
  <rect x="${x}" y="44" width="${w}" height="52" rx="12" fill="${INK}" transform="translate(3 4)"/>
  <rect x="${x}" y="44" width="${w}" height="52" rx="12" fill="#f9d6db" stroke="${INK}" stroke-width="2.4"/>
  <text x="${x + 17}" y="80" font-family="${MONO}" font-weight="800" font-size="30" fill="#852231" textLength="${w - 34}" lengthAdjust="spacingAndGlyphs">${esc(tag)}</text>`;
  end = x + w + 4;
}
const width = end + 10;

function svg(dark) {
  const text = dark ? "#f4ebe0" : INK;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="128" viewBox="0 0 ${width} 128" role="img" aria-labelledby="t">
  <title id="t">${esc(args.name)}</title>${block(dark ? "#f4ebe0" : "")}${slash ? `
  <text x="140" y="88" font-family="${MONO}" font-size="62" fill="${accent}">/</text>` : ""}
  <text x="${textX}" y="88" font-family="${FONT}" font-size="${SIZE}"${mono ? ' font-weight="800"' : ""} fill="${text}" letter-spacing="-1.5" textLength="${textW}" lengthAdjust="spacingAndGlyphs">${esc(word)}</text>${pill}
</svg>
`;
}

/**
 * --style banner: one full-width banner (1280×320) with its own light background, so the
 * same file reads well in light and dark mode. Optional --tagline under the name.
 */
function banner() {
  const W = 1280, H = 320, SANS = "Inter, 'Segoe UI', Helvetica, Arial, sans-serif";
  const nameSize = mono ? 96 : 116;
  const nameX = slash ? 420 : 380;
  const nameW = Math.min(Math.round(word.length * nameSize * PER_CHAR), W - nameX - 80);
  const tagline = args.tagline && args.tagline !== "true" ? args.tagline : "";
  const tagW = Math.min(Math.round(tagline.length * 34 * 0.5), W - 380 - 80);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t">
  <title id="t">${esc(args.name)}${tagline ? `: ${esc(tagline)}` : ""}</title>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf6ef"/><stop offset="1" stop-color="#efe6d8"/></linearGradient>
  </defs>
  <rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="28" fill="url(#bg)" stroke="${INK}" stroke-width="3"/>
  <g transform="translate(100 64)">${block("").replace('translate(0 4) scale(3.75)', 'scale(6)')}
  </g>${slash ? `
  <text x="380" y="${tagline ? 178 : 200}" font-family="${MONO}" font-size="92" fill="${accent}">/</text>` : ""}
  <text x="${nameX}" y="${tagline ? 178 : 200}" font-family="${FONT}" font-size="${nameSize}"${mono ? ' font-weight="800"' : ""} fill="${INK}" letter-spacing="-2" textLength="${nameW}" lengthAdjust="spacingAndGlyphs">${esc(word)}</text>${tagline ? `
  <text x="384" y="244" font-family="${SANS}" font-size="34" fill="#5f574d" textLength="${tagW}" lengthAdjust="spacingAndGlyphs">${esc(tagline)}</text>` : ""}
</svg>
`;
}

mkdirSync(out, { recursive: true });
if (args.style === "banner") {
  writeFileSync(join(out, "banner.svg"), banner());
  console.log(`Wrote ${join(out, "banner.svg")} (1280×320, its own background: one file for light and dark). Use it at width="100%".`);
} else {
  writeFileSync(join(out, "logo-light.svg"), svg(false));
  writeFileSync(join(out, "logo-dark.svg"), svg(true));
  console.log(`Wrote ${join(out, "logo-light.svg")} and ${join(out, "logo-dark.svg")} (${width}×128). Check both on white and on #0d1117.`);
}
