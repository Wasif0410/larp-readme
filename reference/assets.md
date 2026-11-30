# Logo and screenshots

## Logo

Every README gets a logo and at least one picture: they are what make it look finished. If the project already has a logo, use it. Otherwise draw a small custom mark that says what the project is, or generate one:

```sh
node <skill>/scripts/make-logo.mjs --name "my-project" --tag beta --out docs/assets
```

| Option | Default | What it does |
|---|---|---|
| `--name` | (required) | The wordmark. A leading `/` is drawn in the accent colour (`/my-tool`). |
| `--tag` | none | A small pill after the name (`demo`, `beta`, `cli`). |
| `--colors` | `#fee6cc,#bcd3ef,#c3e1b2` | The block's top, left and right faces (pastel works best). |
| `--accent` | `#d0743a` | The colour of a leading slash. |
| `--font` | `serif` | `serif` or `mono` for the wordmark. |
| `--out` | `docs/assets` | Where the files go. |
| `--style` | logo | `banner` writes one full-width `banner.svg` (1280×320) with its own background instead of the two logo variants. |
| `--tagline` | none | With `--style banner`: one line under the name. |

On Windows Git Bash, a name starting with `/` is rewritten into a file path before Node sees it. Prefix the command with `MSYS_NO_PATHCONV=1` (or run it from PowerShell).

What makes the generated logo work:
- **One simple mark** (an isometric block) plus the name. No gradients, no taglines inside the image.
- **Pinned text width** (`textLength`), so the layout holds even when the reader's machine doesn't have the font. GitHub shows SVGs as images, so web fonts never load.
- **Two variants**: light text for dark mode, with a light outline around the mark so it doesn't vanish on `#0d1117`.

Always look at both variants: render them in a page on white and on `#0d1117`, at the width the README uses (around 400 px).

## Screenshots

- Capture the **real** project running. Use a headless browser at **1440×900** (Playwright: `page.setViewportSize`, then `page.screenshot`), light theme, and wait until animations settle.
- Pick the moment that explains the most: a finished state, not a loading screen.
- Show realistic sample data, never real customer data, emails or keys. Blur or swap anything private.
- Save as PNG in `docs/assets/` with descriptive names (`dashboard-overview.png`, not `screenshot1.png`).
- In the README, set `width="900"` for a hero and let table cells size side-by-side images. Every image gets alt text that says what it shows.
- Re-take screenshots whenever the UI changes. Stale screenshots are worse than none.

## Terminal projects

For a CLI or library, the "screenshot" is a short fenced code block with a real command and its real output. A recorded GIF (asciinema, vhs) helps for interactive tools; keep it under 10 seconds and under 2 MB.

## Size budget

Keep `docs/assets/` under a few MB in total: PNGs from a 1440×900 viewport are usually 200 to 400 KB each.
