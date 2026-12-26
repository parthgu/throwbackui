import type { ComponentMeta } from "../../meta";

export default {
  title: "Spinner",
  group: "Feedback",
  description: "Shows that something is loading.",
  use: [
    "When something takes longer than about a second and you can't tell how long.",
    "Put it where the result will appear, or next to a short message.",
    "Inside a Badge or a line of text, to show that one item is still in progress.",
  ],
  avoid: [
    "For a loading button, use the `loading` prop of Button. It shows the same spinner.",
    "If you know how much is done, use Progress.",
    "For a page or a list whose layout you know, use Skeleton.",
    "For something nearly instant, show nothing. A spinner that only flashes makes it feel slower.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "with-text", title: "With text", description: "The text already says it, so the spinner is hidden from screen readers." },
    { name: "announced", title: "Announced to screen readers", description: "Keep the `status` element mounted and change its text, so each step is announced." },
    { name: "sizes", title: "Sizes and color", description: "Set the size with a `size-*` class. The color comes from the text." },
    { name: "in-components", title: "In a button and a badge", description: "It uses the icon size of the component around it." },
  ],
  customize: [
    { text: "Set the size and color with classes.", code: `<Spinner className="size-8 text-tb-link" />` },
    { text: "Change the speed.", code: `<Spinner className="[animation-duration:2s]" />` },
  ],
  accessibility: [
    "It has the role `status` and the name \"Loading\". Change the name with `aria-label` to be more specific or to translate it.",
    "If text next to it says the same thing, add `aria-hidden=\"true\"`, so it isn't read twice.",
    "Screen readers announce a `status` when its text changes, and often miss one that has just been added. If it has to be announced, keep a `<p role=\"status\">` on the page and change its text.",
    "With reduced motion turned on, it fades in and out instead of spinning.",
  ],
  props: {
    Spinner: [
      ["aria-label", "The name for screen readers. It is \"Loading\" unless you change it."],
      ["aria-hidden", "Hides it from screen readers, for when text next to it already says it."],
    ],
  },
  shadcn: {
    page: "spinner",
    differences: ["Inside a Button or a Badge it uses their icon size automatically."],
  },
  related: ["progress", "skeleton", "button", "badge"],
} satisfies ComponentMeta;
