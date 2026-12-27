import type { ComponentMeta } from "../../meta";

export default {
  title: "Segmented Control",
  group: "Controls",
  description: "Switches between a few options, with a sliding thumb.",
  use: [
    "To pick exactly one of two to five options.",
    "When the choice changes the page right away, such as day, week and month views, or monthly and yearly prices.",
    "When the options have short labels of one or two words, or icons.",
  ],
  avoid: [
    "To switch between parts of a page that each have their own content, use Tabs.",
    "For more than five options, or long names, use Select or Radio Group.",
    "To turn one thing on or off, use Switch.",
    "To pick several options at once, use Toggle Group or Checkbox.",
    "For buttons that each do something, use Button Group.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "controlled", title: "Controlled", description: "Control the selection with `value` and `onValueChange`." },
    { name: "icons", title: "With icons", description: "Icons are sized automatically. An option with only an icon needs an `aria-label`." },
    { name: "form", title: "Full width, in a form", description: "Add `w-full` to fill the container, and a `name` to submit the value with the form." },
    { name: "disabled", title: "Disabled", description: "Disable the whole control or a single option." },
  ],
  anatomy: `
<SegmentedControl>
  <SegmentedControlItem value="day" />
</SegmentedControl>`,
  customize: [
    { text: "All options have the same width. Use `flex-auto` to fit each one to its label.", code: `<SegmentedControlItem value="all" className="flex-auto">All</SegmentedControlItem>` },
    { text: "Change the track and thumb of every segmented control with tokens.", code: `:root {\n  --tb-track: rgb(24 32 48 / 0.1);\n  --tb-thumb-end: #ffffff;\n  --tb-thumb-edge: #9aa1ad;\n}` },
  ],
  keyboard: [
    ["Tab", "Moves to the selected option, and then out of the control."],
    ["Arrow keys", "Select the next or previous option. They wrap around at the ends."],
    ["Space", "Selects the focused option."],
  ],
  accessibility: [
    "It is a radio group, so a screen reader says how many options there are and which one is selected.",
    "Give it an accessible name with `aria-label`, point `aria-labelledby` at a visible label, or put it in a Field with a FieldTitle.",
    "On a right to left page, wrap your app in Base UI's `DirectionProvider`, so the arrow keys move in the right direction.",
  ],
  props: {
    SegmentedControl: [
      ["value", "The controlled value. Use it with `onValueChange`."],
      ["defaultValue", "The initial value, when uncontrolled."],
      ["onValueChange", "Called with the new value when the selection changes."],
      ["name", "The name of the value in a form."],
      ["disabled", "Disables all the options."],
    ],
    SegmentedControlItem: [
      ["value", "The value of this option."],
      ["disabled", "Disables this option."],
    ],
  },
  baseUi: "radio-group",
  related: ["tabs", "toggle-group", "radio-group", "select", "switch"],
} satisfies ComponentMeta;
