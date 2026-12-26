---
name: throwbackui
description: Builds interfaces with Throwback UI, a library of glossy React components (npm package @throwbackui/react, or shadcn registry parthgu/throwbackui). Use it when a project imports from @throwbackui/react, has components with tb- classes or --tb- tokens, or when someone asks for Throwback UI or its glass and gel look. Covers setup, which component to use, how to compose the parts, and the design rules.
---

# Throwback UI

React components for React 19 and Tailwind CSS 4, built on Base UI. Components that are also in shadcn/ui have the same names, parts and props, so what you know about its Base UI version mostly applies. The differences are listed on each component's page.

## 1. Find out how it is installed

| What you see | Install | Import from |
| --- | --- | --- |
| `@throwbackui/react` in `package.json` | npm | `@throwbackui/react/button` |
| A `components.json`, and `tb-` classes in the UI folder | shadcn | The project's own alias, such as `@/components/ui/button` |
| Neither | See below | |

Use the method the project already uses. Never mix both.

**New to the project?** If there is a `components.json`, use shadcn. If not, use npm.

```bash
# shadcn: copies the source and the theme into the project
npx shadcn@latest add parthgu/throwbackui/button

# npm
npm install @throwbackui/react @base-ui/react
```

Use the project's package manager. The lockfile shows which one it is:

| Lockfile | Instead of `npx` | Instead of `npm install` |
| --- | --- | --- |
| `pnpm-lock.yaml` | `pnpm dlx` | `pnpm add` |
| `yarn.lock` | `yarn dlx`, or `npx` with Yarn 1 | `yarn add` |
| `bun.lock` or `bun.lockb` | `bunx --bun` | `bun add` |

With the npm package, add the styles once, in the main CSS file:

```css
@import "tailwindcss";
@import "@throwbackui/react/styles.css";
```

There is no `@throwbackui/react` root import. Every component has its own path.

## 2. Choose the component

Read [references/components.md](references/components.md). It says when to use each component, and what to use instead.

## 3. Read its page before you write the code

The page has the parts, the props and working examples. Use the first of these that you have:

1. `node_modules/@throwbackui/react/dist/docs/components/<name>.md`, which matches the installed version
2. The `get_component` tool of the Throwback UI MCP server, if it is connected
3. `https://throwbackui.com/docs/components/<name>.md`

Don't guess a prop from memory. If a component is missing from the list, build it from plain elements and the tokens, and say so. `DESIGN.md` has the tokens, sizes and rules for that. It is in `node_modules/@throwbackui/react/dist/docs/DESIGN.md` and at `https://throwbackui.com/DESIGN.md`.

## 4. Follow the design rules

Controls are glossy. Badges, alerts and highlighted rows have a weak gradient called satin, which the components already include. Everything else is flat.

- **One blue button per view.** `<Button>` is the main action. Every other button is `variant="secondary"` or `"outline"`, and `"ghost"` in dense layouts. `"destructive"` is only for deleting.
- **Cards, tables, text and the page stay flat.** Don't put gloss or glass on a large surface.
- **Two colors.** Blue for the main action and active controls, red for destructive actions and errors. No green for success and no yellow for warnings: use an icon and words. For a few categories, such as the parts of a usage bar, use `bg-tb-link`, `bg-(--tb-gel-low)`, `bg-tb-ink` and `bg-tb-edge-strong`, in that order, and label each one.
- **Colors, corners and shadows come from the tokens.** Use `bg-tb-canvas` for the page, `bg-tb-surface` for cards, `border-tb-line` for hairlines, `text-tb-ink` and `text-tb-ink-muted` for text, `rounded-(--tb-radius-tile)` for cards and tiles, `rounded-(--tb-radius-field)` for fields. Don't write a hex value, a Tailwind palette color such as `bg-blue-500`, or a shadow of your own.
- **Text on the page** is `text-tb-ink`, with `tracking-(--tb-tracking)`. Two weights: regular and medium.
- **Light and dark.** Both themes come from the tokens. The dark one is on inside any element with the class `dark`, usually `<html>`. Don't add `dark:` classes for colors that have a token.

To theme the whole app, change the `--tb-*` variables in `:root` and `.dark`, not each component.

## 5. Compose the parts correctly

- **Another element as a trigger or a button:** the `render` prop, not `asChild`. `<DialogTrigger render={<Button variant="secondary" />}>Open</DialogTrigger>`
- **A link that looks like a button:** `<a className={buttonVariants()} href="…">`, not a Button with a click handler.
- **Form fields:** put Input, Textarea, Select, Checkbox and the others in a `Field` with a `FieldLabel`. It connects the label, the description and the error for screen readers. In a list of checkboxes or radio buttons, every option gets its own `Field`.
- **Toasts:** put one `<Toaster />` in the root layout. Then call `toast.add({ title: "Saved" })` from anywhere, including outside React.
- **Icons:** any icon set works. Don't set a size inside Button, because it sizes icons automatically. A button with only an icon needs an `aria-label`.
- **Dialogs, menus and popovers** render at the end of the page. Don't add a `z-index` or an overlay.
- **Server components:** pages can stay on the server. Put `"use client"` only in the files that hold state or handlers.

## 6. Check it

- One blue button in view, no hard-coded colors, no gloss on large surfaces.
- Every control has a visible label or an `aria-label`.
- It works at 320 px wide without sideways scrolling, and by keyboard alone.
