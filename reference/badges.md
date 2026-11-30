# Badges

Badges are signals, not decoration. Use 3 to 5, and only ones that are true and useful at a glance.

## Good badges

| Signal | Source | Example |
|---|---|---|
| Tests pass | GitHub Actions (needs a public repo and a workflow file) | `https://img.shields.io/github/actions/workflow/status/OWNER/REPO/ci.yml?branch=main&label=tests` |
| License | the actual `LICENSE` file | `https://img.shields.io/badge/license-MIT-2ea44f` |
| Version | the real registry | `https://img.shields.io/npm/v/PACKAGE`, `https://img.shields.io/pypi/v/PACKAGE` |
| Works with / platform | what it really supports | `https://img.shields.io/badge/Claude%20Code-skill-d97757` |
| Contributions welcome | only if there's a `CONTRIBUTING.md` | `https://img.shields.io/badge/PRs-welcome-8a63d2` |

Static badge format: `https://img.shields.io/badge/<label>-<message>-<hex color>`. Escape spaces as `%20`, dashes as `--`, underscores as `__`, a slash as `%2F`. Add a logo with `?logo=<simple-icons name>&logoColor=white`.

## Rules

- **Never fake it.** No download, star or coverage badge unless the number comes from a real source. No "tests passing" badge without a workflow that runs.
- **Link each badge** to where the reader can check it (the workflow runs, the license file, the registry page).
- **Private repos**: dynamic GitHub badges show "repo not found" until the repo is public. Say so in the PR if the repo is still private.
- **One row of signals**, plus at most one row for the stack (language, framework). More than that is noise.
- **Alt text on every badge** (`alt="Tests"`), so screen readers and broken images still make sense.
- Pick colours that read on light and dark: shields.io's defaults do, and so do mid-tone hex colours (`2ea44f`, `8a63d2`, `d97757`).
