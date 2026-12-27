# @throwbackui/react

## 1.0.0

### Major Changes

- 9b1c52c: The first stable version. The components are the same as in 0.8.0.
  
  From now on, only a new major version, such as 2.0, can break your code. [What stays the same](https://throwbackui.com/docs/releases#what-stays-the-same) lists the names, props and tokens this is about.
  
  To update from 0.8, install `@throwbackui/react@latest`, because a range such as `^0.8.0` doesn't include 1.0.0. If you use 0.7 or older, read the changes in 0.8.0 first.

## 0.8.0

### Minor Changes

- b1343ba: The names and props that 1.0 will keep.
  
  Changes that can need an update in your code:
  
  - Input OTP: `ref` is now the first slot instead of the element around the slots, as in shadcn/ui. For the element around them, use `ref.current.closest("[data-slot=input-otp]")`.
  - Input OTP: a code that is too short is no longer valid when you use `pattern`, so the form isn't sent. It already worked this way without a `pattern`.
  - Prompt Input: a message with an attachment can be sent without text, so `onSubmit` can get an empty string. Check for that if your server needs text.
  - Dialog: `modal={false}` no longer shows an overlay, because the page behind it can still be used. To keep it, add `<DialogPortal><DialogOverlay className="pointer-events-none" /></DialogPortal>` before DialogContent.
  - Alert Dialog: the portal and the overlay have the slots `alert-dialog-portal` and `alert-dialog-overlay`. Change CSS or tests that look for `dialog-portal` or `dialog-overlay`.
  - Alert: children other than an icon, AlertTitle, AlertDescription and AlertAction go below each other in the column of the text. Remove a `col-start-2` you added for that.
  - Date Picker: `readDate` is no longer exported. It was never documented.
  - The files that components share are in `internal`, which can't be imported.
  
  New props:
  
  - For text in other languages: `closeLabel` on DialogContent, DialogFooter, CommandDialog, Sidebar and Toaster, `label` on Sidebar and Toaster, `triggerLabel` and `clearLabel` on ComboboxInput, and `removeLabel` on ComboboxChip.
  - Date Picker: `open`, `defaultOpen`, `onOpenChange` and `buttonVariant`. `value` and `defaultValue` can be `null`.
  - Message Scroller and Tool export their types, such as `MessageScrollerScrollOptions` and `ToolState`.
  
  Fixes:
  
  - A `ref` on CommandItem, VoiceWave or Confirmation no longer breaks it.
  - Slider and Separator take a size from `className`, such as `w-48` or `self-center`.
  - `className` is kept together with `render` on AlertDialogCancel, ToolbarInput, NumberFieldGroup, NumberFieldIncrement and NumberFieldDecrement.
  - Prompt Input: an `id` on the textarea keeps its FieldLabel connected.
  - Toggle Group: `onValueChange` is typed with every value, and not only with those in `defaultValue`.
  - Tool: a state it doesn't know, or a BigInt in the output, no longer throws. An empty output shows nothing.
  - Field: `validate` and `validationMode` on a choice inside a named Field no longer end up in the HTML.
  - New slots: `toast-icon`, `hover-card-portal`, `window-close`, `window-minimize` and `window-zoom`.
- 46e4dc8: Fixes for people who use a keyboard or a screen reader:
  
  - A form reset no longer takes the focus out of Checkbox, Radio Group, Switch, Slider, Segmented Control, Select, Combobox, Number Field and Input OTP. React resets a form by itself after a form action. A control that names its form with `form` is reset too.
  - Drawer: with `snapPoints`, everything can be scrolled into view without dragging. The arrow keys scroll a long text as soon as it opens.
  - Sidebar: the trigger has `aria-expanded` and gets the focus when the shortcut closes the sidebar from the inside. The Close button on phones is visible while it has focus.
  - Popover: there is a new part, `PopoverClose`. A `modal` popover needs it to keep the keyboard inside.
  - Toast: closing the last toast gives the focus back, also to someone who reached it with Tab. A toast with only a description has a name.
  - Command: `data-checked` sets `aria-checked`. Remove hidden text that says the same, or it is read twice.
  - Input OTP: the help text and error of a Field describe the slots. `aria-labelledby`, and an `aria-label` on the first slot, name the first slot.
  - Combobox: in a Field, the arrow button is called "Show options" again. A chip is a `group`.
  - Calendar and Date Picker: the arrow keys follow `DirectionProvider`.
  - Voice Wave can be named with `aria-labelledby`, and ConfirmationTitle can have an `id`.
  - Tool: JSON keeps its direction in a right-to-left page.
  - Message Scroller: the browser no longer logs "ResizeObserver loop completed with undelivered notifications" while text streams in. The text stays in place when something above a new question gets smaller, and Shift + Space stops following a response. The space below a new question is now a bottom margin on the content instead of a minimum height.
  - Reasoning: when it closes by itself, focus moves from the text to the trigger.
  - Confirmation: the description describes the group.
  - Table: a table that scrolls sideways is a region with the name of the table.

### Patch Changes

- edf4565: The included docs have a new page about right-to-left layouts, and say what stays the same after 1.0. The props tables show the values a prop takes, such as the states of Tool, and descriptions that didn't match the code are corrected.

## 0.7.2

### Patch Changes

- 4cdee76: The page scrolls on when the pointer is over a Prompt Input, Scroll Area, Message Scroller, Command or Sidebar that can't scroll any further. These boxes stopped it before, in Chrome even when they had nothing to scroll. For a chat that fills the screen, `overscroll-contain` on MessageScrollerViewport brings the old behavior back.
- ce0d482: To keep a Sidebar inside a part of the page, use `transform-gpu` on the provider instead of `contain-layout`. In Safari, its rows didn't react to the pointer after the page had scrolled. A Sidebar that is as tall as the window isn't affected.

## 0.7.1

### Patch Changes

- ff62f00: Message Scroller keeps up with fast responses. When lines came in faster than the browser paints, it could fall a few lines behind and stop before the end. A picture that loads above while the user scrolls no longer moves the text either.

## 0.7.0

### Minor Changes

- faa4cba: There are six new components for AI apps. They take plain props and don't depend on an AI library:
  
  - Message Scroller: a list of messages that follows a response while it streams and keeps the user's place. It has the parts, props and hooks of shadcn/ui.
  - Voice Wave: bars that move with a microphone, with a volume you measure, or by themselves.
  - Tool: a tool call with its state, and its input and output when opened.
  - Reasoning: the thoughts of a model, open while it thinks and closed when it is done.
  - Confirmation: asks before an agent does something, and shows the answer afterwards.
  - Agent Cursor: a pointer with a name that shows where an agent is working.
- 5ef6bbc: Badge, Alert, menus, lists and Sidebar look more like the rest of the library. Names, parts and props are the same.
  
  - Badge and Alert have a thin border in the color of their text, a little light at the top and a little shade at the bottom. Outline, ghost and link badges stay as they were.
  - The highlighted row in Dropdown Menu, Context Menu, Menubar, Select, Combobox and Command has the same finish, and so does the open page in Sidebar and the chips of Combobox.
  - Menus, popovers, dialogs, drawers and toasts have a slightly stronger border, the same as a Tile.
  
  There are three new utilities: `tb-satin` for this finish, and `tb-row` and `tb-row-on` for the rows. If you installed with shadcn, update the theme together with the components.

### Patch Changes

- d1f32f2: In the dark theme, blue and red buttons are slightly darker. Text on a pressed red button, and on the smallest blue button under the pointer, was just below the 4.5:1 contrast minimum.

## 0.6.0

### Minor Changes

- f4c47d9: There are ten new components, with the parts and props of shadcn/ui:
  
  - Breadcrumb: links to the levels above the current page.
  - Pagination: links to the pages of a list. A link without an `href` is disabled.
  - Sidebar: the navigation of an app. It closes completely or down to its icons, and opens as a drawer on phones.
  - Separator: a line between two pieces of content.
  - Scroll Area: a scrolling container with the same scroll bars in every browser.
  - Alert: a message on the page, with an optional button.
  - Progress: a bar for a task, also without a known length. It has a flat variant for tables.
  - Skeleton: a placeholder for content that is still loading.
  - Table: rows and columns of data. The plain variant goes inside a Card or a Window.
  - Kbd: a key or a keyboard shortcut.
- 2558c7c: There are seven new components, with the parts and main props of shadcn/ui:
  
  - Alert Dialog: a question the user has to answer first. A click outside doesn't close it.
  - Drawer: a panel that slides in from an edge of the screen and can be swiped away. It can stop at several heights.
  - Hover Card: a preview of a link on hover or keyboard focus.
  - Context Menu: a menu that opens with a right click or a long press.
  - Menubar: a row of menus for the commands of an app.
  - Command: a search field with a list of commands, also in a dialog. It runs on Base UI and doesn't need the `cmdk` package.
  - Combobox: an input that filters a list of options, to pick one or several.
- 1de730a: There are six new components:
  
  - Window: a frame with a title bar, for a screenshot, an editor or a demo.
  - Toggle: a button that stays pressed. It has the variants and sizes of Toggle Group.
  - Input Group: an input or a text area with an icon, text or buttons inside its border.
  - Number Field: a number input with buttons to change the value.
  - Input OTP: one box for each character of a code. It has the parts and main props of shadcn/ui and doesn't need the `input-otp` package.
  - Toolbar: a row of controls that takes one Tab stop. The arrow keys move between the controls.
  
  The new `--tb-window-*` tokens are the colors of the three dots in the title bar of a Window.

### Patch Changes

- 6229a6e: The blue of buttons and selected days is slightly darker in the dark theme, so the text keeps a contrast of 4.5:1 while the pointer is on them.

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
