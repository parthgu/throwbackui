import type { ComponentMeta } from "../../meta";

export default {
  title: "Badge",
  group: "Data display",
  description: "A short, flat label for a status, a count or a category.",
  use: [
    "Something in a list or a card has a status, such as Paid, Draft or Late.",
    "A number belongs to something, such as unread messages next to a folder.",
    "Use destructive only when something is wrong and someone should look at it.",
    "Use secondary or outline when many are on the screen, so the blue ones keep their meaning.",
  ],
  avoid: [
    "To start an action or switch a filter on, use Button. A badge is flat with small corners, so nobody expects it to do something.",
    "For a sentence, write normal text. A badge holds one to three words.",
    "To pick one of a few options, use Segmented Control.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "variants", title: "Variants" },
    { name: "status", title: "Status", description: "An icon or a dot with words, so the color is never the only sign." },
    { name: "counts", title: "Counts", description: "A single digit is as wide as it is high." },
    { name: "in-card", title: "In a card", description: "It fits in the `CardAction` of a card." },
    { name: "as-link", title: "As a link", description: "`render` makes it a real link, which gets a hover color and a focus ring." },
  ],
  customize: [
    { text: "Classes you pass win over the built-in ones.", code: `<Badge className="rounded-full">New</Badge>` },
    { text: "The pale blue and pale red come from tokens, which other components use as well.", code: `:root {\n  --tb-soft: #e6f4ea;\n  --tb-link: #1d5a26;\n}` },
  ],
  accessibility: [
    "It is a `<span>` and is read as part of the text around it.",
    "Don't let the color say it alone. \"Late\" with an icon works, and a red badge with only a date doesn't.",
    "A number needs words that say what it counts. Put them next to it, or inside it with `sr-only`.",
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
  related: ["button", "card", "avatar", "spinner"],
} satisfies ComponentMeta;
