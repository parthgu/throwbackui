import type { ComponentMeta } from "../../meta";

export default {
  title: "Bubble",
  group: "AI",
  description: "A chat message bubble, with variants for sent and received messages.",
  use: [
    "For conversations between people, with support or with an AI assistant.",
    "Use the default variant with `align=\"end\"` for the current user, and secondary for replies.",
    "Use ghost for long assistant answers with headings, lists or code.",
    "Use destructive for a message that failed to send, and explain what happened next to it.",
  ],
  avoid: [
    "For the text box, use Prompt Input.",
    "For the scrolling list around the messages, use Message Scroller.",
    "For a short notification, such as \"Saved\", use Toast.",
    "For a note about a control, use Tooltip.",
    "For content that isn't a message, use Card.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "variants", title: "Variants", description: "Default, secondary and destructive are glossy. Outline, muted and tinted are flat. Ghost has no background." },
    { name: "failed", title: "Failed message", description: "Explain the error in text next to the message." },
    { name: "streaming", title: "Streaming text", description: "Render the text as it arrives, and the bubble grows with it." },
    { name: "long-text", title: "Long text and links", description: "Links are underlined, and long URLs wrap instead of overflowing." },
    { name: "suggestions", title: "Suggested questions", description: "Use `render` to turn the whole bubble into a button or a link." },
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
    { text: "Change the corners with tokens. The smaller corner is on the sender's side.", code: `:root {\n  --tb-radius-bubble: 14px;\n  --tb-radius-bubble-tight: 4px;\n}` },
  ],
  keyboard: [
    ["Tab", "Moves to a bubble that is a button or a link, and to links in the text."],
    ["Enter", "Presses the button or follows the link. Space also presses a button."],
  ],
  accessibility: [
    "Put the messages in an element with `role=\"log\"` and an `aria-label`, so new ones are read out. While text streams in, set `aria-busy` on it, so it is read once at the end.",
    "Color and position show who sent a message, but screen readers can't see either. If the text doesn't make it clear, add a hidden name: `<span className=\"sr-only\">You: </span>`.",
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
  related: ["message-scroller", "prompt-input", "avatar", "spinner", "card"],
} satisfies ComponentMeta;
