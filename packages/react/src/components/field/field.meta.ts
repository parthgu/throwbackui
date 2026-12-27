import type { ComponentMeta } from "../../meta";

export default {
  title: "Field",
  group: "Forms",
  description: "Groups a form control with its label, help text and error message.",
  use: [
    "For every form control that needs a visible label.",
    "Use FieldGroup to stack several fields, and FieldSet with FieldLegend for related ones, such as the parts of an address.",
    "Put a Field inside a FieldLabel to make a choice card, where the whole card is clickable.",
    "Give each Field a `name` and wrap them in Base UI's Form to get validation, error messages and focus on the first invalid field.",
  ],
  avoid: [
    "For a search box in a toolbar, use Input with an `aria-label`.",
    "To put content in a box that is not a form control, use Card.",
    "For a message about the whole page or a finished action, use Toast.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "form", title: "In a form", description: "Submit it empty to see the error messages." },
    { name: "errors", title: "Errors", description: "The first field validates on blur. The second shows a list of errors from your own code." },
    { name: "choice-cards", title: "Choice cards", description: "Wrap a Field in a FieldLabel. This works with Radio Group and Checkbox." },
    { name: "sections", title: "Sections", description: "Group related fields with FieldSet and FieldLegend. Separate the groups with FieldSeparator." },
    { name: "responsive", title: "Label beside the control", description: "`responsive` stacks the label and the control when the FieldGroup is narrow. `horizontal` never stacks them." },
    { name: "disabled", title: "Disabled", description: "Set `disabled` on the Field to disable the control too." },
  ],
  anatomy: `<FieldGroup>
  <Field name="email">
    <FieldLabel>Email</FieldLabel>
    <Input />
    <FieldDescription>We only use it to send receipts.</FieldDescription>
    <FieldError />
  </Field>
  <FieldSeparator />
  <FieldSet>
    <FieldLegend>Notifications</FieldLegend>
    <Field name="news" orientation="horizontal">
      <Checkbox />
      <FieldContent>
        <FieldLabel>News</FieldLabel>
        <FieldDescription>About once a month.</FieldDescription>
      </FieldContent>
    </Field>
  </FieldSet>
</FieldGroup>`,
  customize: [
    { text: "Set the width on the Field or the FieldGroup. The control fills it.", code: `<Field name="city" className="max-w-xs">…</Field>` },
    { text: "Use a regular weight label next to a checkbox or a radio button.", code: `<FieldLabel className="font-normal">Remember me</FieldLabel>` },
    { text: "Change the padding of a choice card.", code: `<FieldLabel className="*:data-[slot=field]:p-5">…</FieldLabel>` },
    { text: "Change the color of all selected cards with one token. It is also used for tinted bubbles and date ranges.", code: `:root {\n  --tb-soft: #e8f7e9;\n}` },
  ],
  accessibility: [
    "The label, the help text and the error are linked to the control without any ids. You can still set `id` and `htmlFor` yourself.",
    "In Base UI's Form, submitting an invalid form moves focus to the first invalid field, and screen readers read its error message.",
    "Add `role=\"alert\"` to a FieldError inside a Field if it can appear while focus stays somewhere else.",
    "For a radio group or a checkbox group, name the group with FieldTitle and put each choice in a Field of its own. Without that, every choice gets the name of the group.",
    "In a choice card, use FieldTitle for the name, so that the help text is not read as part of it.",
  ],
  props: {
    FieldSet: [["disabled", "Disables every field inside."]],
    Field: ["name", "validate", "validationMode", "invalid", ["disabled", "Disables the control and dims its label."]],
    FieldLabel: [["htmlFor", "The `id` of the control. Only needed when the two are not in the same Field."]],
    FieldError: [["match", "Shows the children only when this check fails, such as `valueMissing` or `typeMismatch`."]],
  },
  shadcn: {
    page: "field",
    differences: [
      "Labels, help text and errors are linked to the control automatically. Setting `htmlFor`, `id` and `aria-invalid` yourself still works.",
      "Field takes `name`, `validate` and the other props of Base UI's Field. An empty FieldError then shows the message automatically.",
      "`data-invalid` and `data-disabled` on Field also reach the control, so you only have to set them once. In the HTML they have no value, so write `data-invalid:` instead of `data-[invalid=true]:`.",
      "Field has no `role=\"group\"`, and a FieldError inside a Field has no `role=\"alert\"`, because screen readers would announce the message twice.",
    ],
  },
  baseUi: "field",
  related: ["input", "textarea", "checkbox", "radio-group", "select", "switch"],
} satisfies ComponentMeta;
