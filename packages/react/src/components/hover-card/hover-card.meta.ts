import type { ComponentMeta } from "../../meta";

export default {
  title: "Hover Card",
  group: "Overlays",
  description: "A preview of a link that appears on hover or keyboard focus.",
  use: [
    "To preview the page behind a link, such as a profile, an article or an issue.",
    "Only for content that is also on that page, because many people never see the card.",
  ],
  avoid: [
    "For the name of an icon button, use Tooltip.",
    "For content that everyone needs, or with buttons and fields in it, use Popover. It opens with a click.",
    "Don't use it on buttons. The trigger has to be a link.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "in-text", title: "In a paragraph", description: "Keep the link underlined, so it can be recognized as a link." },
    { name: "sides", title: "Sides", description: "Set `side`. It flips to the other side when there isn't enough room. `delay` on the trigger is the time until it opens, in milliseconds." },
  ],
  anatomy: `
<HoverCard>
  <HoverCardTrigger />
  <HoverCardContent />
</HoverCard>
`,
  customize: [
    { text: "It is 288 px wide. Set another width with a class.", code: `<HoverCardContent className="w-80">…</HoverCardContent>` },
    { text: "Remove the padding for a picture that fills the card.", code: `<HoverCardContent className="p-0">…</HoverCardContent>` },
    { text: "With Next.js or another router, pass its link to `render`.", code: `<HoverCardTrigger render={<Link href="/people/ines" />}>Ines</HoverCardTrigger>` },
  ],
  keyboard: [
    ["Tab", "Shows the card when the link gets focus."],
    ["Enter", "Opens the link."],
    ["Escape", "Hides the card. Focus stays on the link."],
  ],
  accessibility: [
    "Screen readers don't announce the card, and it doesn't open on touch screens. Everything in it has to be on the linked page too.",
    "Don't put links or buttons in the card, because the keyboard can't reach them.",
    "The pointer can move onto the card without closing it, so people who zoom in can read it.",
    "The text of the link has to make sense without the card.",
  ],
  props: {
    HoverCard: ["open", "defaultOpen", "onOpenChange"],
    HoverCardTrigger: [["href", "The address of the link."], "render", "delay", "closeDelay"],
  },
  shadcn: {
    page: "hover-card",
    differences: [
      "The trigger has a focus ring.",
      "It scrolls when the content is taller than the screen, and keeps 8 px away from the edges.",
    ],
  },
  baseUi: "preview-card",
  related: ["tooltip", "popover", "avatar"],
} satisfies ComponentMeta;
