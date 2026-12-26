# @throwbackui/react

## 0.5.0

### Minor Changes

- 55bcdcc: Every component has a dark theme. It is on inside any element with the class `dark`, as in shadcn/ui.
  
  If your app already uses that class, the components now change with it. If you set `--tb-*` colors in `:root`, set them in `.dark` as well.
  
  There are six new tokens: `--tb-disabled` for disabled fields, `--tb-knob-top` and `--tb-knob-end` for the thumb of a Switch, and `--tb-gel-gloss-end`, `--tb-gel-gloss-fade` and `--tb-silver-gloss` for the highlight on buttons.

### Patch Changes

- fe1f0c9: Card keeps the padding you set with a class such as `p-5` when a picture or an icon is its first or last child. Before, the padding was removed on that side.
  
  The included docs say which colors to use for a few categories, such as the parts of a usage bar.
- 9b4c3e6: The package includes `dist/docs/DESIGN.md`, with the colors, type, spacing and design rules in one file for coding agents and design tools. It is also at `https://throwbackui.com/DESIGN.md`.

## 0.1.1

### Patch Changes

- 38e9f5c: The included docs, the prop descriptions and the registry descriptions are clearer. No component changed.
- 3cef361: Tiles, chat replies, tracks and hover backgrounds are now opaque. The `--tb-glass-*` and `--tb-track` tokens are solid colors, and there is a new `--tb-shade-soft` token.
  
  - Tile: the highlight of the `primary` variant follows the corners instead of sticking out of them.
  - AvatarGroup: avatars overlap less, so they no longer touch the initials next to them.
- e1be67d: Date Picker reads a date as soon as it is completely typed, instead of when the input loses focus. Before, an error in the form went away while the submit button was being pressed. The button moved, and the click was lost.
  
  `onValueChange` is now called while typing, once the date is complete. A date that more digits could still change, such as `12/25/20`, is read when the input loses focus.
- d18526d: The included docs explain how to connect a coding agent to the new MCP server at `https://throwbackui.com/mcp`.
- 1d81e13: The included docs list the tokens that were missing from the Colors and Theming pages: `--tb-danger-soft`, `--tb-danger-soft-hover` and `--tb-tracking`.
- 3af2af3: The components have their styles in projects that use Yarn's default Plug'n'Play mode. Before, Tailwind couldn't read the package there, so the classes were missing.
  
  The included docs list the install commands for pnpm, Yarn and Bun as well.

## 0.1.0

### Minor Changes

- d0db29d: The first release: 29 components with a soft glass look, in a light theme. They are built on Base UI, keep the names and props of shadcn/ui, and install from npm or through the shadcn CLI.
