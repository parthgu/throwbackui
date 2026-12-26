import type { ComponentMeta } from "../../meta";

export default {
  title: "Segmented Control",
  group: "Controls",
  description: "Picks one of a few options with a sliding white thumb.",
  use: [
    "The person picks exactly one of two to five options, and it helps to see all of them.",
    "The choice changes what is on the screen right away: a day, week or month view, or monthly and yearly prices.",
    "The options have short names of one or two words, or icons.",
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
    { name: "controlled", title: "Controlled", description: "Keep the choice in your own state with `value` and `onValueChange`." },
    { name: "icons", title: "With icons", description: "Icons size themselves. An option with only an icon needs an `aria-label`." },
    { name: "form", title: "Full width, in a form", description: "`w-full` stretches it, and the options share the space. With a `name`, the choice is sent with the form." },
    { name: "disabled", title: "Disabled", description: "Turn off all of it, or one option." },
  ],
  anatomy: `
<SegmentedControl>
  <SegmentedControlItem />
</SegmentedControl>`,
  customize: [
    { text: "All options are equally wide. Let each one be as wide as its label with `flex-auto`.", code: `<SegmentedControlItem value="all" className="flex-auto">All</SegmentedControlItem>` },
    { text: "Change the groove and the thumb of every one with tokens.", code: `:root {\n  --tb-track: rgb(24 32 48 / 0.1);\n  --tb-thumb-end: #ffffff;\n  --tb-thumb-edge: #9aa1ad;\n}` },
  ],
  keyboard: [
    ["Tab", "Moves to the chosen option, and then out of the control."],
    ["Arrow keys", "Choose the next or the previous option. They go around at the ends."],
    ["Space", "Chooses the option that has focus."],
  ],
  accessibility: [
    "It is a radio group, so a screen reader says how many options there are and which one is chosen.",
    "Give it a name with `aria-label`, point `aria-labelledby` at a visible label, or put it in a Field with a FieldTitle.",
    "On a right to left page, wrap your app in Base UI's `DirectionProvider`, so that the arrow keys go the right way.",
  ],
  props: {
    SegmentedControl: [
      ["value", "The chosen option. Set it, together with `onValueChange`, to keep the choice in your own state."],
      ["defaultValue", "The option it starts with, if you don't set `value`."],
      ["onValueChange", "Called with the new value when the choice changes."],
      ["name", "The name it is sent under in a form."],
      ["disabled", "Turns off all the options."],
    ],
    SegmentedControlItem: [
      ["value", "What the control's value becomes when this option is chosen."],
      ["disabled", "Turns off this option."],
    ],
  },
  baseUi: "radio-group",
  related: ["tabs", "toggle-group", "radio-group", "select", "switch"],
} satisfies ComponentMeta;
