import type { ComponentMeta } from "../../meta";

export default {
  title: "Dropdown Menu",
  group: "Menus",
  description: "A menu of actions or settings that opens from a button.",
  use: [
    "For secondary actions, behind an icon button or a labeled button.",
    "For account links, such as profile, billing and sign out.",
    "For view settings that can be turned on and off.",
  ],
  avoid: [
    "To pick a value in a form, use Select.",
    "For two to five choices that fit on the page, use Segmented Control or Radio Group.",
    "For actions that open with a right click, use Context Menu.",
    "For a row of menus, use Menubar. For a long list that needs a search field, use Command.",
    "For text, fields or anything else that is not a list of actions, use Popover.",
    "Don't hide the main action of a page in a menu. Use Button.",
  ],
  examples: [
    { name: "basic", title: "Account menu", description: "Links are items with an `<a>` in the `render` prop." },
    { name: "actions", title: "Actions on an icon button", description: "Put the destructive action last, after a separator, and give it an icon." },
    { name: "choices", title: "Checkbox and radio items", description: "Checkbox items toggle independently, and a radio group allows one choice. The menu stays open for both." },
    { name: "submenu", title: "Submenu", description: "Avoid more than one level. On small screens the submenu covers part of the menu." },
    { name: "right-to-left", title: "Right to left", description: "Wrap your app in Base UI's `DirectionProvider`. If the page has no `dir` attribute, set `dir` on the content too." },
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
    { text: "The menu is as wide as its longest item. Set a width with a class.", code: `<DropdownMenuContent className="w-64">…</DropdownMenuContent>` },
    { text: "Align it with the other end of the button.", code: `<DropdownMenuContent align="end">…</DropdownMenuContent>` },
    { text: "Keep the menu open after an action.", code: `<DropdownMenuItem closeOnClick={false}>Zoom in</DropdownMenuItem>` },
  ],
  keyboard: [
    ["Enter, Space, Arrow Down", "Opens the menu from its button, on the first item."],
    ["Arrow Up, Arrow Down", "Moves through the items and wraps around at the end."],
    ["Home, End", "Moves to the first or last item."],
    ["A letter", "Moves to the next item that starts with it."],
    ["Enter, Space", "Activates the item."],
    ["Arrow Right, Arrow Left", "Opens and closes a submenu. The other way around in a right to left layout."],
    ["Escape", "Closes the menu and returns focus to its button."],
  ],
  accessibility: [
    "A button with only an icon needs an `aria-label` that says what the actions are for.",
    "A `DropdownMenuLabel` has to be inside a `DropdownMenuGroup` or a `DropdownMenuRadioGroup`, which it names.",
    "Don't rely on red to mark a destructive item. Use a clear label and an icon.",
    "`DropdownMenuShortcut` only displays the shortcut. Your app has to handle the key press.",
    "Don't put fields or buttons inside menu items.",
  ],
  props: {
    DropdownMenu: ["open", "defaultOpen", "onOpenChange", "modal"],
    DropdownMenuTrigger: ["render", "openOnHover"],
    DropdownMenuItem: [
      "variant",
      "inset",
      ["onClick", "Called when the item is clicked."],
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
      "The menu is as wide as its longest item, and at least as wide as its button. In shadcn/ui it is exactly as wide as the button.",
      "Submenus open to `inline-end` instead of `right`, so they also work right to left. They have an `alignOffset` of -6 and a `sideOffset` of 2.",
    ],
  },
  baseUi: "menu",
  related: ["context-menu", "menubar", "command", "popover", "dialog", "tooltip", "select"],
} satisfies ComponentMeta;
