import type { ComponentMeta } from "../../meta";

export default {
  title: "Dropdown Menu",
  group: "Menus",
  description: "A list of actions or settings that opens from a button.",
  use: [
    "Keep actions that are used less often out of sight, behind a button with an icon or a name.",
    "Collect the links of an account: profile, billing and signing out.",
    "Let people turn settings of a view on and off without leaving it.",
  ],
  avoid: [
    "To pick a value in a form, use Select.",
    "For two to five choices that fit on the page, use Segmented Control or Radio Group.",
    "For text, fields or anything else that is not a list of actions, use Popover.",
    "Don't hide the main action of a page in a menu. Use Button.",
  ],
  examples: [
    { name: "basic", title: "Account menu", description: "Links are items with an `<a>` in the `render` prop." },
    { name: "actions", title: "Actions on an icon button", description: "Put the destructive action last, after a separator, and give it an icon." },
    { name: "choices", title: "Settings and choices", description: "Checkbox items turn on and off by themselves. In a radio group, one is chosen. The menu stays open for both." },
    { name: "submenu", title: "Submenu", description: "One level is enough. On a narrow screen the submenu covers part of the menu." },
    { name: "right-to-left", title: "Right to left", description: "Tell Base UI the direction with its `DirectionProvider`, once for the whole app. Without `dir` on the page itself, the content needs it too." },
  ],
  anatomy: `
<DropdownMenu>
  <DropdownMenuTrigger />
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuLabel />
      <DropdownMenuItem>
        <DropdownMenuShortcut />
      </DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuCheckboxItem />
    <DropdownMenuRadioGroup>
      <DropdownMenuRadioItem />
    </DropdownMenuRadioGroup>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger />
      <DropdownMenuSubContent>
        <DropdownMenuItem />
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  </DropdownMenuContent>
</DropdownMenu>
`,
  customize: [
    { text: "The menu is as wide as its longest row. Set a width with a class.", code: `<DropdownMenuContent className="w-64">…</DropdownMenuContent>` },
    { text: "Line it up with the other end of the button.", code: `<DropdownMenuContent align="end">…</DropdownMenuContent>` },
    { text: "Keep the menu open after an action.", code: `<DropdownMenuItem closeOnClick={false}>Zoom in</DropdownMenuItem>` },
  ],
  keyboard: [
    ["Enter, Space, Arrow Down", "Opens the menu from its button, on the first row."],
    ["Arrow Up, Arrow Down", "Moves through the rows, and around again at the end."],
    ["Home, End", "Moves to the first or last row."],
    ["A letter", "Moves to the next row that starts with it."],
    ["Enter, Space", "Presses the row."],
    ["Arrow Right, Arrow Left", "Opens and closes a submenu. The other way around in a right to left layout."],
    ["Escape", "Closes the menu and returns focus to its button."],
  ],
  accessibility: [
    "A button with only an icon needs an `aria-label` that says what the actions are for.",
    "A `DropdownMenuLabel` has to be inside a `DropdownMenuGroup` or a `DropdownMenuRadioGroup`, which it names.",
    "Red alone doesn't say that a row deletes something. Use a clear word and an icon.",
    "`DropdownMenuShortcut` only shows the keys. Your app has to listen for them.",
    "The rows are menu items, so don't put fields or buttons inside them.",
  ],
  props: {
    DropdownMenu: ["open", "defaultOpen", "onOpenChange", "modal"],
    DropdownMenuTrigger: ["render", "openOnHover"],
    DropdownMenuItem: [
      "variant",
      "inset",
      ["onClick", "Runs when the row is pressed."],
      "closeOnClick",
      "disabled",
      "render",
    ],
    DropdownMenuCheckboxItem: ["checked", "defaultChecked", "onCheckedChange", "closeOnClick"],
    DropdownMenuRadioGroup: ["value", "defaultValue", "onValueChange"],
    DropdownMenuRadioItem: ["value", "closeOnClick"],
  },
  shadcn: {
    page: "dropdown-menu",
    differences: [
      "The menu is as wide as its longest row, and at least as wide as its button. In shadcn/ui it is exactly as wide as the button.",
      "Submenus open to `inline-end` instead of `right`, so they also work right to left.",
    ],
  },
  baseUi: "menu",
  related: ["popover", "dialog", "tooltip", "select"],
} satisfies ComponentMeta;
