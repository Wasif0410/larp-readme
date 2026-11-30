---
name: larp-readme
description: Write or redo a GitHub README so it looks like a polished open-source front page shaped to the project - it reads the code, works out what kind of project it is (app, CLI or agent, library, plugin or skill, API, data or ML, template, demo, list), and builds the right layout for it, always with a logo and a real picture, honest badges, install steps and short plain-English sections - then checks every image, link and claim. Use when the user types /larp-readme, or asks to write, redo, polish, prettify or "make nice" a README, make a repo look good or open-source ready, add a logo, badges or screenshots to a README, or make a README "like" another project's.
---

# /larp-readme

You turn a repository's README into a front page people actually read: it shows what the project is in five seconds, then gets out of the way. The layout comes from the project itself, not a fixed template. Short, visual, plain words, and every claim true.

## 0. Understand the project (before writing anything)

Read the code, not only the old README: the manifest (`package.json`, `pyproject.toml`, `Cargo.toml`…), the entry points, the scripts, the CI, the license, and any docs. Write down, for yourself:
- **What it is**, in one sentence a stranger understands. No jargon, no "blazing fast".
- **Who reads it** (end users, developers, researchers) and **what they came to do** (see it, install it, call it, reproduce it).
- **How they install and run it**, as commands you have actually checked exist.
- **What can be shown**: a running UI, terminal output, generated output, a diagram.

## 1. Pick the shape

Work out the project type from the code and follow its recipe in [reference/project-types.md](reference/project-types.md): it decides the hero, the order of sections and which badges fit. An app leads with screenshots; a CLI with install lines, a feature table and a command cheat-sheet; a library with the smallest working code; a service with a diagram, a config table and an endpoint table. If it's two types, lead with the one most readers come for.

If the user pointed at a README they like, note what makes it work for its kind of project (layout, tone, length), and apply that where it fits this one. Never copy its words.

## 2. Make the assets (both are required)

A README without a logo and a picture looks unfinished. Every README gets both.

- **Logo**: the project's own logo if it has one. Otherwise a small custom mark that says what the project is (a page for a docs tool, a terminal for a CLI, a chart for a dashboard), drawn as simple SVG with light and dark variants. As a quick fallback, `node <skill>/scripts/make-logo.mjs` writes one: a centred logo (`logo-light.svg` + `logo-dark.svg`) or, with `--style banner --tagline "…"`, a full-width `banner.svg` that carries its own background. Options: [reference/assets.md](reference/assets.md).
- **Picture**: real, from the running project. A UI gets screenshots at 1440×900, light theme, after animations settle. A project without a UI still gets an honest picture: a real terminal session, the output the code produces, or an architecture diagram ([project-types.md](reference/project-types.md#pictures-for-projects-without-a-ui)). Never mock up something that doesn't exist.
- Save everything in `docs/assets/`, and look at the logo on white and on GitHub's dark background (`#0d1117`) before using it.

## 3. Write the README

Build it from the type's recipe, using the blocks in [reference/structure.md](reference/structure.md) (header, hero, install, feature table, screenshots table, code examples, reference tables…) and the skeleton in [templates/README.md](templates/README.md). Voice: [reference/writing.md](reference/writing.md). Badges: 3 to 5 honest ones, one style ([reference/badges.md](reference/badges.md)).

Keep it short. Drop sections that don't apply; never pad. If a section needs more than a screen, it belongs in a separate doc that the README links to.

## 4. Check it (don't skip)

1. `node <skill>/scripts/check-readme.mjs README.md` checks that local images and links exist, that headings match the `#anchors`, that every image has alt text, and flags hype words. Fix everything it reports.
2. With the GitHub CLI: add `--render <owner/repo>` to render the README through GitHub's own Markdown engine and confirm the alerts, tables and images come out. Add `--online` to load the badges.
3. Re-read every sentence against the code. Each command must exist, each feature must be real, each number must come from somewhere. Remove anything you can't back up.
4. Look at the logo and pictures at the size the README shows them, in light and dark mode.

## 5. Hand it back

Open a pull request (or commit, if that's how the user works) with the README and `docs/assets/`. Tell the user which project type you chose and why, what changed, what you checked, and anything only they can decide (a copyright name, whether to make the repo public, credits for collaborators).

## Rules that matter most

- **Fit the project.** The layout follows what the project is and what its reader came to do.
- **Always a logo and a real picture.** They are what make a README look high quality.
- **True over impressive.** No badge, number, feature or quote you can't back up.
- **Describe what it does, not what it isn't.** Don't compare with features or old versions the reader never saw ("no more config files" means nothing to someone who never saw them).
- **Credit people, not only sites.** When the design, code or idea comes from someone, name them and link their profile.
- **Plain words, short sentences.** The README is a front door, not the manual.
