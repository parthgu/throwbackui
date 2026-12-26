# Throwback UI

An open source React component library with a soft glass look: pale, see-through controls on a calm, flat page, and one glossy blue button for the main action.

See the components at [throwbackui.com](https://throwbackui.com).

## Status

This is an early preview, and everything in it can still change. The 29 components of version 0.1 are here, in a light theme, with [docs](https://throwbackui.com/docs) for each of them. [docs/PRD.md](docs/PRD.md) has the full plan.

## Install

Throwback UI needs React 19 and Tailwind CSS 4. It is built on [Base UI](https://base-ui.com) and keeps the component names and props of [shadcn/ui](https://ui.shadcn.com).

In a project where `npx shadcn@latest init` has run, add the components you want:

```bash
npx shadcn@latest add parthgu/throwbackui/button
```

The source is copied into your project, along with the theme it needs. shadcn's `init` adds a Button of its own, so say yes when it asks to replace that one.

Or install all of them as a package. The [quick start](https://throwbackui.com/docs/quick-start) has the two lines of CSS that go with it.

```bash
npm install @throwbackui/react @base-ui/react
```

If you work with a coding agent, this skill teaches it which component to use and how the parts fit together:

```bash
npx skills add parthgu/throwbackui
```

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
