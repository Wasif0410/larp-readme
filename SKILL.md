---
name: larp-readme
description: Write or redo a GitHub README so it looks like a polished open-source front page - a logo banner with light and dark versions, a one-line tagline, honest badges, quick links, real screenshots, install steps, and short plain-English sections - then check every image, link and claim. Use when the user types /larp-readme, or asks to write, redo, polish, prettify or "make nice" a README, make a repo look good or open-source ready, add a logo, badges or screenshots to a README, or make a README "like" another project's.
---

# /larp-readme

You turn a repository's README into a front page people actually read: it shows what the project is in five seconds, then gets out of the way. Short, visual, plain words, and every claim true.

## 0. Understand the project (before writing anything)

Read the code, not only the old README: the manifest (`package.json`, `pyproject.toml`, `Cargo.toml`…), the entry points, the scripts, the CI, the license, and any docs. Write down, for yourself:
- **What it is**, in one sentence a stranger understands. No jargon, no "blazing fast".
- **Who it's for** and **what they get** (the outcome, not the internals).
- **How they install and run it**, as commands you have actually checked exist.
- **What can be shown**: a running UI, terminal output, a generated file, a diagram.

If the user pointed at a README they like, open it and note what makes it work (layout, tone, length), then follow [reference/structure.md](reference/structure.md) rather than copying its words.

## 1. Make the assets

- **Logo banner**: first choice is the project's own logo. Next best is a small custom mark that says what the project is (a page for a docs tool, a terminal for a CLI, a chart for a dashboard). Draw it as a simple SVG with light and dark variants. As a quick fallback, `node <skill>/scripts/make-logo.mjs --name "<Name>" --out docs/assets` writes `logo-light.svg` and `logo-dark.svg` (an isometric block plus the wordmark). Details and options: [reference/assets.md](reference/assets.md).
- **Screenshots**: real ones, from the running project, at 1440×900, light theme, after animations settle. Save them in `docs/assets/`. Never mock up a UI that doesn't exist.
- Render the logo on white and on GitHub's dark background (`#0d1117`) and look at both before using it.

## 2. Write the README

Start from [templates/README.md](templates/README.md) and follow [reference/structure.md](reference/structure.md) for the order and [reference/writing.md](reference/writing.md) for the voice. In short:

1. Centred logo (`<picture>` with the dark variant), a one-line tagline, 3 to 5 honest badges ([reference/badges.md](reference/badges.md)), a row of 3 to 5 quick links.
2. One hero screenshot, then two or three plain sentences: what it is and why you'd want it.
3. **Install**, then **what you get** (screenshots side by side in a table, one sentence each), a few **why it's nice** bullets, **try it** / usage, **learn more** links, contributing, credits, license.

Keep it short. If a section needs more than a screen, it belongs in a separate doc that the README links to.

## 3. Check it (don't skip)

1. `node <skill>/scripts/check-readme.mjs README.md` checks that local images and links exist, that headings match the `#anchors`, that every image has alt text, and flags hype words. Fix everything it reports.
2. With the GitHub CLI: `node <skill>/scripts/check-readme.mjs README.md --render <owner/repo>` renders the README through GitHub's own Markdown engine and confirms the alerts, tables and images come out.
3. Re-read every sentence against the code. Each command must exist, each feature must be real, each number must come from somewhere. Remove anything you can't back up.
4. Look at the screenshots and logo at the size the README shows them.

## 4. Hand it back

Open a pull request (or commit, if that's how the user works) with the README and `docs/assets/`. Tell the user what changed, what you checked, and anything only they can decide (a copyright name, whether to make the repo public, credits for collaborators).

## Rules that matter most

- **True over impressive.** No badge, number, feature or quote you can't back up.
- **Describe what it does, not what it isn't.** Don't compare with features or old versions the reader never saw ("no more config files" means nothing to someone who never saw them).
- **Credit people, not only sites.** When the design, code or idea comes from someone, name them and link their profile.
- **Plain words, short sentences.** The README is a front door, not the manual.
