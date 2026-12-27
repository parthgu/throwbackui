import type { ComponentMeta } from "../../meta";

export default {
  title: "Combobox",
  group: "Pickers",
  description: "An input that filters a list of options, to pick one or several.",
  use: [
    "To pick from a long list of known options, such as a country, a city or a person.",
    "For an input with autocomplete, when only the listed options are allowed.",
    "To pick several options, which are then shown as chips.",
    "Next to inputs in a form. It has the same height, corners and border.",
  ],
  avoid: [
    "For fewer than about fifteen options, use Select.",
    "For two to four short options, use Segmented Control or Radio Group, so all of them are visible.",
    "For text that doesn't have to be in the list, use Input.",
    "To run an action instead of picking a value, use Command.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "Pass the options as `items`, and a function to ComboboxList that renders one." },
    { name: "form", title: "In a form", description: "Items can be `{ value, label }`. The label is shown and searched, and the value is submitted. `showClear` adds a button that clears it." },
    { name: "multiple", title: "Several values", description: "Set `multiple` and use ComboboxChips instead of ComboboxInput. Pass the anchor, so the list is as wide as the box." },
    { name: "groups", title: "Groups", description: "Each group has its own `items`. Groups without a match are hidden." },
    { name: "button", title: "On a button", description: "Put the ComboboxInput inside the ComboboxContent. The button looks like a Select. Use `render` for another button." },
    { name: "disabled", title: "Disabled" },
  ],
  anatomy: `
<Combobox items={items}>
  <ComboboxInput />
  <ComboboxContent>
    <ComboboxEmpty />
    <ComboboxList>
      {(item) => <ComboboxItem key={item} value={item} />}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
  customize: [
    { text: "It fills its container, like an Input. Set a width with a class.", code: `<ComboboxInput className="max-w-xs" />` },
    { text: "Highlight the first match while typing, so Enter picks it.", code: `<Combobox items={items} autoHighlight>…</Combobox>` },
    { text: "Items with other property names need functions for their label and value.", code: `<Combobox\n  items={users}\n  itemToStringLabel={(user: User) => user.name}\n  itemToStringValue={(user: User) => user.id}\n>…</Combobox>` },
    { text: "The list is at most 320 px high. Change it with a class.", code: `<ComboboxContent className="max-h-60">…</ComboboxContent>` },
  ],
  keyboard: [
    ["Any text", "Opens the list and filters it."],
    ["Arrow Down, Arrow Up", "Opens the list, and moves through the options."],
    ["Enter", "Picks the highlighted option."],
    ["Escape", "Closes the list. When it is already closed, clears the value."],
    ["Arrow Left, Arrow Right", "With several values, moves from the start of the input to the chips, and between them."],
    ["Backspace, Delete", "Removes the focused chip. In an empty input, Backspace removes the last one."],
  ],
  accessibility: [
    "Give it an accessible name. Use a Field, connect a `<label>` with `htmlFor` and an `id` on the input, or add an `aria-label` to the input. A placeholder doesn't count as a name.",
    "With the input inside the popup, name both: the ComboboxTrigger with what it picks, and the ComboboxInput with what it searches.",
    "ComboboxEmpty is announced when nothing matches. Put it next to the ComboboxList, not inside it.",
    "Give each ComboboxChip an `aria-label` with its text, so it is read without the remove button, and a `removeLabel` that says what it removes, such as `Remove Baking`.",
    "The buttons in the input are named Clear and Show options. Change them with `triggerLabel` and `clearLabel`.",
    "Each chip is a `group`, which the arrow keys can reach.",
    "With `aria-invalid`, or an error in the Field, the border turns red and thicker. Always show an error message too.",
  ],
  props: {
    Combobox: [
      ["items", "The options, or groups with their own `items`."],
      ["value", "The controlled value."],
      ["defaultValue", "The initial value, when uncontrolled."],
      ["onValueChange", "Called with the new value when an option is picked."],
      ["multiple", "Allows several options to be picked. The value is then an array."],
      ["autoHighlight", "Highlights the first match while typing."],
      ["name", "The name of the value in a form."],
      "required",
      ["disabled", "Disables the combobox."],
      "filter",
      "itemToStringLabel",
      "itemToStringValue",
      "isItemEqualToValue",
      "inputValue",
      "onInputValueChange",
      "open",
      "onOpenChange",
    ],
    ComboboxInput: [["placeholder", "A hint shown while the input is empty. It doesn't replace a label."], ["disabled", "Disables the input and its buttons."]],
    ComboboxValue: [["placeholder", "Shown until an option is picked."], ["children", "A function that renders the value."]],
    ComboboxItem: [["value", "The item it stands for, from `items`."], ["disabled", "Disables the option."]],
    ComboboxTrigger: ["render"],
  },
  shadcn: {
    page: "combobox",
    differences: [
      "ComboboxTrigger looks like a Select. In shadcn/ui it has no style of its own.",
      "The list is as wide as the whole input, so it needs no anchor without chips.",
    ],
  },
  baseUi: "combobox",
  related: ["select", "command", "input", "field"],
} satisfies ComponentMeta;
