# Adding a component

Everything about a component lives in `packages/react/src/components/<name>/`. The build finds the folder. If another component imports it, add its path to `packages/react/tsconfig.json`. [Button](../packages/react/src/components/button) is the example to follow.

| File | What it is |
| --- | --- |
| `<name>.tsx` | The component. Both installs use this file |
| `<name>.meta.ts` | What it is for, its examples and its accessibility notes. The type in [meta.ts](../packages/react/src/meta.ts) explains each field |
| `examples/*.tsx` | At least three. The first is the live example at the top of the docs page |
| `<name>.test.tsx` | Unit tests for logic that is ours |
| `apps/docs/tests/components/<name>.spec.ts` | Browser tests for what only this component does |

The docs page, the Markdown for agents, the answers of the MCP server, the props table and the registry are generated from these files. Never edit generated files, and don't commit them. The exceptions are `registry.json`, the list of names in `THIRD_PARTY_LICENSES.md`, and the links to the components in the README. `pnpm registry` writes all three, and they are committed.

## Source

- **Start from shadcn's Base UI version** if there is one: `https://ui.shadcn.com/r/styles/base-nova/<name>.json`, with docs at `https://ui.shadcn.com/docs/components/base/<name>`. Keep its part names, props, `data-slot` values and defaults. Replace its styling completely. Write down any difference in `shadcn.differences`.
- **Base UI does the behavior.** Its docs are in `packages/react/node_modules/@base-ui/react/docs` and match the installed version. Don't rebuild what it already does.
- **Keep the notice.** If the source is adapted from shadcn, put the two-line licence comment below the imports, as in Button. The build adds its name to `THIRD_PARTY_LICENSES.md`.
- **Imports.** Other components come from `@/registry/throwbackui/ui/<name>`. The only packages allowed are the dependencies and peer dependencies in `packages/react/package.json`. Draw icons as small inline SVGs, because an icon package would be one more thing to install.
- **A reset of the form** has to put a control back to its default, both what it shows and what it sends. Base UI doesn't do that. Use `useFormReset`, as Checkbox does.
- **Text typed early**, before React has taken the page over, has to survive in a control that keeps its own text. Prompt Input shows how, and `openEarly` in the browser tests checks it.
- **`"use client"`** only when the file itself uses hooks, context or event handlers, or when a part from Base UI needs it. Card, Badge and Button have to work in a server component.
- **Comments.** A `/** … */` comment on our own props and `cva` variants becomes the description in the props table. Say what it does for the person using it.
- **Size.** 3 KB gzipped at most, checked by `pnpm size`.

## Look

Glossy means "press me" or "switched on". Satin is for small things that show a state. Everything else stays flat.

| Use | For |
| --- | --- |
| `tb-gel` | The main action, and anything checked, chosen or switched on |
| `tb-gel tb-gel-silver` | Other buttons and handles you can grab |
| `tb-gel tb-gel-red` | Deleting |
| `tb-glass` | Tiles and replies in a chat |
| `tb-satin` | A badge, an alert, a highlighted row or the open page. It needs a background color and a border on the same element, and gives the border the color of the text |
| `tb-row` | A row in a menu, a list or a sidebar. It has the border and the gray of the highlighted row. `tb-row-on` adds the highlight colors of high contrast mode |
| `tb-track` with `tb-raised` | A groove, and the raised thumb that slides in it |
| `tb-popup` | Anything that opens on top of the page. It includes the edge, the shadow and the fade |
| `bg-tb-surface border-tb-line` | Content cards. Never glossy |

Gel and glass need `relative isolate` on the same element. `--tb-elevation` changes the shadow of one, for example `[--tb-elevation:0_0_transparent]` inside a container that already has a shadow.

