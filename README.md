# Throwback UI

An open source library of retro-style React components, built on [Base UI](https://base-ui.com) and Tailwind CSS.

Docs and live examples: [throwbackui.com](https://throwbackui.com)

## Status

This is an early preview, and the API may change. The library has 35 components, each with a light and a dark theme. See [docs/PRD.md](docs/PRD.md) for the full plan.

## Install

You need React 19 and Tailwind CSS 4. Components that are also in [shadcn/ui](https://ui.shadcn.com) have the same names, parts and props.

To copy the source into your project, run `npx shadcn@latest init` once and then add the components you want:

```bash
npx shadcn@latest add parthgu/throwbackui/button
```

This also adds the theme variables. `init` adds shadcn's own Button, so choose yes when the CLI asks if you want to overwrite it.

Or install the npm package, and add the CSS imports from the [quick start](https://throwbackui.com/docs/quick-start):

```bash
npm install @throwbackui/react @base-ui/react
```

pnpm, Yarn and Bun work as well. The quick start has the commands for each.

If you use a coding agent, install the skill so it knows how to use the library:

```bash
npx skills add parthgu/throwbackui
```

## Development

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
