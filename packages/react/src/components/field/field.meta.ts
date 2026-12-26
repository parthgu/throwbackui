import type { ComponentMeta } from "../../meta";

export default {
  title: "Field",
  group: "Forms",
  description: "Puts a label, help text and an error message around one form control, and links them to it.",
  use: [
    "Any control in a form that needs a visible label. That is almost every one.",
    "Use FieldGroup to stack several fields, and FieldSet with FieldLegend when they belong together, such as the parts of an address.",
    "Put a Field inside a FieldLabel to make a choice card, where the whole card can be pressed.",
    "Give each Field a `name` and put them in Base UI's Form to get checking, messages and focus on the first problem.",
  ],
  avoid: [
    "For a search box in a toolbar, use Input with an `aria-label`.",
    "To put content in a box that is not a form control, use Card.",
    "For a message about the whole page or a finished action, use Toast.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "form", title: "In a form", description: "Send it empty to see the messages. When everything is filled in, the form has all four values." },
    { name: "errors", title: "Errors", description: "The first field checks itself when you leave it. The second one shows a list of messages that your own code gives it." },
    { name: "choice-cards", title: "Choice cards", description: "A FieldLabel around a whole Field. It works with Radio Group and Checkbox." },
    { name: "sections", title: "Sections", description: "FieldSet and FieldLegend name a part of a form. FieldSeparator draws a line between two parts." },
    { name: "responsive", title: "Label beside the control", description: "`responsive` stacks the label and the control when the FieldGroup is narrow. `horizontal` never stacks them." },
    { name: "disabled", title: "Disabled", description: "`disabled` on the Field turns off the control as well." },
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
    { text: "Next to a checkbox or a radio button, a lighter label is easier to read.", code: `<FieldLabel className="font-normal">Remember me</FieldLabel>` },
    { text: "Change the space inside a choice card.", code: `<FieldLabel className="*:data-[slot=field]:p-5">…</FieldLabel>` },
    { text: "Change the color of every chosen card with one token. It also colors tinted bubbles and the band in a date range.", code: `:root {\n  --tb-soft: #e8f7e9;\n}` },
  ],
  accessibility: [
    "The label, the help text and the error are linked to the control without any ids. You can still set `id` and `htmlFor` yourself.",
    "In Base UI's Form, sending a form with a problem moves focus to the first one, and screen readers read its message with it.",
    "Add `role=\"alert\"` to a FieldError inside a Field if it can appear while focus stays somewhere else.",
    "For a radio group or a checkbox group, name the group with FieldTitle and put each choice in a Field of its own. Without that, every choice gets the name of the group.",
    "In a choice card, use FieldTitle for the name, so that the help text is not read as part of it.",
  ],
  props: {
    FieldSet: [["disabled", "Turns off every field inside."]],
    Field: ["name", "validate", "validationMode", "invalid", ["disabled", "Turns off the control and dims its label."]],
    FieldLabel: [["htmlFor", "The `id` of the control. Only needed when the two are not in the same Field."]],
    FieldError: [["match", "Shows the children only when this check fails, such as `valueMissing` or `typeMismatch`."]],
  },
  shadcn: {
    page: "field",
    differences: [
      "Labels, help text and errors are linked to the control by themselves. Setting `htmlFor`, `id` and `aria-invalid` yourself still works.",
      "Field takes `name`, `validate` and the other props of Base UI's Field. An empty FieldError then shows the message by itself.",
      "`data-invalid` and `data-disabled` on Field also reach the control, so you only have to set them once.",
      "Field has no `role=\"group\"`, and a FieldError inside a Field has no `role=\"alert\"`, because screen readers would say things twice.",
    ],
  },
  baseUi: "field",
  related: ["input", "textarea", "checkbox", "radio-group", "select", "switch"],
} satisfies ComponentMeta;
