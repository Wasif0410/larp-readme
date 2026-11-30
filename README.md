<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/logo-dark.svg">
    <img alt="larp-readme" src="docs/assets/logo-light.svg" width="440">
  </picture>
</p>

<h3 align="center">README front pages people actually read.</h3>

<p align="center">
  <a href="https://github.com/Wasif0410/larp-readme/actions/workflows/ci.yml"><img alt="Tests" src="https://img.shields.io/github/actions/workflow/status/Wasif0410/larp-readme/ci.yml?branch=main&label=tests"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2ea44f"></a>
  <a href="#install"><img alt="Claude Code skill" src="https://img.shields.io/badge/Claude%20Code-skill-d97757"></a>
  <a href="#the-scripts"><img alt="No dependencies" src="https://img.shields.io/badge/dependencies-none-8a63d2"></a>
</p>

<p align="center">
  <a href="#before-and-after">Before and after</a> ·
  <a href="#install">Install</a> ·
  <a href="#what-it-does">What it does</a> ·
  <a href="#the-scripts">The scripts</a>
</p>

**/larp-readme** is a skill for Claude Code that turns your repository's README into a polished front page shaped to your project: a logo, a one-line tagline, honest badges, a real picture and short plain-English sections, in the layout that suits what you built. Then it checks every image, link and claim before you ship it.

## Before and after

<table>
  <tr>
    <td width="50%"><img alt="An example README before: a plain heading and a table" src="docs/assets/before.png"></td>
    <td width="50%"><img alt="The same README after: logo, badges, a warning box and a screenshot" src="docs/assets/after.png"></td>
  </tr>
  <tr>
    <td align="center"><b>Before</b></td>
    <td align="center"><b>After</b></td>
  </tr>
</table>

## Install

```sh
git clone https://github.com/Wasif0410/larp-readme ~/.claude/skills/larp-readme
```

Then, in any repository:

```text
/larp-readme
```

or ask in plain words: *"make this README look good"*. Other coding agents can follow [`SKILL.md`](SKILL.md) directly.

## What it does

1. **Reads the whole project**, not only the old README, to find what it is, who it's for and how to run it.
2. **Picks the shape** from what you built: an app leads with screenshots, a CLI with install lines and a command cheat-sheet, a library with working code, a service with a diagram and config tables, research with results and a citation.
3. **Makes the assets**: always a logo (light and dark, or a full-width banner) and a real picture, even for projects without a UI.
4. **Writes the README** from that shape, in plain words, with honest badges.
5. **Checks it**: every image and link exists, every `#anchor` has a heading, every image has alt text, no hype words, and GitHub renders it as expected.

The rules it follows are in [`reference/`](reference): [project types](reference/project-types.md), [building blocks](reference/structure.md), [writing](reference/writing.md), [badges](reference/badges.md) and [assets](reference/assets.md).

## The scripts

Plain Node (18 or newer), no dependencies. Use them with or without the skill.

```sh
# A logo: docs/assets/logo-light.svg and logo-dark.svg
node scripts/make-logo.mjs --name "my-project" --tag beta

# Or a full-width banner with its own background: docs/assets/banner.svg
node scripts/make-logo.mjs --name "my-project" --style banner --tagline "What it does, in one line"

# Check a README; add --online for badges, --render owner/repo for GitHub's own renderer
node scripts/check-readme.mjs README.md --online --render you/your-repo
```

```text
GitHub render: 8 images, 1 tables, 1 alerts, 6 headings
warn   line 18: "easy" reads like an ad; say what it does instead

README.md: 9 images, 7 links, 6 anchors · 0 error(s), 1 warning(s)
```

## License

[MIT](LICENSE)
