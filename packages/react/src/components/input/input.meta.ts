import type { ComponentMeta } from "../../meta";

export default {
  title: "Input",
  group: "Forms",
  description: "A flat, white text field with a clear edge.",
  use: [
    "The person types one short line: a name, an email address, a password, a number or a search.",
    "They pick a file from their device. Set `type=\"file\"`.",
    "Set the `type` that fits, such as `email`, `tel` or `url`, so phones show the right keyboard. Add `autoComplete` so the browser can fill it in.",
  ],
  avoid: [
    "For more than one line of text, use Textarea.",
    "For one of a fixed list of answers, use Select, Radio Group or Segmented Control.",
    "For a date, use Date Picker. People can type in it too.",
    "For a message to a chat or an assistant, use Prompt Input.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "field", title: "With a description", description: "Base UI's Field connects the label and the description to the input, so you don't need any ids." },
    { name: "error", title: "With an error", description: "`invalid` on the Field gives the input its red edge, and `match` shows the message. Try to fix the address." },
    { name: "form", title: "In a form", description: "Base UI's Form checks the input when it is sent, and puts the cursor in the first one that is wrong." },
    { name: "search", title: "Search with an icon", description: "Place the icon on top of the input and make room for it with padding." },
    { name: "file", title: "File" },
    { name: "disabled", title: "Disabled", description: "Say why it is disabled. If people need to read or copy the value, use `readOnly` instead." },
  ],
  customize: [
    { text: "It fills the space it is in. Give it a width when the answer is short.", code: `<Input className="w-28" inputMode="numeric" aria-label="Postcode" />` },
    { text: "Change the corners and the edge of every field with tokens. Keep the edge at 3:1 or more against the page.", code: `:root {\n  --tb-radius-field: 8px;\n  --tb-edge-strong: #6b7280;\n}` },
  ],
  keyboard: [["Tab", "Moves to the input and out of it."], ["Enter", "Sends the form it is in."]],
  accessibility: [
    "Every input needs a name. Use a `FieldLabel`, or a `<label>` of your own. If there is no room for a visible label, add an `aria-label`. A placeholder is not a label, because it disappears.",
    "Inside a Field, the description and the error are read out together with the input. Without a Field, set `aria-invalid` and `aria-describedby` yourself.",
    "The error has to say what to do in words, because the red edge can't be seen by everyone.",
  ],
  props: {
    Input: [
      ["type", "The kind of text, or `file`."],
      ["value", "The text. Set it, together with `onChange`, to keep the text in your own state."],
      ["defaultValue", "The text it starts with, if you don't set `value`."],
      ["placeholder", "A short example of an answer. It goes away when the person types."],
      ["disabled", "Turns the input off. It is left out of the form."],
      ["aria-invalid", "Shows the red edge. A Field sets this for you."],
    ],
  },
  shadcn: { page: "input", differences: ["It is 40 px high and the text is always 16 px, so phones don't zoom in on it.", "Focus shows as an outline instead of a ring. Inside shadcn's Input Group, which draws its own, add `focus-visible:outline-none`."] },
  baseUi: "input",
  related: ["field", "textarea", "select", "date-picker", "button"],
} satisfies ComponentMeta;
