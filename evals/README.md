# Agent evals

These measure whether a coding agent can use Throwback UI. Claude Code gets a fixed set of prompts, each in a new app, with and without the [skill](../skills/throwbackui/SKILL.md). Code grades what it writes. The target is 90% with the skill.

Run them before a release, and after a change to the skill or the docs. They use your Claude account, so they don't run in CI. The unit tests of the grader do, as part of `pnpm test`.

## Run

You need Claude Code, signed in, and Chromium for Playwright (`pnpm --filter @throwbackui/docs exec playwright install chromium`).

```bash
pnpm build                               # the evals install the built package
pnpm evals                               # every prompt, once with and once without the skill
pnpm evals booking storage               # only these prompts
pnpm evals --skill with --repeat 3       # only with the skill, three times each
pnpm evals --grade evals/results/<run>   # grades saved results again, without running an agent
```

| Option | Default | What it does |
| --- | --- | --- |
| `--skill` | `both` | `with`, `without` or `both` |
| `--repeat` | `1` | How often each prompt runs |
| `--model` | `claude-opus-5-6` | The model Claude Code uses |
| `--concurrency` | `3` | How many runs go at the same time |
| `--budget` | `3` | Stops a run that costs more than this, in US dollars |
| `--minutes` | `15` | Stops a run that takes longer than this |
| `--keep` | off | Keeps the temporary apps |

All 12 prompts with and without the skill are 24 runs. With Claude Opus 5.6 and three at a time, they cost $14.71 at API prices and took 11 minutes. One run cost $0.30 to $1.08 and took 33 to 107 seconds. The command prints the most it can spend before it starts.

| Full run | Version | Model | With the skill | Without it |
| --- | --- | --- | --- | --- |
| 2026-12-26 | 0.5.0 | Claude Opus 5.6 | 12 of 12 | 11 of 12, one with hard-coded colors |

The answers differ from run to run. One run per prompt shows where agents go wrong. To compare two versions of the skill, use `--repeat 3` or more.

## What a pass means

All of these have to be true:

1. **Types.** `tsc` has no errors, with the settings the app started with.
2. **Components.** The page uses the components that the prompt needs. There is no plain `<button>`, `<input>`, `role="dialog"` or `confirm()` where the library has a component, and no component from another library.
3. **Colors.** There are no hex, `rgb()`, `hsl()` or `oklch()` values, no named colors, no Tailwind palette classes such as `bg-blue-500` and no arbitrary color values.

Only what the agent added counts. Something that was in a file before the run doesn't, and neither does the library's own source in a shadcn app. Colors in text, comments and SVG drawings are fine. A run that reaches the budget or the time limit fails.

The report also lists things that don't decide a pass, such as a page that doesn't build, console errors, more than one main button in view, props or tokens that don't exist, and which docs the agent read.

A run is broken when Claude Code fails or its setup is wrong. Broken runs are left out of the pass rate, and the command exits with 1.

## Results

Each run of the command gets a folder in `evals/results/`, which git ignores. It has `report.json` and a folder per run:

| File | What it is |
| --- | --- |
| `before/`, `after/` | The app's files before and after |
| `desktop.png`, `phone.png` | The page at 1280 and 390 px |
| `types.txt` | What `tsc` printed |
| `events.jsonl` | Everything the agent did. It can contain details of your account, so don't share it |

Look at the screenshots too. The grader can't tell whether a page looks good or does what was asked.

## How it works

- **The apps** are new Vite apps with every component installed, from npm or through shadcn, set up as in the Quick Start. They come from this checkout, not from the published version. Each run gets a copy in a temporary folder.
- **The skill** is copied to `.claude/skills/throwbackui` in the app, for the runs with it.
- **Your own setup stays out.** Claude Code runs without your settings, skills, plugins, `CLAUDE.md`, memory and MCP servers. Before the first run, a request to a server on your computer checks that none of it is included. Each run checks what is loaded again when it starts, and is stopped if something is.
- **Permissions.** The agent can read and edit files in the app, run the type check and the build, and read throwbackui.com. Everything else is refused.

## Limits

- In a shadcn app the agent reads component pages from throwbackui.com, which describes the last release. In an npm app they come from this checkout.
- Every component is already installed, so the evals don't test installing one.
- The skills that are built into Claude Code are loaded in every run, with and without ours. One of them, `dataviz`, has a color palette of its own.
- The agent can't open a browser, and some of its shell commands are refused. The report lists them.
- A color that goes through several variables or files before it reaches a style can be missed if it is a name such as `tomato`. Hex values are found anyway.

## Change a prompt or the grader

The prompts are in [prompts.mjs](prompts.mjs). Write one as a developer would type it: what they want, without naming a component or mentioning tokens. `uses` lists the components a good answer needs, with alternatives.

If the grader is wrong about a result, add the case to [lib/grade.test.mjs](lib/grade.test.mjs), fix the grader, and grade the saved results again with `--grade`.
