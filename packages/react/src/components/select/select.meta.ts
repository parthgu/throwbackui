import type { ComponentMeta } from "../../meta";

export default {
  title: "Select",
  group: "Pickers",
  description: "Picks one option from a list that opens from a field. The button looks like an Input.",
  use: [
    "The person picks one of about five or more options, and the list is known in advance: a role, a country or a time zone.",
    "It sits in a form next to Inputs. It has the same height, corners and edge, so they line up.",
    "Use the small size in toolbars and above tables.",
  ],
  avoid: [
    "For two to four short options, use Segmented Control, so all of them can be seen at once.",
    "When each option needs a sentence of explanation, use Radio Group.",
    "To run an action from a list, such as rename or delete, use Dropdown Menu.",
    "To pick a date, use Date Picker.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "form", title: "In a form", description: "The Field gives it a name and a label, and shows an error until something is picked." },
    { name: "groups", title: "Groups", description: "Headings and a line between groups. An option can also be turned off." },
    { name: "long", title: "Long list", description: "The list scrolls, and a label that is too long ends in an ellipsis. Type a few letters to jump to an option." },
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
    { text: "The button is as wide as its text. Give it a width, or make it fill its container like an Input.", code: `<SelectTrigger className="w-full">` },
    { text: "Open the list below the button instead of over it.", code: `<SelectContent alignItemWithTrigger={false} align="start">` },
    { text: "The list is as wide as the longest label, up to 384 px. Change the limit with a class.", code: `<SelectContent className="max-w-64">` },
  ],
  keyboard: [
    ["Enter, Space", "Opens the list. In the list, picks the highlighted option."],
    ["Down, Up", "Opens the list. In the list, moves to the next or the previous option."],
    ["Home, End", "Goes to the first or the last option."],
    ["A letter", "Goes to the next option that starts with what you type. With the list closed, it picks that option."],
    ["Escape", "Closes the list without a change."],
  ],
  accessibility: [
    "It has no name until you give it one. Use a Field, connect a `<label>` with `htmlFor` and an `id` on the SelectTrigger, or add an `aria-label` to the SelectTrigger. A placeholder is not a name.",
    "Pass `items` to Select, as an object or as a list of `{ value, label }`. SelectValue then shows the label from the first moment, also in HTML from the server. Without it, the raw value is shown.",
    "Focus moves into the list when it opens, and back to the button when it closes.",
    "The chosen option has a check mark and is announced as selected.",
    "With `aria-invalid`, or an error in the Field, the edge turns red and thicker. Always say what is wrong in words too.",
  ],
  props: {
    Select: [
      ["items", "The labels, as an object or as a list of `{ value, label }`. SelectValue uses them."],
      ["value", "The chosen value, when you control it."],
      ["defaultValue", "The value it starts with."],
      ["onValueChange", "Called with the new value when an option is picked."],
      ["name", "The name of the value in a form."],
      "required",
      ["disabled", "Turns the select off."],
      ["readOnly", "Shows the value, but it can't be changed."],
      ["multiple", "Lets people pick several options. The value is then a list."],
      ["open", "Whether the list is open, when you control it."],
      ["onOpenChange", "Called when the list opens or closes."],
    ],
    SelectValue: [["placeholder", "Shown until something is picked."], ["children", "A function that turns the value into what is shown."]],
    SelectContent: [
      ["alignItemWithTrigger", "Opens the list over the button, with the chosen option in the same place. On touch screens, or without enough room, it opens beside the button."],
      ["side", "Which side of the button the list opens on, when it doesn't open over it."],
      ["align", "How the list lines up with the button, when it doesn't open over it."],
      ["sideOffset", "The gap between the button and the list, in pixels."],
      ["alignOffset", "Moves the list along the button, in pixels."],
    ],
    SelectItem: [["value", "The value this option stands for."], ["disabled", "Turns the option off."], ["label", "The text that typing looks for, when the option is more than plain text."]],
  },
  shadcn: {
    page: "select",
    differences: [
      "The list grows to fit its longest label. In shadcn/ui it is always as wide as the button.",
      "A label that is too long ends in an ellipsis.",
    ],
  },
  baseUi: "select",
  related: ["radio-group", "segmented-control", "dropdown-menu", "field"],
} satisfies ComponentMeta;
