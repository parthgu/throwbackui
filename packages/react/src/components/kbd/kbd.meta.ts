import type { ComponentMeta } from "../../meta";

export default {
  title: "Kbd",
  group: "Data display",
  description: "Shows a key or a keyboard shortcut.",
  use: [
    "To show a shortcut in help text, a Tooltip, a Button or a search field.",
    "For a list of all the shortcuts in an app.",
  ],
  avoid: [
    "In a menu, use its shortcut part, such as DropdownMenuShortcut or CommandShortcut.",
    "For a status or a count, use Badge.",
    "It only shows the shortcut. Handle the key press in your own code.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "KbdGroup keeps the keys of one shortcut together." },
    { name: "list", title: "List of shortcuts" },
    { name: "in-button", title: "In a button", description: "It takes the color of the label." },
    { name: "in-tooltip", title: "In a field and a tooltip" },
  ],
  anatomy: `<KbdGroup>
  <Kbd />
  <Kbd />
</KbdGroup>`,
  customize: [
    { text: "Change the size with classes.", code: `<Kbd className="h-7 min-w-7 text-sm">K</Kbd>` },
    { text: "For keys pressed one after the other, put a word between them.", code: `<KbdGroup>\n  <Kbd>G</Kbd>\n  <span className="text-sm">then</span>\n  <Kbd>I</Kbd>\n</KbdGroup>` },
  ],
  accessibility: [
    "It is a `<kbd>` element, and its text is read with the text around it.",
    "Screen readers read symbols such as ⌘ in different ways, or not at all. Write \"Ctrl\" and \"Esc\", or add the word with `sr-only` text next to a symbol.",
    "Shortcuts differ between systems. Show the key that works on the user's computer.",
    "In a button, the key becomes part of the button's name. If that reads badly, hide it with `aria-hidden=\"true\"` and set `aria-keyshortcuts` on the button.",
    "Screen readers don't announce a tooltip. For a shortcut in one, set `aria-keyshortcuts` on the button too.",
  ],
  shadcn: { page: "kbd", differences: ["It has a border, with a thicker one at the bottom."] },
  related: ["tooltip", "command", "dropdown-menu", "input-group"],
} satisfies ComponentMeta;
