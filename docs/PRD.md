# Throwback UI: product requirements

Last updated December 27, 2026.

## Summary

Throwback UI is an open source, retro-style React component library: pale tiles, one glossy blue button and chat bubbles on a calm, flat page. Every surface is opaque. One codebase ships two ways: as an npm package, and as copied source through the shadcn CLI.

- **Built on Base UI, with shadcn's component names and props.** Base UI has been [shadcn's default since July 2026](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default), so registry installs need no extra setup. It is also an API that coding agents are likely to know already.
- **Modern first, glossy second.** Almost no color, soft gray edges and depth made from light.

## Goals

- One consistent look across every component a normal web app needs.
- Two install paths for the same component: npm for people who want updates, shadcn for people who want to own the code.
- Docs with one clear grouping and the same page layout for every component.
- A coding agent can install and use the library correctly without anyone pasting docs into a chat.
- The parts AI products need are included: chat bubbles, prompt input, voice activity and tool steps.

### Not in version 1

- React Native, Vue or Svelte versions
- A paid tier, templates or a Figma kit
- Charts, color pickers and tree views
- Recreating an old operating system

## Users

| User | What they want | Likely install |
| --- | --- | --- |
| Indie developers and small startups | A site or app with personality, not the default look | shadcn |
| Teams with several apps | One versioned dependency they can upgrade | npm |
| Coding agents working for either | Exact props, rules for what to use when, examples to copy | Either |

## Design language

The rule: buttons are glossy, tiles are glass, small things that show a state are satin, large surfaces stay flat, and one blue marks the main action.

### What keeps it modern

- **Almost no color.** Black text, grays and one blue, used for the main action, anything switched on and your own chat bubble. Red is only for deleting and for errors. The three dots of a Window are the one exception: red, yellow and green.
- **Two kinds of edge.** Tiles get a light gray outline. Buttons get a thin dark one, so they stand out from the tiles around them.
- **Depth from light.** A thin highlight on top, shade along the bottom edge and one soft shadow.
- **Big, plain shapes.** Corners of 24 to 32 px, 16 px labels and gaps of 4 to 6 px between tiles.
- **Flat where it counts.** Page, text and content cards never get the shine.

### Rules by element

| Element | Rule |
| --- | --- |
| Page | One flat canvas color. A faint dot grid is optional and sits only behind tiles and controls. The home page may put them on a pale blue panel, with the colors of the gel |
| Type | The same tight tracking everywhere, two weights, and a font that can be swapped. The site uses Inter, and Figtree for its logo and page titles |
| Glass | A pale, opaque gradient with a highlight along the top and a light gray edge. Nothing shows through it. The default for tiles and replies in a chat |
| Gel | A solid gradient with a thin dark edge, a crisp white highlight along the top and light along the bottom. Blue is only for the one main action, silver is for every other button, and red is for deleting and for messages that failed. Outline, ghost and link buttons stay flat, and an outline button is only the thin dark edge |
| Satin | A quiet version of gel: a flat color with a thin edge in the color of its text, a little light along the top and a little shade along the bottom. For badges, alerts, the highlighted row of a menu or a list, and the open page in a sidebar. It has no shadow, so it doesn't look like a button |
| Menu, list and popup | Flat, with the light gray edge of a tile. Only the highlighted row is satin |
| Alert | Satin, white or pale red |
| Toolbar, menubar and title bar | Glass, because all of them are thin. The flat variant is for dense screens |
| Window content | Flat, like a card |
| Progress | A blue gel bar in a gray groove. The flat variant is a thin line, for tables |
| Table | Flat, with a light gray border. The plain variant has no border, for a table inside a card or a window |
| Sidebar | Flat. The open page is a pale blue satin row |
| Segmented control | An opaque gray track with a raised white thumb |
| Chat bubble | Blue gel for the sender, glass for the reply. Tone is a prop, and one tighter corner shows who is speaking |
| Tool and reasoning | A thin glass bar with a small gel light for the state: blue while it runs, silver when it is done, red when it failed. What opens below it is flat |
| Confirmation | Flat, with the buttons on a strip of glass. After the answer it is a small glass bar |
| Voice wave | Blue gel bars while someone speaks, gray dots otherwise. The flat variant is for lists |
| Agent cursor | A blue gel pointer with a name. Silver is for a second agent |
| Mobile menu | A full screen grid filled with Tiles of mixed sizes |
| Calendar | Flat days in a plain grid. Blue gel only on the picked day or the two ends of a range, with a pale blue band between them |
| Content cards | Never glossy |
| Shadow | Two elevation tokens, no more |
| Motion | Short transforms, off when the user prefers reduced motion |

