import type { ComponentMeta } from "../../meta";

export default {
  title: "Number Field",
  group: "Forms",
  description: "An input for a number, with buttons to change it step by step.",
  use: [
    "For an amount that people often change by a little, such as guests, copies or seats.",
    "For a price, a percentage or a measurement. It formats the number for the user's language.",
    "In settings and design tools, where dragging a label to change a number is quicker than typing.",
  ],
  avoid: [
    "For digits that aren't an amount, such as a phone number, a card number or a postcode, use Input with `inputMode=\"numeric\"`.",
    "For a one-time code, use Input OTP.",
    "When the exact number doesn't matter, such as volume, use Slider.",
    "For a choice between a few fixed numbers, use Segmented Control or Select.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "A button is disabled when the number reaches `min` or `max`." },
    { name: "format", title: "Formatting", description: "`format` takes the options of `Intl.NumberFormat`. The input is aligned to the start when it comes before the buttons." },
    { name: "form", title: "In a form", description: "The form gets the plain number, without the formatting." },
    { name: "scrub", title: "Drag to change", description: "Put the label in a NumberFieldScrubArea. Drag it sideways to change the number." },
    { name: "flat", title: "Flat buttons", description: "Use `variant=\"outline\"` in lists and tables." },
    { name: "disabled", title: "Disabled" },
  ],
  anatomy: `<NumberField>
  <NumberFieldScrubArea />
  <NumberFieldGroup>
    <NumberFieldDecrement />
    <NumberFieldInput />
    <NumberFieldIncrement />
  </NumberFieldGroup>
</NumberField>`,
  customize: [
    { text: "It fills its container. Set a width for short numbers.", code: `<NumberField className="w-36" defaultValue={1}>…</NumberField>` },
    { text: "Replace the icon of a button with children.", code: `<NumberFieldIncrement>\n  <ChevronUpIcon />\n</NumberFieldIncrement>` },
  ],
  keyboard: [
    ["Up, Down", "Add or subtract one `step`."],
    ["Shift + Up, Down", "Add or subtract `largeStep`, which is 10 by default."],
    ["Alt + Up, Down", "Add or subtract `smallStep`, which is 0.1 by default."],
    ["Home, End", "Go to `min` or `max`, if they are set."],
  ],
  accessibility: [
    "It needs a label. Use a `FieldLabel`, or an `aria-label` on `NumberFieldInput`.",
    "The buttons are named Decrease and Increase. Set an `aria-label` on them to translate the names. They can't be reached with Tab, because the arrow keys do the same.",
    "A number outside `min` and `max` is corrected when the user leaves the input. Say what the limits are in a `FieldDescription`.",
  ],
  props: {
    NumberField: [
      ["value", "The controlled number, or `null` when empty. Use it with `onValueChange`."],
      ["defaultValue", "The initial number, when uncontrolled."],
      ["onValueChange", "Called with the number while it changes, or `null` when it is empty."],
      ["onValueCommitted", "Called when the user is done: after typing and leaving, or releasing a button."],
      ["min", "The smallest number allowed."],
      ["max", "The largest number allowed."],
      "step",
      "largeStep",
      "smallStep",
      ["format", "How to show the number, with the options of `Intl.NumberFormat`."],
      ["locale", "The language to format it in. The default is the language of the browser."],
      ["name", "The name of the value in a form."],
      ["required", "Makes a form ask for a number."],
      ["disabled", "Disables the input and the buttons."],
      ["readOnly", "Shows the number without letting the user change it."],
    ],
    NumberFieldScrubArea: ["direction", "pixelSensitivity"],
  },
  baseUi: "number-field",
  related: ["input", "slider", "input-group", "field"],
} satisfies ComponentMeta;
