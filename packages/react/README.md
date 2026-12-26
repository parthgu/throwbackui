# Throwback UI

Retro-style React components built on [Base UI](https://base-ui.com) and Tailwind CSS. Components that are also in [shadcn/ui](https://ui.shadcn.com) have the same names, parts and props.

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

export function Save() {
  return <Button>Save changes</Button>;
}
```

## Docs

See [throwbackui.com/docs](https://throwbackui.com/docs) for live examples and props. The package also includes the docs as Markdown in `dist/docs`, for coding agents.

To copy the source into your project instead, use the shadcn CLI:

```bash
npx shadcn@latest add parthgu/throwbackui/button
```

## License

MIT. Some components are adapted from shadcn/ui, also under the MIT license. See [THIRD_PARTY_LICENSES.md](https://github.com/parthgu/throwbackui/blob/main/packages/react/THIRD_PARTY_LICENSES.md).
