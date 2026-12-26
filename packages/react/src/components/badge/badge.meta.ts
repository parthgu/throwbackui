import type { ComponentMeta } from "../../meta";

export default {
  title: "Badge",
  group: "Data display",
  description: "A small label for a status, count or category.",
  use: [
    "To show a status in a list or card, such as Paid, Draft or Late.",
    "To show a count, such as the unread messages in a folder.",
    "Use destructive only for problems that need attention.",
    "Use secondary or outline when there are many badges on the page, so the blue ones still stand out.",
  ],
  avoid: [
    "To start an action or switch a filter on, use Button. A badge doesn't look clickable.",
    "For a sentence, write normal text. A badge holds one to three words.",
    "To pick one of a few options, use Segmented Control.",
    "To show a key or a shortcut, use Kbd.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "variants", title: "Variants" },
    { name: "status", title: "Status", description: "Add an icon or a dot, so the status doesn't rely on color alone." },
    { name: "counts", title: "Counts", description: "A single digit makes a square badge." },
    { name: "in-card", title: "In a card", description: "Put it in `CardAction` to place it in the header." },
    { name: "as-link", title: "As a link", description: "Use `render` to make it a link, with a hover color and a focus ring." },
  ],
  customize: [
    { text: "Your classes override the built-in ones.", code: `<Badge className="rounded-full">New</Badge>` },
    { text: "The pale blue and pale red are tokens shared with other components.", code: `:root {\n  --tb-soft: #e6f4ea;\n  --tb-link: #1d5a26;\n}` },
  ],
  accessibility: [
    "It is a `<span>` and is read as part of the text around it.",
    "Don't rely on color alone. \"Late\" with an icon works. A red badge with only a date doesn't.",
    "Say what a number counts, in text next to it or with `sr-only` text inside it.",
    "Icons and dots next to a word are decoration, so hide them with `aria-hidden=\"true\"`.",
    "The `link` variant only looks like a link. Use it together with `render={<a href=\"…\" />}`.",
  ],
  props: {
    Badge: [["render", "Makes it another element, for example a link: `render={<a href=\"/docs\" />}`."]],
  },
  shadcn: {
    page: "badge",
    differences: ["The default is pale blue with blue text, not a solid color, because solid blue means a button here."],
  },
  related: ["button", "card", "avatar", "kbd", "spinner"],
} satisfies ComponentMeta;
