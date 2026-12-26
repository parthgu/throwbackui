import type { ComponentMeta } from "../../meta";

export default {
  title: "Toolbar",
  group: "Controls",
  description: "A bar of buttons, toggles and menus that act on the same content.",
  use: [
    "For the actions of an editor, a canvas, a file list or a message.",
    "To combine different controls, such as toggles, a select and buttons, in one bar with one tab stop.",
    "Use the flat variant inside a Card or a Window, and in dense screens.",
  ],
  avoid: [
    "For two to four buttons that belong together, use Button Group.",
    "For links to the pages of a site, use a `<nav>` with links.",
    "To switch between views of the same content, use Tabs or Segmented Control.",
    "For a list of actions that opens from one button, use Dropdown Menu.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "A Toggle Group works inside a toolbar without extra parts." },
    { name: "menu", title: "With a select, a menu and a toggle", description: "Use `render` to turn a ToolbarButton into another control. For a menu, pass the ToolbarButton to its trigger." },
    { name: "search", title: "With a link and an input", description: "Put the input last. The bar wraps when there isn't enough room." },
    { name: "flat", title: "Flat", description: "The flat variant has no background, so the bar can be part of a card." },
    { name: "vertical", title: "Vertical", description: "The up and down arrow keys move between the controls." },
  ],
  anatomy: `<Toolbar>
  <ToolbarGroup>
    <ToolbarButton />
    <ToolbarButton />
  </ToolbarGroup>
  <ToolbarSeparator />
  <ToolbarLink />
  <ToolbarInput />
</Toolbar>`,
  customize: [
    { text: "Buttons are 32 px high. Use a larger size for a bar that is used on a phone, and change the corners to match.", code: `<Toolbar className="rounded-[25px]">\n  <ToolbarButton size="default">Share</ToolbarButton>\n</Toolbar>` },
    { text: "Keep the bar in view while the page scrolls.", code: `<Toolbar className="sticky top-4 z-10">…</Toolbar>` },
  ],
  keyboard: [
    ["Tab", "Moves into the toolbar, and then out of it."],
    ["Arrow keys", "Move to the next or previous control. Left and right in a row, up and down in a column."],
    ["Enter, Space", "Press the button that has focus."],
  ],
  accessibility: [
    "It has the role `toolbar`. Give it an `aria-label` that says what the controls are for.",
    "A disabled button can still get focus, so people who use a keyboard can find it.",
    "A button with only an icon needs an `aria-label`. Add a Tooltip if the icon isn't obvious.",
    "Use only one input, and put it last. In a text, the arrow keys move the cursor first, and leave the input at its end.",
  ],
  props: {
    Toolbar: [
      ["orientation", "`horizontal` or `vertical`. This also decides which arrow keys work."],
      "loopFocus",
      ["disabled", "Disables all the controls."],
    ],
    ToolbarGroup: [["disabled", "Disables the controls in the group."]],
    ToolbarButton: [
      ["render", "Another control to use instead of a Button, such as `<Toggle />`."],
      ["disabled", "Disables the button. It can still get focus."],
    ],
  },
  baseUi: "toolbar",
  related: ["button-group", "toggle-group", "toggle", "window", "dropdown-menu", "menubar"],
} satisfies ComponentMeta;
