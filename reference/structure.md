# README structure

The order below works for almost any project. Drop sections that don't apply; never pad. A reader should know what the project is from the first screen alone.

## 1. Header (centred)

```html
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/logo-dark.svg">
    <img alt="Project name" src="docs/assets/logo-light.svg" width="460">
  </picture>
</p>

<h3 align="center">One sentence: what it does for the reader.</h3>

<p align="center">
  <a href="…"><img alt="Tests" src="https://img.shields.io/github/actions/workflow/status/OWNER/REPO/ci.yml?branch=main&label=tests"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2ea44f"></a>
</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#what-you-get">What you get</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>
```

- **Logo**: 380 to 560 px wide. Always give the dark-mode `<source>`.
- **Tagline**: one line, what the reader gets. `<h3>` keeps it calm; use `<h1>` only for a very short line.
- **Badges**: 3 to 5. See [badges.md](badges.md).
- **Quick links**: 3 to 5, pointing at real headings (the checker verifies the anchors).

## 2. Hero

One screenshot or GIF of the project doing its main thing, `width="900"`, centred. Then two or three sentences:
1. What it is, in plain words (bold the name once).
2. What the reader gets, or the problem it removes.
3. Optionally, how it's delivered (a CLI, a library, a site, a skill).

## 3. Install

The fastest path first, as a copy-paste block. Then one line for other platforms or tools. If install has prerequisites, list them in one line ("Needs Node 20+").

## 4. What you get

Show, don't list. Two screenshots side by side, one sentence each:

```html
<table>
  <tr>
    <td width="50%"><img alt="…" src="docs/assets/a.png"></td>
    <td width="50%"><img alt="…" src="docs/assets/b.png"></td>
  </tr>
  <tr>
    <td><b>Feature A.</b> One sentence on what it does for you.</td>
    <td><b>Feature B.</b> One sentence on what it does for you.</td>
  </tr>
</table>
```

If the project has modes or audiences, give each a `###` heading with one screenshot or one example.

## 5. Why it's nice (optional)

Three to five bullets, each a bold short claim plus one plain sentence. Only things a user notices. "Written in Rust" is not a benefit; "starts in 10 ms" is, if you measured it.

## 6. Usage / try it

The smallest real example: a command and its output, or ten lines of code. Use fenced blocks with a language tag. Keep long API docs out: link them.

## 7. Learn more

A short bullet list of the deeper docs (guides, design notes, API reference), one line each.

## 8. Contributing, credits, license

- **Contributing**: one or two sentences plus links to `CONTRIBUTING.md` and the Code of Conduct, if they exist.
- **Credits**: name the people whose work this builds on and link their profiles (not only their sites). Collaborators too.
- **License**: `[MIT](LICENSE)`, or whatever the repo's license file actually says.

## Useful GitHub features

- **Alerts** for warnings the reader must not miss: `> [!WARNING]`, `> [!NOTE]`, `> [!TIP]`. One per README at most.
- **Line links** to point at code: `[file.ts:7](path/file.ts#L7-L9)`.
- **`<details><summary>…</summary>…</details>`** to fold long, optional content (full option lists, FAQs).
- **Relative links** (`docs/guide.md`, `LICENSE`) so they work on forks and branches.

## Length

Aim for one to two screens of reading plus pictures. If the README scrolls past five screens, move material into `docs/` and link it.