### Requirements for the look

- **Contrast.** Text is at least 4.5:1. Muted text starts at 55% black on the light canvas.
- **Edges.** A soft edge is fine on a control that a text label already identifies, which [WCAG accepts](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Inputs, checkboxes and switches need 3:1, so they get a darker edge.
- **No images.** Highlights are drawn in CSS, so any size and color works.
- **No transparency.** Every surface is opaque, with no blur and no `backdrop-filter`. A control looks the same on any background and in every browser.
- **Dark mode.** Designed on its own, not inverted from the light theme. Edges are lighter than what they surround, because a dark one would vanish. Highlights are dimmer, and the pale blue panel turns navy. It is on inside the `dark` class, as in shadcn, and only the tokens change: no component has styles of its own for it.
- **Dense screens.** Every glossy component also gets a flat variant, for tables and settings pages where shine becomes noise.
- **Original artwork only.** Nothing is copied from other sites or operating systems: no icons, fonts, images or names.

## What to build on

Build on Base UI, with React DayPicker for Calendar and Date Picker. shadcn [uses the same pair](https://ui.shadcn.com/docs/components/base/calendar). Start from its component source, which is MIT licensed, and replace the styling.

| Option | shadcn support | Best reason to pick it | Main drawback | Size, KB | Releases in 12 months |
| --- | --- | --- | --- | --- | --- |
| [Base UI](https://base-ui.com/react/overview/releases) | Default | Fits both install paths, with menubar, context menu and scroll area built in | Heaviest menu code, no calendar or color parts | 59–83 | 11 |
| [React Aria](https://react-aria.adobe.com/) | Supported | Widest coverage | Different prop names from shadcn, heavier small parts | 63–66 | 12 |
| [Radix](https://www.radix-ui.com/primitives) | Supported | Smallest, and shadcn still runs it in production | No longer the default for new shadcn projects | 39–45 | 17 |
| [Ark UI](https://ark-ui.com/) | None | Also covers Vue, Solid and Svelte | Its own API, smaller community | 55–59 | 23 |
| [Ariakit](https://ariakit.org/) | None | Flexible low-level parts | Still on version 0.4 | 51–56 | 25 |
| [Headless UI](https://headlessui.com/) | None | Simple, from the Tailwind team | Small set, one release in the past year | 41–45 | 1 |

Size is Dialog, Menu, Select, Tabs and Switch bundled together, minified and gzipped, without React. The range covers two bundlers, Rolldown and esbuild. Versions and release counts are from npm on December 24, 2026.

### Why Base UI

1. **It is what shadcn users already have.** Registry items that don't name a base [install as Base UI](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default), so most new projects won't gain a second primitive library.
2. **It has the harder parts ready.** Menubar, Context Menu and Scroll Area are [ready-made components](https://base-ui.com/llms.txt).
3. **Agents can read its docs offline.** The npm package includes its documentation, so it always matches the installed version.
4. **It suits layered styling.** Each part exposes state as [data attributes](https://base-ui.com/react/handbook/styling), so gloss, press and open states can be done in CSS alone.

### What it costs

- Menus are heavy: 60 KB for Menu alone with esbuild, against 35 KB for Radix. Switch (6 KB) and Tabs (13 KB) are close to Radix.
- There are no calendar, table, tree or color components. Calendars come from React DayPicker. Tables can be styled HTML, and tree and color are out of scope for version 1.
- Listbox and Password Field are still marked preview in version 1.10, so avoid them until they are stable.

### Calendars

Base UI is [working on a calendar](https://github.com/mui/base-ui/issues/1709), but there is no release date. [React DayPicker](https://daypicker.dev/) is MIT licensed and handles single days, several days, ranges, keyboard use and other languages. It adds about 20 KB, only for apps that use a calendar.

React Aria has its own calendar, so it was compared before settling this. A date picker comes to 55–63 KB with Base UI and React DayPicker, and 74–78 KB with React Aria, measured the same way as the table above. React Aria's version includes separate fields for typing the month, day and year, which is its main advantage here. Ours takes a typed date in a normal text box.

Pick React Aria instead if separate date and time fields, color pickers, editable tables or drag and drop become central.

## Components

The first release has 29 components, enough for a landing page and a simple app. Version 1.0 brings the total to 58.

| Group | In v0.1 (29) | Added by v1.0 (29) |
| --- | --- | --- |
| Buttons | Button, Button Group, Toggle Group | Toggle |
| Forms | Field, Input, Textarea, Checkbox, Radio Group | Input Group, Number Field, Input OTP |
| Controls | Switch, Slider, Segmented Control | Toolbar |
| Pickers | Select, Calendar, Date Picker | Combobox |
| Overlays | Dialog, Popover, Tooltip, Toast | Alert Dialog, Drawer, Hover Card |
| Menus | Dropdown Menu | Context Menu, Menubar, Command |
| Navigation | Tabs, Accordion, Mobile Menu | Breadcrumb, Pagination, Sidebar |
| Layout | Card, Tile | Window, Separator, Scroll Area |
| Feedback | Spinner | Alert, Progress, Skeleton |
| Data display | Badge, Avatar | Table, Kbd |
| AI | Bubble, Prompt Input | Message Scroller, Voice Wave, Tool, Reasoning, Confirmation, Agent Cursor |

Where shadcn has the same component, keep its name, parts and props, so installing ours is a drop-in swap. Input OTP has the same parts and main props, but runs on Base UI's OTP Field instead of the `input-otp` package. Each slot is a real input, and `pattern` checks one character at a time. Command has shadcn's parts, but runs on Base UI's Autocomplete instead of `cmdk`. It keeps the order of the items instead of ranking them. Sidebar has all of shadcn's parts. On a phone it is our Drawer, so it can be swiped away, and it closes when a link in it is pressed. The links of Pagination are real links, and one without an address is disabled. Number Field and Toolbar are not in shadcn, so they follow the parts of Base UI. Message Scroller has shadcn's parts, props and hooks, without the `@shadcn/react` package. shadcn builds tool calls, reasoning and approvals from other components, so ours have the part names that AI Elements made common, with plain props. Six are new and carry the look: Tile, Mobile Menu, Segmented Control, Window, Voice Wave and Agent Cursor.

Mobile Menu is a Base UI [Dialog](https://base-ui.com/react/components/dialog) filled with Tiles, so keeping focus inside and locking page scroll come built in. Tiles have three sizes: a pill, a standard tile and a double-height one for media. The close button sits inside the panel, so someone using a screen reader on a phone can get out.

Calendar keeps the props of shadcn's Calendar and picks one day, several days or a range. shadcn's [date picker](https://ui.shadcn.com/docs/components/base/date-picker) is a recipe, a Popover with a Calendar inside. Here it is a finished component made from our own Popover, Calendar and Button. It takes one date or a range, and people can type the date as well.

## Distribution

Each component is written once and published two ways. A check in CI fails the build if the two versions stop matching.

This is how installing will work once it is published:

```bash
# npm package
npm install @throwbackui/react

# shadcn, by namespace
npx shadcn@latest registry add @throwbackui=https://throwbackui.com/r/{name}.json
npx shadcn@latest add @throwbackui/button

# shadcn, straight from GitHub
npx shadcn@latest add parthgu/throwbackui/button
```

- **npm.** One package with an import path per component, such as `@throwbackui/react/button`. It needs React 19 and Tailwind CSS 4.
- **shadcn.** `shadcn build` turns the same files into registry items hosted on the docs site. A `registry.json` at the repo root also makes [GitHub installs](https://ui.shadcn.com/docs/registry/github) work.
- **Theme first.** One `theme` item installs the tokens and the glass, gel and satin materials as Tailwind utilities. Every component item depends on it.
- **One import style.** Source files import each other through the `@/registry` path [shadcn expects](https://ui.shadcn.com/docs/registry/getting-started). The npm build resolves the same path.
- **Parity check.** CI installs each component both ways into a new Vite app, checks the types and compares screenshots of every example.
- **Directory listing.** Submit to the shadcn directory after v0.1. It [requires](https://ui.shadcn.com/docs/registry/registry-index) an open source, flat registry with no file contents in the index.

## Agent-ready and AI-native

These are two separate promises. Agent-ready means a coding agent can use the library correctly. AI-native means the library has the parts AI products need.

### Agent-ready

| Piece | What it does | Release |
| --- | --- | --- |
| Markdown docs | Every page is also available as `.md`, with an `llms.txt` index and Markdown served to clients that ask for it | v0.1 |
| Docs inside the npm package | Agents read docs that match the installed version | v0.1 |
| Agent skill | Installed with `npx skills add parthgu/throwbackui`. Covers setup, composition rules and which component to use when | v0.1 |
| shadcn MCP server | Already [works with any registry](https://ui.shadcn.com/docs/registry/mcp) that has an index file, so agents can search and install. It only needs good descriptions from us | v0.1 |
| DESIGN.md | The look as tokens and rules in [Google's open format](https://github.com/google-labs-code/design.md), still in alpha, for screens the library has no component for | v0.5 |
| Our own MCP server | Hosted on the docs site. Returns component docs, source, tokens and examples | v0.5 |
| Evals | A fixed set of UI prompts, run with and without the skill. A pass means it type checks, uses our components and has no hard-coded colors | v0.5 |

Facts live in one place. Props, variants and usage rules sit next to each component and generate the docs table, the Markdown, the skill and the MCP answers.

The evals are what turn "agent-ready" from a claim into a number. Run them on every release, and add to the docs or skill wherever agents get it wrong.

### AI-native

The eight AI components are Bubble, Prompt Input, Message Scroller, Voice Wave, Tool, Reasoning, Confirmation and Agent Cursor. They take plain props, handle text that streams in, and don't depend on any AI SDK. Where shadcn has published a version of one, match its API.

## Docs site

Build the site with this library, so the docs prove the look. The structure follows [HeroUI's docs](https://heroui.com/docs/react/components/button), which are easy to find your way around.

### Sidebar

1. **Getting Started:** Introduction, Quick Start, All Components, Design Principles, Frameworks, Releases
2. **Handbook:** Colors, Materials, Theming, Dark Mode, Styling, Animation, Composition, Right to Left
3. **For Agents:** llms.txt, Agent Skill, MCP Server, DESIGN.md
4. **Components:** the same groups as the component table above, in the same order

### Every component page, in this order

1. Name, one-line description and a "Copy prompt" button
2. Live example with its code, and install tabs for shadcn and the npm package, each with commands for npm, pnpm, Yarn and Bun
3. Examples: variants, sizes, with icon, loading, disabled
4. Customizing it with Tailwind classes and tokens
5. Keyboard and screen reader behavior
6. Props table, generated from the TypeScript types
7. Related components, plus links to the source and the Base UI page

The All Components page is a filterable gallery of live thumbnails. The home page opens with a board of glass tiles that all work, and shows the components in whole screens: a project, a team and a pricing section. On a wide screen the header is one floating bar of glass, with a menu for each part of the site.

## Repo and tooling

One public repo holds the package, the registry, the docs and the agent skill. Everything about a component lives in its own folder.

```
apps/docs/                    Next.js and Fumadocs site, registry files, MCP route
packages/react/
  src/components/button/
    button.tsx                the component, used by both installs
    button.meta.ts            when to use it, parts, related components
    button.test.tsx
    examples/                 shown in the docs and given to agents
  src/hooks/                  shared by several components, installed with them
  src/styles/
    tokens.css                colors, corners, shadows, type
    materials.css             glass, gel and satin
skills/                       the agent skill
scripts/                      writes the docs, the registry and the skill from the components
registry.json                 lets shadcn install from GitHub
AGENTS.md                     rules for agents working on this repo
```

- **Base:** pnpm workspaces, TypeScript, tsdown, Vitest and oxlint, the same as [Graditar](https://github.com/parthgu/graditar).
- **Docs and checks:** Fumadocs for the docs, without its own interface, so the site is built with this library. Playwright for screenshots and accessibility checks, and Changesets for versioning.
- **Variants:** class-variance-authority, because shadcn's source already uses it.
- **Releases:** checks and previews on pull requests, production and npm publish only on a version tag. A release waits in npm's staging area until the owner approves it. [releasing.md](releasing.md) has the steps.
- **License:** MIT, keeping shadcn's notice for any source adapted from it.

## Quality bar

A component counts as done when it has code, tests, a docs page with at least three examples, usage rules for agents, and passes both installs.

- **Accessibility:** WCAG 2.2 AA. Text contrast of at least 4.5:1, and edges of at least 3:1 on inputs, checkboxes and switches, in every theme that has shipped.
- **High contrast mode:** gradients and shadows disappear there, so a real border has to carry every shape.
- **Focus:** a visible ring on every control, clearly different from the glossy highlight.
- **Tests:** keyboard behavior, automated accessibility checks, and screenshots in every theme that has shipped.
- **Size:** no more than 3 KB gzipped per component on top of Base UI or React DayPicker (proposed budget). Date Picker gets 6 KB, because it reads typed dates in every language, Sidebar gets 5 KB, because it has 24 parts, and Message Scroller gets 4.7 KB, because all of its scroll behavior is in it. Apps without a calendar never ship React DayPicker.
- **Works with:** React 19, Tailwind CSS 4, Next.js and Vite, and current Chrome, Edge, Firefox and Safari.
- **Server components:** only the interactive parts are marked `"use client"`.

## Milestones

A small look proof comes first, and nothing else gets built until the owner approves it.

| Phase | What it includes | Done when |
| --- | --- | --- |
| Look proof | 8 components on one demo page, with both installs working | The owner approves the look |
| v0.1 | 29 components, light theme, docs site, agent skill | All 29 meet the quality bar |
| v0.5 | Dark theme, MCP server, DESIGN.md, agent evals, shadcn listing | 90% of evals pass |
| v1.0 | 58 components, stable API | No open accessibility bugs |

The look proof is one page with Button, Input, Segmented Control, Tile, Mobile Menu, Bubble, Calendar and Date Picker, plus Button and Date Picker installed both ways in a fresh app. It tests the two biggest unknowns, the look and the double publishing, before the expensive part.

There are no dates yet. The look proof will show how long one component really takes.

## Measures and risks

### How to tell it is working

- **Agents:** at least 90% of eval prompts pass with the skill installed. In the first full run, on 2026-12-26, 12 of 12 passed with it and 11 of 12 without it.
- **Install:** a new Next.js or Vite app shows a styled button in three commands or fewer, by either path.
- **Adoption:** npm downloads, registry requests and GitHub stars, tracked from v0.1 with no target yet.

### Risks

- **58 components is a lot for one maintainer.** Each group can ship by itself, and v0.1 is useful even if v1.0 takes a long time.
- **Gloss gets tiring on dense screens.** The flat variant of each component covers this.
- **shadcn changes quickly.** It switched its default library this year. Keeping its component API, and not its internals, limits how much each change costs.
