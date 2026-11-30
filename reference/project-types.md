# Pick the shape from the project

There is no single README layout. The best one depends on **what the project is** and **what its reader came to do**. Work out the type from the code (step 0 of SKILL.md), then build the README from that type's recipe below, using the blocks in [structure.md](structure.md).

Every type still gets the two things that make a README look finished: **a logo and at least one picture** (see "Pictures for projects without a UI" at the end).

## How to tell the type

| Clues in the code | Type |
|---|---|
| A frontend (`src/pages`, components, `index.html`, a mobile or desktop shell) | [App with a UI](#app-with-a-ui) |
| A `bin` entry, an argument parser, a TUI, an interactive agent | [CLI tool or agent](#cli-tool-or-agent) |
| Published to a registry (npm, PyPI, crates.io); exports an API; no app of its own | [Library, SDK or framework](#library-sdk-or-framework) |
| `SKILL.md`, a plugin manifest, an extension for an editor or another tool | [Plugin, extension or skill](#plugin-extension-or-skill) |
| HTTP routes, a server entry, `Dockerfile` or compose, no frontend | [API or backend service](#api-or-backend-service) |
| Notebooks, training or eval scripts, model weights, datasets, a paper | [Data, ML or research](#data-ml-or-research) |
| "Use this template", placeholders, a starter meant to be copied | [Template or starter](#template-or-starter) |
| Sample code, a tutorial, deliberately simplified or flawed code | [Demo or learning repo](#demo-or-learning-repo) |
| Mostly Markdown: a curated list, docs, config or dotfiles | [List, docs or config](#list-docs-or-config) |

A project can be two types (a library with a CLI, an app with an API). Lead with the one most readers come for, and give the other its own section.

Also ask: **who reads it?** End users want install and results. Developers want the API and an example. Researchers want results, how to reproduce them, and a citation. Contributors want setup and tests, which belong in `CONTRIBUTING.md` and get a one-line link.

---

## App with a UI

*The reader wants to see it.* Lead with a hero screenshot of the main screen in a real, finished state.

1. Header: centred logo, tagline, badges (tests, license, live demo link if there is one)
2. Hero screenshot (`width="900"`) and two or three plain sentences
3. **Try it**: the live demo link, or the shortest run command
4. **What you get**: two to four screenshots side by side, one sentence each
5. **Why it's nice**: three to five bullets the user would notice
6. **Run it locally** / **Deploy**, then **Built with** (the stack, one line)
7. Learn more, contributing, license

## CLI tool or agent

*The reader wants to install it and see it run in a terminal.*

1. Header: a full-width banner or centred logo, tagline, badges (version, tests, license, platforms)
2. Picture: a terminal screenshot or a short recording of a real session
3. One bold sentence on what it does, then a **feature table**: two columns, a bold feature name and one line each
4. **Install**: one copy-paste line per platform (macOS/Linux, Windows), plus the package-manager line if there is one
5. **Getting started**: a command cheat-sheet in one code block, each command with a short comment
6. **Quick reference**: a table of common actions → commands (or flags), if there are many
7. Configuration (a short table of the important options), docs link, contributing, license

## Library, SDK or framework

*The reader wants to know what it can do and see real code.*

1. Header: centred logo, tagline, badges (version, downloads only if real, tests, license, language versions)
2. Quick links to the main areas of the docs
3. Two or three sentences on what it is, then **What you can do**: three to five bullets, each linking to its docs page
4. **The smallest working example**, then one scaled-up example, and say what it prints or produces
5. Picture: a diagram of how the pieces fit, or a screenshot of the output (a chart, a page, a generated file)
6. **Install**: the registry command, then optional extras
7. **Key features** grouped by area (a `###` per area, short bullets)
8. Benchmarks only if you measured them, with the method and versions
9. Docs, contributing, license, and a citation block if it is used in research

## Plugin, extension or skill

*The reader wants to add it to the tool they already use, and see what it produces.*

1. Header: centred logo, tagline, badges (the host tool, license, tests)
2. Hero: a screenshot of what it produces inside the host tool
3. **Install**: the exact command or steps for the host tool, then a line for other hosts
4. **Use it**: two to four example invocations or prompts, in a code block
5. **What you get**: screenshots of the output, one per mode or feature
6. Why it's nice, how it works (one short paragraph or diagram), learn more, contributing, license

## API or backend service

*The reader wants to run it and call it.*

1. Header: centred logo, tagline, badges (tests, license, image or version)
2. Picture: an architecture diagram (draw it as SVG: client → service → database, queues, outside services)
3. **Run it**: `docker compose up` or the shortest local run, with prerequisites in one line
4. **Configuration**: a table of environment variables (name, purpose, default). Never real values.
5. **Endpoints**: a table of the main routes (method, path, what it does), and a link to the full API docs
6. A real request and response (`curl` plus the JSON it returns)
7. Deploy, health checks, contributing, license

## Data, ML or research

*The reader wants the result, and the means to reproduce it.*

1. Header: logo, tagline, badges (paper, dataset or model link, license)
2. Picture: the headline result (a chart, sample outputs, a figure from the paper)
3. Two or three sentences: the question, the result, why it matters
4. **Results**: a table with real numbers and where they come from
5. **Reproduce**: environment, data download, the exact commands
6. **Use the model or data**: the smallest code example
7. Limitations, a citation block (BibTeX), license (code and data licenses separately)

## Template or starter

*The reader wants to know what they get and how to start their own copy.*

1. Header: logo, tagline, badges (license, the stack)
2. Hero: a screenshot of what the template looks like out of the box
3. **Use it**: the "use this template" step, or the clone and rename commands
4. **What's included**: a checklist of features and tools
5. **Make it yours**: the files to edit first
6. **Project structure**: a short annotated tree
7. Scripts (a table: command → what it does), license

## Demo or learning repo

*The reader wants to know what it demonstrates, and must not mistake it for production code.*

1. Header: logo, tagline, badges (the stack, "demo")
2. An alert near the top (`> [!WARNING]` or `> [!NOTE]`): what this is for, and what it is not
3. Picture: what the demo looks like, or what it reveals when used
4. **What it shows**: a table of the concepts or problems, each linking to its exact lines (`file#L10-L20`)
5. **See it yourself**: how to run it or use it
6. A short file map, and honest notes on what is missing or simplified

## List, docs or config

*The reader wants to find something.*

1. Header: a banner, tagline, badges (license; "awesome" only if it really is listed)
2. Picture: the banner itself can be the picture, or a screenshot of the result (a themed editor, a rendered docs site)
3. A table of contents (categories)
4. The entries: one line each, consistent format (`[Name](link): what it is`)
5. How to contribute an entry, license

---

## Pictures for projects without a UI

A picture is required, so make an honest one:
- **CLI**: run a real command, then screenshot the terminal, or render the real output in a terminal-styled HTML page and screenshot that. Never invent output.
- **Library**: screenshot what the code produces (a chart, a page, a file), or draw a diagram of the main pieces.
- **API or service**: an architecture diagram as SVG (boxes for client, service, database and outside services, arrows for requests).
- **Data or ML**: the results chart or sample outputs.
- **Config or list**: the banner, or a screenshot of the thing configured.

Draw diagrams as simple SVG with light and dark variants (or a background of their own so they read on both).
