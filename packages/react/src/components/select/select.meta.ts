import type { ComponentMeta } from "../../meta";

export default {
  title: "Select",
  group: "Pickers",
  description: "Picks one option from a dropdown list.",
  use: [
    "To pick one of about five to fifteen known options, such as a role, a status or a language.",
    "Next to inputs in a form. It has the same height, corners and border.",
    "Use the small size in toolbars and above tables.",
  ],
  avoid: [
    "For two to four short options, use Segmented Control, so all of them are visible.",
    "For a long list that people search by typing, use Combobox.",
    "When each option needs a sentence of explanation, use Radio Group.",
    "To run an action from a list, such as rename or delete, use Dropdown Menu.",
    "To pick a date, use Date Picker.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "form", title: "In a form", description: "The Field provides the name and label, and shows an error until an option is picked." },
    { name: "groups", title: "Groups", description: "Group options with labels and separators. Single options can be disabled." },
    { name: "long", title: "Long list", description: "Long lists scroll and long labels are truncated. Type a few letters to jump to an option." },
    { name: "sizes", title: "Sizes" },
    { name: "disabled", title: "Disabled" },
  ],
  anatomy: `
<Select items={items}>
  <SelectTrigger>
    <SelectValue placeholder="Pick one" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel />
      <SelectItem />
    </SelectGroup>
    <SelectSeparator />
    <SelectItem />
  </SelectContent>
</Select>`,
  customize: [
    { text: "The button is as wide as its text. Set a width, or make it fill its container like an Input.", code: `<SelectTrigger className="w-full">` },
    { text: "Open the list below the button instead of over it.", code: `<SelectContent alignItemWithTrigger={false} align="start">` },
    { text: "The list is as wide as the longest label, up to 384 px. Change the limit with a class.", code: `<SelectContent className="max-w-64">` },
  ],
  keyboard: [
    ["Enter, Space", "Opens the list. In the list, picks the highlighted option."],
    ["Down, Up", "Opens the list. In the list, moves to the next or the previous option."],
    ["Home, End", "Goes to the first or the last option."],
    ["A letter", "Goes to the next option that starts with what you type. With the list closed, it picks that option."],
    ["Escape", "Closes the list without changing the value."],
  ],
  accessibility: [
    "Give it an accessible name. Use a Field, connect a `<label>` with `htmlFor` and an `id` on the SelectTrigger, or add an `aria-label` to the SelectTrigger. A placeholder doesn't count as a name.",
    "Pass `items` to Select, as an object or as a list of `{ value, label }`. SelectValue then shows the label right away, including in server-rendered HTML. Without it, the raw value is shown.",
    "Focus moves into the list when it opens, and back to the button when it closes.",
    "The selected option has a check mark and is announced as selected.",
    "With `aria-invalid`, or an error in the Field, the border turns red and thicker. Always show an error message too.",
  ],
  props: {
    Select: [
      ["items", "The labels that SelectValue shows, as an object or as a list of `{ value, label }`."],
      ["value", "The controlled value."],
      ["defaultValue", "The initial value, when uncontrolled."],
      ["onValueChange", "Called with the new value when an option is picked."],
      ["name", "The name of the value in a form."],
      "required",
      ["disabled", "Disables the select."],
      ["readOnly", "Shows the value, but it can't be changed."],
      ["multiple", "Allows several options to be picked. The value is then an array."],
      ["open", "The controlled open state."],
      ["onOpenChange", "Called when the list opens or closes."],
    ],
    SelectValue: [["placeholder", "Shown until an option is picked."], ["children", "A function that renders the value."]],
    SelectContent: [
      ["alignItemWithTrigger", "Opens the list over the button, with the selected option in the same place. On touch screens, or without enough room, it opens beside the button."],
      ["side", "Which side of the button the list opens on, when it doesn't open over it."],
      ["align", "How the list lines up with the button, when it doesn't open over it."],
      ["sideOffset", "The gap between the button and the list, in pixels."],
      ["alignOffset", "Moves the list along the button, in pixels."],
    ],
    SelectItem: [["value", "The value of this option."], ["disabled", "Disables the option."], ["label", "The text to match when typing, if the option contains more than plain text."]],
  },
  shadcn: {
    page: "select",
    differences: [
      "The list grows to fit its longest label. In shadcn/ui it is always as wide as the button.",
      "Labels that are too long are truncated.",
    ],
  },
  baseUi: "select",
  related: ["combobox", "radio-group", "segmented-control", "dropdown-menu", "field"],
} satisfies ComponentMeta;
