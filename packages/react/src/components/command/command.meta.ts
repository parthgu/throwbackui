import type { ComponentMeta } from "../../meta";

export default {
  title: "Command",
  group: "Menus",
  description: "A search field with a list of commands that gets shorter as you type.",
  use: [
    "For a command palette that opens with a shortcut, such as ⌘K, in an app with many pages and actions.",
    "For a list of actions that is too long to read through.",
    "Put it in a CommandDialog to open it over the page.",
  ],
  avoid: [
    "To pick a value in a form, use Combobox. It submits the value and works with Field.",
    "For up to about ten actions, use Dropdown Menu.",
    "Don't make it the only way to reach a page or an action. Many people never open it.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "`keywords` are other words that find an item." },
    { name: "dialog", title: "In a dialog", description: "Open it from a button too, because a shortcut is easy to miss. Close it in `onSelect`." },
    { name: "checked", title: "With check marks", description: "Set `data-checked` to show a check mark, and add hidden text for screen readers." },
    { name: "scrolling", title: "Long list", description: "The list scrolls and the field stays in place. Accents don't matter, so “malmo” finds Malmö." },
  ],
  anatomy: `
<Command>
  <CommandInput />
  <CommandList>
    <CommandGroup>
      <CommandItem>
        <CommandShortcut />
      </CommandItem>
    </CommandGroup>
    <CommandSeparator />
  </CommandList>
  <CommandEmpty />
</Command>
`,
  customize: [
    { text: "The list is at most 320 px high. Change it with a class.", code: `<CommandList className="max-h-96">…</CommandList>` },
    { text: "Decide yourself which items match. Return 0 to hide an item.", code: `<Command filter={(value, search) => (value.startsWith(search) ? 1 : 0)}>…</Command>` },
    { text: "Show results from a server. Turn the filter off and render the items yourself.", code: `<Command shouldFilter={false}>\n  <CommandInput value={search} onValueChange={setSearch} />\n  …\n</Command>` },
  ],
  keyboard: [
    ["Arrow Up, Arrow Down", "Moves the highlight. Focus stays in the field."],
    ["Enter", "Runs the highlighted item."],
    ["Escape", "Closes the dialog, if it is in one."],
  ],
  accessibility: [
    "The field is a `combobox` that controls a `listbox`. Name it with `label` on Command. A placeholder doesn't count as a name.",
    "The first item is always highlighted, so Enter runs it after typing.",
    "Screen readers announce the text of CommandEmpty when nothing matches.",
    "`data-checked` also tells screen readers whether an item is checked.",
    "`CommandShortcut` only displays the shortcut. Your app has to handle the key press.",
  ],
  props: {
    CommandDialog: ["open", "defaultOpen", "onOpenChange"],
    CommandInput: [["placeholder", "A hint shown while the field is empty. It doesn't replace the `label` on Command."], "disabled"],
    CommandItem: ["disabled"],
  },
  shadcn: {
    page: "command",
    differences: [
      "It is built on Base UI instead of `cmdk`, so there is no extra package to install.",
      "Items keep their order. In shadcn/ui the best match moves to the top.",
      "An item matches when it contains every word of the search. In shadcn/ui the letters can also be apart.",
      "`filter` hides an item when it returns 0. Other numbers don't change the order.",
      "`data-highlighted` marks the highlighted item, where `cmdk` has `data-selected`. The slot of the field is `input-group-control`.",
      "`vimBindings` and `disablePointerSelection` on Command, `label` on CommandList, `value` and `forceMount` on CommandGroup, and `asChild` don't exist. CommandList takes an `aria-label`.",
      "`value` and `defaultValue` on Command aren't supported. `onValueChange` is called with the highlighted item.",
    ],
  },
  baseUi: "autocomplete",
  related: ["combobox", "dropdown-menu", "dialog", "menubar"],
} satisfies ComponentMeta;
