import type { ComponentMeta } from "../../meta";

export default {
  title: "Input Group",
  group: "Forms",
  description: "An input or textarea with icons, text or buttons inside the same box.",
  use: [
    "To put an icon in an input, such as a magnifying glass in a search field.",
    "To show a unit, a currency or part of a web address next to what the user types.",
    "For a small action on the value, such as showing a password, clearing a search or applying a code.",
    "For a textarea with a row of buttons or a character counter under it.",
  ],
  avoid: [
    "To join a full-size button to an input, such as an email field and Subscribe, use Button Group.",
    "For a number with minus and plus buttons, use Number Field.",
    "For a message to a chat or an assistant, use Prompt Input.",
    "For an input with nothing in it but text, use Input.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "text", title: "With text", description: "An addon goes before the input by default. Use `align=\"inline-end\"` to put it after." },
    { name: "buttons", title: "With buttons", description: "InputGroupButton has sizes that fit in the box." },
    { name: "textarea", title: "With a textarea", description: "`align=\"block-end\"` puts the addon in a row under the text, and `block-start` puts it above." },
    { name: "error", title: "With an error", description: "In a Field, the whole box shows the error." },
    { name: "disabled", title: "Disabled", description: "Disable the input, and the whole box looks disabled." },
  ],
  anatomy: `<InputGroup>
  <InputGroupAddon>
    <InputGroupText />
  </InputGroupAddon>
  <InputGroupInput />
  <InputGroupAddon align="inline-end">
    <InputGroupButton />
  </InputGroupAddon>
</InputGroup>`,
  customize: [
    { text: "It fills its container. Set a width on the group.", code: `<InputGroup className="max-w-xs">…</InputGroup>` },
    { text: "Remove the space between a prefix and the text, so they read as one address.", code: `<InputGroupAddon>https://</InputGroupAddon>\n<InputGroupInput className="ps-0.5!" />` },
    { text: "Add a border class to an addon above or below the text to get a divider.", code: `<InputGroupAddon align="block-end" className="border-t">…</InputGroupAddon>` },
  ],
  keyboard: [["Tab", "Moves to the input, and to each button in the box."]],
  accessibility: [
    "Label the input as usual, with a `FieldLabel` or an `aria-label` on `InputGroupInput`.",
    "Text in an addon is not part of the input's label. Include the unit or currency in the label too, or point `aria-describedby` at the text.",
    "A button with only an icon needs an `aria-label`.",
    "Pressing an icon or text in an addon focuses the input.",
  ],
  props: {
    InputGroupInput: [["type", "The kind of text, as on Input."], ["disabled", "Disables the input."]],
    InputGroupTextarea: [["rows", "The smallest number of rows. It is 3 by default."], ["disabled", "Disables the textarea."]],
  },
  shadcn: {
    page: "input-group",
    differences: [
      "It is 40 px high, and the buttons are 28 or 32 px.",
      "Only a disabled input makes the box look disabled. A disabled button in it doesn't.",
      "Pressing an addon also focuses a textarea.",
    ],
  },
  related: ["input", "combobox", "textarea", "button-group", "number-field", "field"],
} satisfies ComponentMeta;
