import type { ComponentMeta } from "../../meta";

export default {
  title: "Bubble",
  group: "AI",
  description: "A chat message. Blue for the sender, glass for the reply.",
  use: [
    "You show a conversation: between people, with support or with an assistant.",
    "Use the default with `align=\"end\"` for the person using the app, and secondary for every reply.",
    "Use ghost for long answers from an assistant, with headings, lists or code.",
    "Use destructive for a message that failed, and say so in words next to it.",
  ],
  avoid: [
    "For the box people type in, use Prompt Input.",
    "For news that comes and goes, such as \"Saved\", use Toast.",
    "For a note about a control, use Tooltip.",
    "For content that nobody said, use Card.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "variants", title: "Tones", description: "Three glossy or glass ones, three flat ones, and one with no frame." },
    { name: "failed", title: "A message that failed", description: "The words next to it say what the red means." },
    { name: "streaming", title: "Text that streams in", description: "Render the text you have so far. The bubble starts one line high and grows with it." },
    { name: "long-text", title: "Long text and links", description: "Links are underlined, and a long address breaks instead of making the page wider." },
    { name: "suggestions", title: "Suggested questions", description: "`render` turns the whole bubble into a button or a link." },
    { name: "reactions", title: "Reactions" },
  ],
  anatomy: `
<BubbleGroup>
  <Bubble>
    <BubbleContent />
    <BubbleReactions />
  </Bubble>
</BubbleGroup>`,
  customize: [
    { text: "A bubble is at most 80% as wide as the space it is in. Change that on `Bubble`.", code: `<Bubble className="max-w-full">…</Bubble>` },
    { text: "Classes for the padding and the text go on `BubbleContent`.", code: `<BubbleContent className="px-3 py-1.5 text-sm">On my way</BubbleContent>` },
    { text: "Change the corners with tokens. The tight one is on the side of the person speaking.", code: `:root {\n  --tb-radius-bubble: 14px;\n  --tb-radius-bubble-tight: 4px;\n}` },
  ],
  keyboard: [
    ["Tab", "Moves to a bubble that is a button or a link, and to links in the text."],
    ["Enter", "Presses the button or follows the link. Space also presses a button."],
  ],
  accessibility: [
    "Put the messages in an element with `role=\"log\"` and an `aria-label`, so new ones are read out. While text streams in, set `aria-busy` on it, so it is read once at the end.",
    "Only the color and the side show who is speaking. If the text doesn't make it clear, start the message with a hidden name: `<span className=\"sr-only\">You: </span>`.",
    "Give reactions `role=\"img\"` and an `aria-label` that says what they are.",
  ],
  props: {
    BubbleContent: [["render", "The element to use instead of a `<div>`, such as `<button type=\"button\" />` or `<a href=\"/orders\" />`."]],
  },
  shadcn: {
    page: "bubble",
    differences: [
      "The text is 16 px, not 14 px.",
      "Links in the text are underlined, unless you give them classes of their own.",
      "Reactions follow the reading direction, so they switch sides on a right to left page.",
    ],
  },
  related: ["prompt-input", "avatar", "spinner", "card"],
} satisfies ComponentMeta;
