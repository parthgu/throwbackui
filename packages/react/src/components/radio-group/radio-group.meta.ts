import type { ComponentMeta } from "../../meta";

export default {
  title: "Radio Group",
  group: "Forms",
  description: "Picks one option from a short list.",
  use: [
    "To choose one of two to six options, when it helps to see them all.",
    "When each option needs a line of explanation. Use choice cards for that.",
  ],
  avoid: [
    "To switch what a page shows, use Segmented Control or Tabs.",
    "For more than about six options, use Select.",
    "To pick several options, use Checkbox.",
    "For a single yes or no question, use Checkbox.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "horizontal", title: "Side by side", description: "Works best with short labels. Options wrap when there isn't enough room." },
    { name: "cards", title: "Choice cards", description: "The whole card is clickable." },
    { name: "states", title: "Invalid and disabled" },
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
    { text: "Change the layout with classes on the group.", code: `<RadioGroup className="grid-cols-2">…</RadioGroup>` },
    { text: "Change the size of the button and its dot.", code: `<RadioGroupItem value="a" className="size-6 [&>span]:size-2.5" />` },
  ],
  keyboard: [
    ["Tab", "Moves to the selected option, or to the first one if none is selected. The group is a single tab stop."],
    ["Arrow keys", "Move to the next or previous option and select it. Disabled options are skipped."],
    ["Space", "Selects the focused option."],
  ],
  accessibility: [
    "Name the group with FieldTitle inside a Field, or with a FieldLegend inside a FieldSet, or with an `aria-label`.",
    "Put each option in a Field of its own with a FieldLabel, so both the button and its label are clickable.",
    "Help text that belongs to the whole group is read once with the group, and not again with each option.",
    "The clickable area is 40 by 32 px, larger than the button itself.",
  ],
  props: {
    RadioGroup: ["value", "defaultValue", "onValueChange", "name", "required", ["disabled", "Disables every option."], "readOnly"],
    RadioGroupItem: ["value", ["disabled", "Disables this option."]],
  },
  shadcn: { page: "radio-group" },
  baseUi: "radio-group",
  related: ["field", "checkbox", "segmented-control", "select"],
} satisfies ComponentMeta;
