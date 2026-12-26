import type { ComponentMeta } from "../../meta";

export default {
  title: "Radio Group",
  group: "Forms",
  description: "Picks exactly one option from a short list that is always visible.",
  use: [
    "The person has to choose one of two to six options, and seeing them all helps.",
    "The options need a line of explanation each. Use choice cards for that.",
  ],
  avoid: [
    "To switch what a page shows, use Segmented Control or Tabs.",
    "For more than about six options, use Select.",
    "To pick several options, use Checkbox.",
    "For a single yes or no, use Checkbox.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "horizontal", title: "Side by side", description: "Only for short labels. They wrap when there is no room." },
    { name: "cards", title: "Choice cards", description: "The whole card can be pressed." },
    { name: "states", title: "Error and disabled option" },
  ],
  anatomy: `<Field name="size">
  <FieldTitle>Size</FieldTitle>
  <RadioGroup>
    <Field orientation="horizontal">
      <RadioGroupItem value="small" />
      <FieldLabel>Small</FieldLabel>
    </Field>
  </RadioGroup>
</Field>`,
  customize: [
    { text: "Lay the options out with classes on the group.", code: `<RadioGroup className="grid-cols-2">…</RadioGroup>` },
    { text: "Change the size of the button and its dot.", code: `<RadioGroupItem value="a" className="size-6 [&>span]:size-2.5" />` },
  ],
  keyboard: [
    ["Tab", "Moves to the chosen option, or to the first one if none is chosen. The group is one stop."],
    ["Arrow keys", "Move to the next or previous option and choose it. Disabled options are skipped."],
    ["Space", "Chooses the focused option."],
  ],
  accessibility: [
    "Name the group with FieldTitle inside a Field, or with a FieldLegend inside a FieldSet, or with an `aria-label`.",
    "Put each option in a Field of its own with a FieldLabel, so that both the button and its text can be pressed.",
    "Help text that belongs to the whole group is read once with the group, and not again with each option.",
    "The area that reacts to a press is 40 by 32 px, larger than the button you see.",
  ],
  props: {
    RadioGroup: ["value", "defaultValue", "onValueChange", "name", "required", ["disabled", "Turns off every option."], "readOnly"],
    RadioGroupItem: ["value", ["disabled", "Turns off this option."]],
  },
  shadcn: { page: "radio-group" },
  baseUi: "radio-group",
  related: ["field", "checkbox", "segmented-control", "select"],
} satisfies ComponentMeta;
