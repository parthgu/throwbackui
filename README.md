<div align="center">

<h1><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/logo-dark.webp"><img src="docs/images/logo-light.webp" alt="Throwback UI" height="40"></picture></h1>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/hero-dark.webp">
  <img src="docs/images/hero-light.webp" alt="The words Retro-style React components, above a calendar, a chat and a set of controls" width="100%">
</picture>

<br>
<br>

An open source library of <!-- count -->58 React components, built on [Base UI](https://base-ui.com) and [Tailwind CSS](https://tailwindcss.com).<br>
Install the npm package, or copy the source into your project with the shadcn CLI.

<a href="https://throwbackui.com/docs/quick-start"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/get-started-dark.webp"><img src="docs/images/get-started-light.webp" alt="Get started" height="56"></picture></a>
<a href="https://throwbackui.com/docs/components"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/view-components-dark.webp"><img src="docs/images/view-components-light.webp" alt="View components" height="56"></picture></a>

[![Version on npm](https://img.shields.io/npm/v/@throwbackui/react?style=flat-square&label=npm&color=2b6cd9)](https://www.npmjs.com/package/@throwbackui/react)
[![Tests](https://img.shields.io/github/actions/workflow/status/parthgu/throwbackui/ci.yml?branch=main&style=flat-square&label=tests)](https://github.com/parthgu/throwbackui/actions/workflows/ci.yml)
[![MIT license](https://img.shields.io/badge/license-MIT-2b6cd9?style=flat-square)](LICENSE)

</div>

## Features

- **Light and dark themes.** Every component has both.
- **The shadcn/ui API.** Components that are also in [shadcn/ui](https://ui.shadcn.com) have the same names, parts and props.
- **CSS variables.** Colors, corners and shadows are variables, so you can change the whole library in one file.
- **Accessibility.** Base UI handles the keyboard and focus. Text has a contrast of at least 4.5:1, and every component is tested with axe in Chromium, Firefox and WebKit.
- **Coding agents.** There is a skill, an MCP server and a design file, and we test how well agents use them.

## Components

Select a name to see live examples and props.

<table>
  <tr>
    <td width="50%" valign="top">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/images/buttons-dark.webp">
        <img src="docs/images/buttons-light.webp" alt="Size options, a slider, a switch and two buttons" width="100%">
      </picture>
      <p><b>Buttons and controls</b><br>
      <!-- components: Buttons, Controls -->
      <a href="https://throwbackui.com/docs/components/button">Button</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/button-group">Button&nbsp;Group</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/toggle">Toggle</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/toggle-group">Toggle&nbsp;Group</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/segmented-control">Segmented&nbsp;Control</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/slider">Slider</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/switch">Switch</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/toolbar">Toolbar</a>
      <!-- /components --></p>
    </td>
    <td width="50%" valign="top">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/images/forms-dark.webp">
        <img src="docs/images/forms-light.webp" alt="An email field, two radio buttons and a checkbox" width="100%">
      </picture>
      <p><b>Forms</b><br>
      <!-- components: Forms -->
      <a href="https://throwbackui.com/docs/components/checkbox">Checkbox</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/field">Field</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/input">Input</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/input-group">Input&nbsp;Group</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/input-otp">Input&nbsp;OTP</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/number-field">Number&nbsp;Field</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/radio-group">Radio&nbsp;Group</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/textarea">Textarea</a>
      <!-- /components --></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/images/pickers-dark.webp">
        <img src="docs/images/pickers-light.webp" alt="A select above a calendar" width="100%">
      </picture>
      <p><b>Pickers</b><br>
      <!-- components: Pickers -->
      <a href="https://throwbackui.com/docs/components/calendar">Calendar</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/combobox">Combobox</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/date-picker">Date&nbsp;Picker</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/select">Select</a>
      <!-- /components --></p>
    </td>
    <td width="50%" valign="top">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/images/menus-dark.webp">
        <img src="docs/images/menus-light.webp" alt="A dialog with two buttons, and a menu button" width="100%">
      </picture>
      <p><b>Menus and overlays</b><br>
      <!-- components: Overlays, Menus -->
      <a href="https://throwbackui.com/docs/components/alert-dialog">Alert&nbsp;Dialog</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/dialog">Dialog</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/drawer">Drawer</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/hover-card">Hover&nbsp;Card</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/popover">Popover</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/toast">Toast</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/tooltip">Tooltip</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/command">Command</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/context-menu">Context&nbsp;Menu</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/dropdown-menu">Dropdown&nbsp;Menu</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/menubar">Menubar</a>
      <!-- /components --></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/images/navigation-dark.webp">
        <img src="docs/images/navigation-light.webp" alt="Two tabs above an accordion" width="100%">
      </picture>
      <p><b>Navigation</b><br>
      <!-- components: Navigation -->
      <a href="https://throwbackui.com/docs/components/accordion">Accordion</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/breadcrumb">Breadcrumb</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/mobile-menu">Mobile&nbsp;Menu</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/pagination">Pagination</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/sidebar">Sidebar</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/tabs">Tabs</a>
      <!-- /components --></p>
    </td>
    <td width="50%" valign="top">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/images/layout-dark.webp">
        <img src="docs/images/layout-light.webp" alt="A card with a list of files, above two tiles" width="100%">
      </picture>
      <p><b>Layout, status and chat</b><br>
      <!-- components: Layout, Feedback, Data display, AI -->
      <a href="https://throwbackui.com/docs/components/card">Card</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/scroll-area">Scroll&nbsp;Area</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/separator">Separator</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/tile">Tile</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/window">Window</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/alert">Alert</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/progress">Progress</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/skeleton">Skeleton</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/spinner">Spinner</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/avatar">Avatar</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/badge">Badge</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/kbd">Kbd</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/table">Table</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/agent-cursor">Agent&nbsp;Cursor</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/bubble">Bubble</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/confirmation">Confirmation</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/message-scroller">Message&nbsp;Scroller</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/prompt-input">Prompt&nbsp;Input</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/reasoning">Reasoning</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/tool">Tool</a>&nbsp;·
      <a href="https://throwbackui.com/docs/components/voice-wave">Voice&nbsp;Wave</a>
      <!-- /components --></p>
    </td>
  </tr>
</table>

## Installation

You need React 19 and Tailwind CSS 4.

### With shadcn

This copies the source into your project, along with the theme variables:

```bash
npx shadcn@latest init
npx shadcn@latest add parthgu/throwbackui/button
```

`init` also adds shadcn's own Button. When the CLI asks if you want to overwrite it, choose yes.

### With npm

```bash
npm install @throwbackui/react @base-ui/react
```

Import the styles in your main CSS file, after Tailwind:

```css
@import "tailwindcss";
@import "@throwbackui/react/styles.css";
```

Each component has its own import path:

```tsx
import { Button } from "@throwbackui/react/button";

export default function Page() {
  return <Button>Save changes</Button>;
}
```

pnpm, Yarn and Bun work as well. The [quick start](https://throwbackui.com/docs/quick-start) has the commands for each, and [Frameworks](https://throwbackui.com/docs/frameworks) has the setup for Next.js and Vite.

## Themes

<img src="docs/images/themes.webp" alt="A pricing page with three plans. The left half is in the light theme, the right half in the dark theme" width="100%">

The dark theme is on inside any element with the class `dark`, as in shadcn/ui.

To change a color, a corner or a shadow, set its variable after the import:

```css
:root {
  --tb-radius-field: 8px;
  --tb-canvas: #f6f5f3;
}
```

[Theming](https://throwbackui.com/docs/handbook/theming) shows how to change the main color, and [Colors](https://throwbackui.com/docs/handbook/colors) lists every color.

## Coding agents

Install the skill, so your agent knows how to set up the library and which component to use:

```bash
npx skills add parthgu/throwbackui
```

| Also available | What it is for |
| --- | --- |
| [MCP server](https://throwbackui.com/docs/agents/mcp) | Lets an agent read the docs, source and design tokens at `https://throwbackui.com/mcp` |
| [DESIGN.md](https://throwbackui.com/docs/agents/design-md) | The colors, type, spacing and rules in one file, for screens the library has no component for |
| [llms.txt](https://throwbackui.com/docs/agents/llms-txt) | Every docs page as Markdown, also included in the npm package |

We [test this](evals/README.md) with 12 prompts, such as "build the account settings page". In the last run, Claude Opus 5.6 passed all 12 with the skill and 11 without it.

## Status

Throwback UI is stable: only a new major version can break your code. [Releases](https://throwbackui.com/docs/releases) lists what that covers and what changed, and the [plan](docs/PRD.md) explains the design.

## Development

You need Node 24 and pnpm.

```bash
pnpm install
pnpm build
pnpm dev
```

The site runs at http://localhost:3300, and the components are in `packages/react/src/components`. [AGENTS.md](AGENTS.md) has the rules for changing them, and [Adding a component](docs/adding-a-component.md) explains the files.

Found a bug, or missing something? [Open an issue](https://github.com/parthgu/throwbackui/issues).

## Credits

The look is inspired by [heyclicky](https://www.heyclicky.com). Throwback UI is a separate project, is not affiliated with heyclicky, and uses none of its code or artwork.

Some components are adapted from [shadcn/ui](https://ui.shadcn.com), under its [MIT license](packages/react/THIRD_PARTY_LICENSES.md).

## License

[MIT](LICENSE)
