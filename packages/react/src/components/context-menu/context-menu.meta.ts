import type { ComponentMeta } from "../../meta";

export default {
  title: "Context Menu",
  group: "Menus",
  description: "A menu of actions that opens with a right click or a long press.",
  use: [
    "As a shortcut to the actions on an item, such as a file, a row or a photo.",
    "On a canvas or an editor, where the pointer is already in the right place.",
    "Together with a visible button that has the same actions, because nothing on the page shows that the menu is there.",
  ],
  avoid: [
    "For actions that people need to find, use Dropdown Menu on a button.",
    "For the commands of a whole app, use Menubar or Command.",
    "Don't replace the browser's own menu on text or links, where people expect to copy or open them.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "list", title: "On a list", description: "Each row also has a button with the same actions, for people who use a keyboard or don't know about the menu." },
    { name: "choices", title: "Checkbox and radio items", description: "The menu stays open while the user changes them." },
    { name: "submenu", title: "Submenu", description: "Avoid more than one level." },
  ],
  anatomy: `
<ContextMenu>
  <ContextMenuTrigger />
  <ContextMenuContent>
    <ContextMenuGroup>
      <ContextMenuLabel />
      <ContextMenuItem>
        <ContextMenuShortcut />
      </ContextMenuItem>
    </ContextMenuGroup>
    <ContextMenuSeparator />
    <ContextMenuCheckboxItem />
    <ContextMenuRadioGroup>
      <ContextMenuRadioItem />
    </ContextMenuRadioGroup>
    <ContextMenuSub>
      <ContextMenuSubTrigger />
      <ContextMenuSubContent>
        <ContextMenuItem />
      </ContextMenuSubContent>
    </ContextMenuSub>
  </ContextMenuContent>
</ContextMenu>
`,
  customize: [
    { text: "The trigger is a `div`. Use `render` to make it another element.", code: `<ContextMenuTrigger render={<li />}>…</ContextMenuTrigger>` },
    { text: "Show which item the menu belongs to while it is open.", code: `<ContextMenuTrigger className="data-popup-open:bg-tb-track">…</ContextMenuTrigger>` },
    { text: "The menu is as wide as its longest item. Set a width with a class.", code: `<ContextMenuContent className="w-64">…</ContextMenuContent>` },
  ],
  keyboard: [
    ["Menu key, Shift + F10", "Opens the menu, if something inside the area has focus."],
    ["Arrow Up, Arrow Down", "Moves through the items and wraps around at the end."],
    ["Home, End", "Moves to the first or last item."],
    ["A letter", "Moves to the next item that starts with it."],
    ["Enter, Space", "Activates the item."],
    ["Arrow Right, Arrow Left", "Opens and closes a submenu. The other way around in a right to left layout."],
    ["Escape", "Closes the menu."],
  ],
  accessibility: [
    "Many keyboards have no key for this menu, and the area itself can't get focus. Offer every action somewhere else too, such as in a Dropdown Menu.",
    "Text in the area can't be selected, so a long press on a phone opens the menu.",
    "A `ContextMenuLabel` has to be inside a `ContextMenuGroup` or a `ContextMenuRadioGroup`, which it names.",
    "Don't rely on red to mark a destructive item. Use a clear label and an icon.",
  ],
  props: {
    ContextMenu: ["onOpenChange", "disabled"],
    ContextMenuTrigger: ["render"],
    ContextMenuItem: [
      "variant",
      "inset",
      ["onClick", "Called when the item is clicked."],
      "closeOnClick",
      "disabled",
      "render",
    ],
    ContextMenuCheckboxItem: ["checked", "defaultChecked", "onCheckedChange", "closeOnClick"],
    ContextMenuRadioGroup: ["value", "defaultValue", "onValueChange"],
    ContextMenuRadioItem: ["value", "closeOnClick"],
  },
  shadcn: {
    page: "context-menu",
    differences: [
      "The parts are those of Dropdown Menu, so both menus always look the same.",
      "Menus open to `inline-end` instead of `right`, so they also work right to left. `data-side` has that value too. Submenus have an `alignOffset` of -6 and a `sideOffset` of 2.",
    ],
  },
  baseUi: "context-menu",
  related: ["dropdown-menu", "menubar", "command"],
} satisfies ComponentMeta;
