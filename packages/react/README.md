# Throwback UI

<img src="https://raw.githubusercontent.com/parthgu/throwbackui/main/docs/images/hero-light.webp" alt="The words Retro-style React components, above a calendar, a chat and a set of controls" width="100%">

Retro-style React components, built on [Base UI](https://base-ui.com) and [Tailwind CSS](https://tailwindcss.com). Components that are also in [shadcn/ui](https://ui.shadcn.com) have the same names, parts and props.

**[Quick start](https://throwbackui.com/docs/quick-start)** · **[Components](https://throwbackui.com/docs/components)** · **[Theming](https://throwbackui.com/docs/handbook/theming)** · **[GitHub](https://github.com/parthgu/throwbackui)**

## Install

You need React 19 and Tailwind CSS 4.

```bash
npm install @throwbackui/react @base-ui/react
```

pnpm, Yarn and Bun work as well: use `pnpm add`, `yarn add` or `bun add`.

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

To copy the source into your project instead, use the shadcn CLI:

```bash
npx shadcn@latest add parthgu/throwbackui/button
```

## Themes

<img src="https://raw.githubusercontent.com/parthgu/throwbackui/main/docs/images/themes.webp" alt="A pricing page with three plans. The left half is in the light theme, the right half in the dark theme" width="100%">

The dark theme is on inside any element with the class `dark`. Colors, corners and shadows are CSS variables, so you can change the whole library in one file. See [Theming](https://throwbackui.com/docs/handbook/theming).

## Coding agents

The package includes the docs as Markdown in `dist/docs`, so an agent reads the ones for the version you have. Install the skill as well, so it knows how to set up the library and which component to use:

```bash
npx skills add parthgu/throwbackui
```

There is also an [MCP server](https://throwbackui.com/docs/agents/mcp).

## License

MIT. Some components are adapted from shadcn/ui, also under the MIT license. See [THIRD_PARTY_LICENSES.md](https://github.com/parthgu/throwbackui/blob/main/packages/react/THIRD_PARTY_LICENSES.md).
