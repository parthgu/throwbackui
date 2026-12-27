import type { ComponentMeta } from "../../meta";

export default {
  title: "Menubar",
  group: "Menus",
  description: "A row of menus with the commands of an app.",
  use: [
    "For an app with many commands, such as an editor, at the top of its window.",
    "To group commands under short names, such as File, Edit and View.",
    "Use the flat variant inside a card or a window.",
  ],
  avoid: [
    "For the pages of a website, use links or Mobile Menu.",
    "For one menu, use Dropdown Menu.",
    "For buttons that act with one click, use Toolbar.",
    "To find a command by typing, add Command.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "choices", title: "Checkbox and radio items", description: "The menu stays open while the user changes them." },
    { name: "in-window", title: "In a window", description: "The flat variant has no background, so the window provides it." },
    { name: "disabled", title: "Disabled", description: "Disable a single menu with `disabled` on its trigger, or all of them with `disabled` on Menubar." },
  ],
  anatomy: `
<Menubar>
  <MenubarMenu>
    <MenubarTrigger />
    <MenubarContent>
      <MenubarGroup>
        <MenubarLabel />
        <MenubarItem>
          <MenubarShortcut />
        </MenubarItem>
      </MenubarGroup>
      <MenubarSeparator />
      <MenubarCheckboxItem />
      <MenubarRadioGroup>
        <MenubarRadioItem />
      </MenubarRadioGroup>
      <MenubarSub>
        <MenubarSubTrigger />
        <MenubarSubContent>
          <MenubarItem />
        </MenubarSubContent>
      </MenubarSub>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
`,
  customize: [
    { text: "The bar is as wide as its menus. Make it fill its container with a class.", code: `<Menubar className="w-full">…</Menubar>` },
    { text: "Remove the shadow of the bar.", code: `<Menubar className="[--tb-elevation:0_0_transparent]">…</Menubar>` },
    { text: "Set the width of a menu with a class.", code: `<MenubarContent className="w-64">…</MenubarContent>` },
  ],
  keyboard: [
    ["Tab", "Moves to the bar, and out of it again. The bar is one stop."],
    ["Arrow Left, Arrow Right", "Moves along the bar. With a menu open, opens the next one."],
    ["Enter, Space, Arrow Down", "Opens the menu, on the first item."],
    ["Arrow Up, Arrow Down", "Moves through the items and wraps around at the end."],
    ["A letter", "Moves to the next item that starts with it."],
    ["Escape", "Closes the menu and returns focus to its name in the bar."],
  ],
  accessibility: [
    "It has the role `menubar`. Give it an `aria-label` that says what the commands are for.",
    "Once a menu is open, moving the pointer along the bar opens the others.",
    "`MenubarShortcut` only displays the shortcut. Your app has to handle the key press.",
    "On a narrow screen the names wrap to a second line. With more than four or five, use Dropdown Menu there.",
  ],
  props: {
    Menubar: ["disabled", "loopFocus", "modal"],
    MenubarMenu: ["open", "onOpenChange", "disabled"],
    MenubarTrigger: ["disabled"],
    MenubarItem: [
      "variant",
      "inset",
      ["onClick", "Called when the item is clicked."],
      "closeOnClick",
      "disabled",
      "render",
    ],
    MenubarCheckboxItem: ["checked", "defaultChecked", "onCheckedChange", "closeOnClick"],
    MenubarRadioGroup: ["value", "defaultValue", "onValueChange"],
    MenubarRadioItem: ["value", "closeOnClick"],
  },
  shadcn: {
    page: "menubar",
    differences: [
      "It has a `variant`. The flat one has no background.",
      "MenubarContent has an `alignOffset` of 0 and a `sideOffset` of 10.",
      "The bar wraps when the screen is too narrow for it.",
    ],
  },
  baseUi: "menubar",
  related: ["dropdown-menu", "context-menu", "toolbar", "command", "window"],
} satisfies ComponentMeta;
