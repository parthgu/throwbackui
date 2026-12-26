import type { ComponentMeta } from "../../meta";

export default {
  title: "Checkbox",
  group: "Forms",
  description: "Says yes or no to one thing, or picks any number of things from a list.",
  use: [
    "The person agrees to something or turns on an option, and it counts once the form is sent.",
    "The person can pick none, one or several things from a short list. Use CheckboxGroup for that.",
    "A checkbox above a list picks everything in it at once. Mark it with `parent`.",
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
    { name: "cards", title: "Choice cards", description: "The whole card can be pressed." },
    { name: "states", title: "Partly checked, disabled and error" },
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
    { text: "Change the size with a class. The check mark has its own size.", code: `<Checkbox className="size-6 [&_svg]:size-5" />` },
    { text: "The corners are half as round as those of a text field, so they follow the same token.", code: `:root {\n  --tb-radius-field: 8px;\n}` },
  ],
  keyboard: [
    ["Space", "Checks or clears the box."],
    ["Enter", "Sends the form, if there is one."],
    ["Tab", "Moves to the next checkbox. Each one is a stop."],
  ],
  accessibility: [
    "Give it a label with Field and FieldLabel, or an `aria-label` if there is no visible text.",
    "The area that reacts to a press is 40 by 32 px, larger than the box you see. The label reacts as well.",
    "A partly checked box is announced as mixed.",
    "Help text that belongs to the whole group is read once with the group, and not again with each checkbox.",
  ],
  props: {
    Checkbox: ["checked", "defaultChecked", "onCheckedChange", "indeterminate", "name", "value", "uncheckedValue", "parent", "required", ["disabled", "Turns the checkbox off."], "readOnly"],
    CheckboxGroup: ["value", "defaultValue", "onValueChange", "allValues", ["disabled", "Turns off every checkbox in the group."]],
  },
  shadcn: { page: "checkbox", differences: ["Shows a dash when it is partly checked.", "Adds CheckboxGroup, which is Base UI's Checkbox Group with spacing."] },
  baseUi: "checkbox",
  related: ["field", "radio-group", "switch"],
} satisfies ComponentMeta;
