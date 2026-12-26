# @throwbackui/react

## 0.1.1

### Patch Changes

- 38e9f5c: The included docs, the prop descriptions and the registry descriptions are clearer. No component changed.
- 3cef361: Tiles, chat replies, tracks and hover backgrounds are now opaque. The `--tb-glass-*` and `--tb-track` tokens are solid colors, and there is a new `--tb-shade-soft` token.
  
  - Tile: the highlight of the `primary` variant follows the corners instead of sticking out of them.
  - AvatarGroup: avatars overlap less, so they no longer touch the initials next to them.
- e1be67d: Date Picker reads a date as soon as it is completely typed, instead of when the input loses focus. Before, an error in the form went away while the submit button was being pressed. The button moved, and the click was lost.
  
  `onValueChange` is now called while typing, once the date is complete. A date that more digits could still change, such as `12/25/20`, is read when the input loses focus.

## 0.1.0

### Minor Changes

- d0db29d: The first release: 29 components with a soft glass look, in a light theme. They are built on Base UI, keep the names and props of shadcn/ui, and install from npm or through the shadcn CLI.
