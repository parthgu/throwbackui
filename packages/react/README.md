# Throwback UI

React components with a soft glass look: small controls like pale glass, calm flat surfaces, and one glossy blue button for the main action. Built on [Base UI](https://base-ui.com), with the component names and props of [shadcn/ui](https://ui.shadcn.com).

## Install

It needs React 19 and Tailwind CSS 4.

```bash
npm install @throwbackui/react @base-ui/react
```

Add the styles to your main CSS file, after Tailwind:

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

Every component, with live examples and props, is at [throwbackui.com/docs](https://throwbackui.com/docs). The same pages are in this package as Markdown, in `dist/docs`, so a coding agent can read the version you have installed.

To copy the source into your project instead of installing a package, use the shadcn CLI:

```bash
npx shadcn@latest add parthgu/throwbackui/button
```

## License

MIT. Some components are adapted from shadcn/ui, also under the MIT license. See [THIRD_PARTY_LICENSES.md](https://github.com/parthgu/throwbackui/blob/main/packages/react/THIRD_PARTY_LICENSES.md).
