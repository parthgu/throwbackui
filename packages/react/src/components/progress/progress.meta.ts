import type { ComponentMeta } from "../../meta";

export default {
  title: "Progress",
  group: "Feedback",
  description: "A bar that shows how much of a task is done.",
  use: [
    "For a task that takes more than a few seconds and has a known length, such as an upload or an import.",
    "For steps that are done, such as lessons or tasks in a project.",
    "With `value={null}`, for a long task whose length isn't known yet.",
    "Use the flat variant in tables and other dense screens.",
  ],
  avoid: [
    "For a short wait of unknown length, use Spinner.",
    "For content that is loading, use Skeleton.",
    "To let the user change a value, use Slider.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "steps", title: "Steps", description: "Set `max` to the number of steps. `getAriaValueText` changes what screen readers say." },
    { name: "indeterminate", title: "Indeterminate", description: "With `value={null}`, a piece of the bar moves through the track." },
    { name: "flat", title: "Flat", description: "A thin line without gloss. Without a visible label it needs an `aria-label`." },
  ],
  anatomy: `<Progress value={40}>
  <ProgressLabel />
  <ProgressValue />
</Progress>`,
  customize: [
    { text: "Change the height through the track.", code: `<Progress value={40} className="*:data-[slot=progress-track]:h-5" />` },
    { text: "Format the value with `format`, which takes the options of `Intl.NumberFormat`.", code: `<Progress value={12} max={50} format={{ style: "unit", unit: "gigabyte" }}>\n  <ProgressLabel>Storage</ProgressLabel>\n  <ProgressValue />\n</Progress>` },
  ],
  accessibility: [
    "It has the role `progressbar`. ProgressLabel becomes its name. Without one, set `aria-label`.",
    "Screen readers read the value when the user gets to the bar, and don't announce every change. To announce the end, change the text of a `<p role=\"status\">`.",
    "With reduced motion turned on, an indeterminate bar fades in and out instead of moving.",
  ],
  props: {
    Progress: [
      ["value", "The current value, or `null` if it isn't known."],
      "min",
      "max",
      "format",
      "getAriaValueText",
    ],
    ProgressValue: [["children", "A function that returns other text. It gets the formatted value and the number."]],
  },
  shadcn: { page: "progress", differences: ["Adds a flat variant.", "With `value={null}`, the bar is animated."] },
  baseUi: "progress",
  related: ["spinner", "skeleton", "slider"],
} satisfies ComponentMeta;
