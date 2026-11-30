#!/usr/bin/env node
/**
 * Checks a README before you ship it.
 *
 *   node check-readme.mjs README.md                     local checks
 *   node check-readme.mjs README.md --online            also fetch external images (badges)
 *   node check-readme.mjs README.md --render owner/repo also render with GitHub's Markdown engine (needs `gh`)
 *
 * Errors (exit code 1): a local image or link that doesn't exist, an #anchor with no matching heading.
 * Warnings: images without alt text, hype words, external images that fail to load, a very long README.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const argv = process.argv.slice(2);
const file = argv.find((a) => !a.startsWith("--") && argv[argv.indexOf(a) - 1] !== "--render");
if (!file || !existsSync(file)) {
  console.error("Usage: node check-readme.mjs README.md [--online] [--render owner/repo]");
  process.exit(1);
}
const online = argv.includes("--online");
const renderRepo = argv.includes("--render") ? argv[argv.indexOf("--render") + 1] : undefined;

const raw = readFileSync(file, "utf8");
const dir = dirname(resolve(file));
const errors = [], warnings = [];
const lineOf = (index) => raw.slice(0, index).split("\n").length;

// Blank out code with same-length spaces (keeping line numbers), so examples aren't checked as real links.
const blank = (m) => m.replace(/[^\n]/g, " ");
// Fences may be indented (inside a list item), so allow leading spaces on both fence lines.
const text = raw.replace(/^[ \t]*(```|~~~)[\s\S]*?^[ \t]*\1/gm, blank);
// Inline code is an example too. `body` drops it for link, image and wording checks;
// headings keep using `text`, so a heading like "## The `cli` tool" still gets the right anchor.
const body = text.replace(/`[^`\n]*`/g, blank);

/* ---------- headings → GitHub anchors */
const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^\p{L}\p{N}\s_-]/gu, "").trim().replace(/\s/g, "-");
const anchors = new Set();
const counts = new Map();
const addAnchor = (title) => {
  const base = slug(title);
  const n = counts.get(base) ?? 0;
  counts.set(base, n + 1);
  anchors.add(n ? `${base}-${n}` : base);
};
for (const m of text.matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)) addAnchor(m[1].replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, ""));
for (const m of text.matchAll(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi)) addAnchor(m[1]);
for (const m of text.matchAll(/\s(?:id|name)="([^"]+)"/g)) anchors.add(m[1]);

/* ---------- collect images and links */
const images = [], links = [];
for (const m of body.matchAll(/!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) images.push({ src: m[2], alt: m[1], at: m.index });
for (const m of body.matchAll(/<img\b[^>]*>/gi)) {
  const src = m[0].match(/\ssrc="([^"]+)"/i)?.[1];
  const alt = m[0].match(/\salt="([^"]*)"/i)?.[1];
  if (src) images.push({ src, alt, at: m.index });
}
for (const m of body.matchAll(/<source\b[^>]*\ssrcset="([^"]+)"/gi)) images.push({ src: m[1].split(/\s+/)[0], alt: "(picture source)", at: m.index });
for (const m of body.matchAll(/(?<!!)\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) links.push({ href: m[2], at: m.index });
for (const m of body.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)) links.push({ href: m[1], at: m.index });

const isExternal = (u) => /^(https?:|mailto:|tel:|data:)/i.test(u);

/* ---------- local images */
for (const img of images) {
  if (!img.alt || !img.alt.trim()) warnings.push(`line ${lineOf(img.at)}: image without alt text: ${img.src}`);
  if (isExternal(img.src)) continue;
  const path = resolve(dir, decodeURI(img.src.split(/[?#]/)[0]));
  if (!existsSync(path)) errors.push(`line ${lineOf(img.at)}: image not found: ${img.src}`);
}

/* ---------- local links and anchors */
for (const { href, at } of links) {
  if (isExternal(href)) continue;
  const [path, hash] = href.split("#");
  if (!path) {
    if (hash && !anchors.has(decodeURIComponent(hash))) errors.push(`line ${lineOf(at)}: no heading for #${hash}`);
    continue;
  }
  if (!existsSync(resolve(dir, decodeURI(path.split("?")[0])))) errors.push(`line ${lineOf(at)}: link target not found: ${path}`);
}

/* ---------- words that read like an ad */
const HYPE = /\b(simply|just|easy|easily|effortless(?:ly)?|blazing(?:ly)?|revolutionary|powerful|seamless(?:ly)?|robust|next-gen(?:eration)?|best-in-class|cutting-edge|game-?changing|magic(?:al)?)\b/gi;
// Blank out tags and link targets with same-length spaces, so line numbers stay right.
const prose = body.replace(/<[^>]+>/g, blank).replace(/\]\([^)]*\)/g, blank);
for (const m of prose.matchAll(HYPE)) warnings.push(`line ${lineOf(m.index)}: "${m[0]}" reads like an ad; say what it does instead`);

/* ---------- length */
const lines = raw.split("\n").length;
if (lines > 250) warnings.push(`${lines} lines: consider moving detail into docs/ and linking it`);

/* ---------- external images (badges, hosted screenshots) */
if (online) {
  const external = [...new Set(images.filter((i) => isExternal(i.src) && !i.src.startsWith("data:")).map((i) => i.src.replace(/&amp;/g, "&")))];
  await Promise.all(external.map(async (u) => {
    try {
      const res = await fetch(u, { redirect: "follow", headers: { "user-agent": "check-readme" } });
      if (!res.ok) warnings.push(`external image returned ${res.status}: ${u}`);
      const body = res.headers.get("content-type")?.includes("svg") ? await res.text() : "";
      if (/repo not found|invalid|not found/i.test(body.match(/<title>([^<]*)<\/title>/)?.[1] ?? "")) warnings.push(`badge says "${body.match(/<title>([^<]*)<\/title>/)[1]}": ${u}`);
    } catch (e) {
      warnings.push(`external image failed to load: ${u} (${e.message})`);
    }
  }));
}

/* ---------- render with GitHub */
if (renderRepo) {
  try {
    const html = execFileSync("gh", ["api", "markdown", "--input", "-"], { input: JSON.stringify({ text: raw, mode: "gfm", context: renderRepo }), encoding: "utf8" });
    const count = (re) => (html.match(re) ?? []).length;
    console.log(`GitHub render: ${count(/<img\b/g)} images, ${count(/<table\b/g)} tables, ${count(/markdown-alert-(?:note|tip|important|warning|caution)\b/g)} alerts, ${count(/<h[1-6]\b/g)} headings`);
  } catch (e) {
    warnings.push(`couldn't render with GitHub (is the GitHub CLI installed and logged in?): ${String(e.message).split("\n")[0]}`);
  }
}

/* ---------- report */
for (const e of errors) console.log(`error  ${e}`);
for (const w of warnings) console.log(`warn   ${w}`);
console.log(`\n${file}: ${images.length} images, ${links.length} links, ${anchors.size} anchors · ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
