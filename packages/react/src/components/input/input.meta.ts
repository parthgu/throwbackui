import type { ComponentMeta } from "../../meta";

export default {
  title: "Input",
  group: "Forms",
  description: "A single-line text field.",
  use: [
    "For a single line of text, such as a name, an email address, a password, a number or a search.",
    "For file uploads, with `type=\"file\"`.",
    "Set the right `type`, such as `email`, `tel` or `url`, so phones show the right keyboard. Add `autoComplete` so browsers can fill it in.",
  ],
  avoid: [
    "For more than one line of text, use Textarea.",
    "For a fixed list of options, use Select, Radio Group or Segmented Control.",
    "For a date, use Date Picker. People can type in it too.",
    "For a message to a chat or an assistant, use Prompt Input.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "field", title: "With a description", description: "Base UI's Field connects the label and the description to the input, so you don't need any ids." },
    { name: "error", title: "With an error", description: "`invalid` on the Field gives the input a red border, and `match` shows the message. Try to fix the address." },
    { name: "form", title: "In a form", description: "Base UI's Form validates on submit and moves focus to the first invalid input." },
    { name: "search", title: "Search with an icon", description: "Position the icon over the input and add padding to make room for it." },
    { name: "file", title: "File" },
    { name: "disabled", title: "Disabled", description: "Explain why it is disabled. If people need to read or copy the value, use `readOnly` instead." },
  ],
  customize: [
    { text: "It fills its container. Set a width for short values.", code: `<Input className="w-28" inputMode="numeric" aria-label="Postcode" />` },
    { text: "Change the corners and border of every field with tokens. Keep the border contrast at 3:1 or more against the page.", code: `:root {\n  --tb-radius-field: 8px;\n  --tb-edge-strong: #6b7280;\n}` },
  ],
  keyboard: [["Tab", "Moves to the input and out of it."], ["Enter", "Submits the form."]],
  accessibility: [
    "Every input needs a label. Use a `FieldLabel`, or a `<label>` of your own. If there is no room for a visible label, add an `aria-label`. A placeholder is not a label, because it disappears.",
    "Inside a Field, the description and the error are read out together with the input. Without a Field, set `aria-invalid` and `aria-describedby` yourself.",
    "Say how to fix the problem in the error message. Don't rely on the red border.",
  ],
  props: {
    Input: [
      ["type", "The kind of text, or `file`."],
      ["value", "The controlled value. Use it with `onChange`."],
      ["defaultValue", "The initial value, when uncontrolled."],
      ["placeholder", "A short example value. It disappears when the user types."],
      ["disabled", "Disables the input. Its value isn't submitted."],
      ["aria-invalid", "Shows the red border. A Field sets this for you."],
    ],
  },
  shadcn: { page: "input", differences: ["It is 40 px high and the text is always 16 px, so phones don't zoom in on it.", "Focus is shown as an outline instead of a ring. Inside shadcn's Input Group, which draws its own, add `focus-visible:outline-none`."] },
  baseUi: "input",
  related: ["field", "input-group", "number-field", "input-otp", "textarea", "select", "combobox", "date-picker", "button"],
} satisfies ComponentMeta;
