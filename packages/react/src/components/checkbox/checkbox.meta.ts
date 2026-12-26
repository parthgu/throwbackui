import type { ComponentMeta } from "../../meta";

export default {
  title: "Checkbox",
  group: "Forms",
  description: "Turns an option on or off, or picks several options from a list.",
  use: [
    "To accept something or turn on an option in a form that is submitted later.",
    "To pick any number of options from a short list. Use CheckboxGroup.",
    "To select everything in a list at once, with a `parent` checkbox above it.",
  ],
  avoid: [
    "For a setting that changes right away, use Switch.",
    "To pick exactly one of several options, use Radio Group.",
    "To pick from a long list, use Select with `multiple`.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "description", title: "With help text" },
    { name: "group", title: "Group with select all", description: "The checkbox marked `parent` checks or clears the others. It shows a dash when only some are checked." },
    { name: "cards", title: "Choice cards", description: "The whole card is clickable." },
    { name: "states", title: "Indeterminate, disabled and invalid" },
  ],
  anatomy: `<Field name="days">
  <FieldTitle>Send reminders on</FieldTitle>
  <CheckboxGroup>
    <Field orientation="horizontal">
      <Checkbox value="Monday" />
      <FieldLabel>Monday</FieldLabel>
    </Field>
  </CheckboxGroup>
</Field>`,
  customize: [
    { text: "Change the size with a class. The check mark doesn't scale with it.", code: `<Checkbox className="size-6 [&_svg]:size-5" />` },
    { text: "The corners use half the radius of a text field, and follow the same token.", code: `:root {\n  --tb-radius-field: 8px;\n}` },
  ],
  keyboard: [
    ["Space", "Checks or clears the box."],
    ["Enter", "Submits the form, if there is one."],
    ["Tab", "Moves to the next checkbox. Each one is a stop."],
  ],
  accessibility: [
    "Give it a label with Field and FieldLabel, or an `aria-label` if there is no visible text.",
    "The clickable area is 40 by 32 px, larger than the box itself. The label is clickable too.",
    "An indeterminate checkbox is announced as mixed.",
    "Help text that belongs to the whole group is read once with the group, and not again with each checkbox.",
  ],
  props: {
    Checkbox: ["checked", "defaultChecked", "onCheckedChange", "indeterminate", "name", "value", "uncheckedValue", "parent", "required", ["disabled", "Disables the checkbox."], "readOnly"],
    CheckboxGroup: ["value", "defaultValue", "onValueChange", "allValues", ["disabled", "Disables every checkbox in the group."]],
  },
  shadcn: { page: "checkbox", differences: ["Shows a dash when it is indeterminate.", "Adds CheckboxGroup, which is Base UI's Checkbox Group with spacing."] },
  baseUi: "checkbox",
  related: ["field", "radio-group", "switch"],
} satisfies ComponentMeta;
