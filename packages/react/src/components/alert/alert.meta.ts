import type { ComponentMeta } from "../../meta";

export default {
  title: "Alert",
  group: "Feedback",
  description: "A message on the page that needs attention.",
  use: [
    "For a problem or a notice that affects the whole page or section, such as a failed payment or planned maintenance.",
    "Above a form, when it couldn't be submitted.",
    "Use destructive for errors, and the default for everything else.",
  ],
  avoid: [
    "To confirm that something worked, use Toast.",
    "For a question the user has to answer first, use Alert Dialog.",
    "For an error in one field, use FieldError in Field.",
    "For a status in a list, use Badge.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "An icon as the first child gets its own column." },
    { name: "destructive", title: "Destructive", description: "For errors. Say what went wrong and what to do next." },
    { name: "action", title: "With a button", description: "AlertAction moves under the text when there isn't enough room." },
    { name: "form", title: "After submitting a form", description: "Screen readers read an alert when it is added to the page." },
  ],
  anatomy: `<Alert>
  <Icon />
  <AlertTitle />
  <AlertDescription />
  <AlertAction />
</Alert>`,
  customize: [
    { text: "Your classes override the built-in ones. This one is pale blue.", code: `<Alert className="bg-tb-soft">…</Alert>` },
    { text: "Use less padding in a narrow column.", code: `<Alert className="px-4 py-3">…</Alert>` },
  ],
  accessibility: [
    "It has the role `alert`, so screen readers interrupt to read it when it appears. For a notice that isn't urgent, set `role=\"status\"`. For one that is always on the page, set `role=\"note\"`.",
    "It doesn't move focus.",
    "The title is a `<div>`. Put a heading inside it if the alert is a section of the page.",
    "Color isn't enough to show that something is wrong. Add an icon, and say it in the title.",
  ],
  shadcn: {
    page: "alert",
    differences: ["AlertAction has a column of its own, and moves under the text in a narrow container. Any other child goes under the title."],
  },
  related: ["toast", "alert-dialog", "field", "badge"],
} satisfies ComponentMeta;
