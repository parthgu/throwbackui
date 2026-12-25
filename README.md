# Throwback UI

An open source React component library with a soft glass look: pale, see-through controls on a calm, flat page, and one glossy blue button for the main action.

See the components at [throwbackui.com](https://throwbackui.com).

## Status

This is an early preview, and everything in it can still change. It has Button, Input, Segmented Control, Tile, Mobile Menu, Bubble, Calendar, Date Picker and Popover. Version 0.1 brings the total to 29 components, with a docs site and a skill that teaches coding agents to use them. [docs/PRD.md](docs/PRD.md) has the full plan.

## Install

Throwback UI needs React 19 and Tailwind CSS 4. It is built on [Base UI](https://base-ui.com) and keeps the component names and props of [shadcn/ui](https://ui.shadcn.com).

In a project where `npx shadcn@latest init` has run, add the components you want:

```bash
npx shadcn@latest add parthgu/throwbackui/button
```

The source is copied into your project, along with the theme it needs. shadcn's `init` adds a Button of its own, so say yes when it asks to replace that one.

An npm package, `@throwbackui/react`, comes with version 0.1.

## Work on it

You need Node 24 and pnpm.

```bash
pnpm install
pnpm build
pnpm dev
```

The site runs at http://localhost:3300. Components live in `packages/react/src/components`, and [AGENTS.md](AGENTS.md) has the rules for changing them.

## Credits

The look is inspired by [heyclicky](https://www.heyclicky.com). Throwback UI is a separate project, is not affiliated with heyclicky, and uses none of its code or artwork.

## License

[MIT](LICENSE)
