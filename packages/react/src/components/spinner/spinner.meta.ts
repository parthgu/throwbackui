import type { ComponentMeta } from "../../meta";

export default {
  title: "Spinner",
  group: "Feedback",
  description: "Shows that something is loading when there is no way to tell how long it takes.",
  use: [
    "Something takes longer than about a second, and you don't know when it ends.",
    "Put it where the result will appear, or next to the words that say what is happening.",
    "Put it inside a Badge or a line of text for one thing that is still working.",
  ],
  avoid: [
    "For a button that is working, use the `loading` prop of Button. It draws the same spinner.",
    "If you know how far along it is, say so, for example \"3 of 10 files\".",
    "For something that is nearly instant, show nothing. A spinner that flashes makes it feel slower.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "with-text", title: "With text", description: "The words already say it, so the spinner is hidden from screen readers." },
    { name: "announced", title: "Read out from start to end", description: "The `status` element stays on the page and only its text changes, so each step is read out." },
    { name: "sizes", title: "Sizes and color", description: "It takes any `size-*` class and the color of the text." },
    { name: "in-components", title: "In a button and a badge", description: "It takes the icon size of the component around it." },
  ],
  customize: [
    { text: "Set the size and color with classes.", code: `<Spinner className="size-8 text-tb-link" />` },
    { text: "Turn it slower or faster.", code: `<Spinner className="[animation-duration:2s]" />` },
  ],
  accessibility: [
    "It has the role `status` and the name \"Loading\". Change the name with `aria-label` if something more exact is true, or if the page is in another language.",
    "If text next to it says the same thing, add `aria-hidden=\"true\"`, so it isn't read twice.",
    "Screen readers announce a `status` when its text changes, and often miss one that has just been added. If people have to hear it, keep a `<p role=\"status\">` on the page and change its text.",
    "When someone prefers reduced motion, it stands still and slowly fades in and out instead.",
  ],
  props: {
    Spinner: [
      ["aria-label", "The name for screen readers. It is \"Loading\" unless you change it."],
      ["aria-hidden", "Hides it from screen readers, for when text next to it already says it."],
    ],
  },
  shadcn: {
    page: "spinner",
    differences: ["Inside a Button or a Badge it takes their icon size, without a class of its own."],
  },
  related: ["button", "badge"],
} satisfies ComponentMeta;