- **Colors, corners and shadows** come from the tokens in `packages/react/src/styles/tokens.css`. Nothing is hard-coded. A new token needs a reason that no existing one covers, and a line in `apps/docs/content/design.md` that says what it is for. For a corner that no token fits, write the size, such as `rounded-[8px]`. The build rejects `rounded-lg` and the like, because shadcn changes their size in the projects it sets up.
- **Both themes.** `tokens.css` has a light and a dark value for every color. A component never uses `dark:`. Look at screenshots of both.
- **Form controls** are 40 px high with `rounded-(--tb-radius-field)`, `border-tb-edge-strong` and `bg-tb-surface`. Their states match Input: focus, `aria-invalid`, disabled and placeholder.
- **Rows in a menu or a list** are `tb-row min-h-10`, with `px-[11px]`, `text-base` and corners of `calc(var(--tb-radius-tile) - 6px)` inside a popup that has `p-[5px]` and `rounded-(--tb-radius-tile)`, so both curves share one center. The highlighted row is `data-highlighted:tb-satin data-highlighted:tb-row-on`. The chosen row has a check mark.
- **Type.** `tracking-(--tb-tracking)`, `text-base` for controls and content, `text-sm text-tb-ink-muted` for supporting text, `font-medium` for titles. Two weights only.
- **Focus.** `focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring`, everywhere.
- **Disabled.** `opacity-50` on glossy controls, `bg-tb-disabled text-tb-ink-muted` on fields.
- **Color is never the only sign.** Red and blue are the only colors, and an icon or a word says the same thing.
- **Motion.** 120 to 200 ms, only `opacity`, `scale` and `translate`, and always with `motion-reduce:transition-none`.
- **Touch.** At least 24 by 24 px for every target, and 40 px or more for the main ones. Make a small control's target larger with a pseudo-element.
- **Scrolling.** `overscroll-contain` is only for popups, such as a menu or a dialog. In a box that is part of the page, it stops the page from scrolling while the pointer is over the box.
- **High contrast mode.** Backgrounds and shadows disappear there, so a border has to carry the shape, and a chosen state needs `forced-colors:bg-[Highlight]` or something as clear.
- **Right to left.** Use `ps-`, `me-`, `start-` and `text-start`, not left and right.
- **Long text** wraps or is cut off with an ellipsis. It never pushes a layout wider than the screen.

## Words

Write for React developers, the way good developer docs do: say what a thing is or does, then stop.

- **Use the usual terms**: disabled, controlled, border, track, thumb, variant, submit. Don't invent softer words for them, such as "turned off" or "the edge".
- **No slogans.** Leave out lines that sound clever and say little, such as "Made of light, not images", and contrasts of the form "X, not Y" when X is enough.
- **Name things by what they are.** Headings say what is under them: "Installation", "Reduced motion".
- Say "you" for the developer and "the user" for the person using the app.
- Examples use realistic text, as a real app would write it. Never "Lorem ipsum" or "Foo", and no jokes.
- Nothing is copied from another company's docs.

Coding agents choose components based on `use` and `avoid`, so make them concrete: name the situation, and name the component to use instead.

## Checks

```bash
pnpm build && pnpm registry      # also writes the docs data the tests need
pnpm lint && pnpm typecheck && pnpm test && pnpm size
pnpm test:browser                # PORT=3405 pnpm test:browser runs beside another checkout
```

`apps/docs/tests/docs.spec.ts` already covers every component: accessibility rules on its docs page, no sideways scrolling, 4.5:1 text, a visible focus ring, no console errors. Your own browser test takes `test` from `../test`, which waits until a page is ready, and covers the rest:

- every key in the `keyboard` list
- where focus goes when something opens and closes
- edges of at least 3:1 for inputs, checkboxes and switches, with `edgeContrast`
- accessibility rules again with the popup open
- a form that submits the right value, if it is a form control

Then look at it. Every example has its own page at `/preview/<component>/<example>`. Take screenshots at 390 and 1440 px, zoom in on the details, and check hover, focus, open, disabled, error, high contrast mode (`forcedColors: "active"`) and 200% text. Fix what looks wrong, not only what fails.
