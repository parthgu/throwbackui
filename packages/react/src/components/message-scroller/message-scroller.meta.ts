import type { ComponentMeta } from "../../meta";

export default {
  title: "Message Scroller",
  group: "AI",
  description: "A scrolling list for a conversation. It follows a response while it streams and keeps the user's place.",
  use: [
    "For the messages of an AI assistant. Set `scrollAnchor` on the user's messages and `autoScroll` on the provider.",
    "For a conversation between people, where older messages load at the top.",
    "To open a saved conversation at the last question. Use `defaultScrollPosition=\"last-anchor\"`.",
    "To jump to a message from a search result or a list of topics, with `useMessageScroller`.",
  ],
  avoid: [
    "For content that doesn't grow, such as a list in a panel, use Scroll Area.",
    "For the messages themselves, use Bubble inside a MessageScrollerItem.",
    "For thousands of messages, add a library that only renders the visible rows.",
  ],
  examples: [
    { name: "basic", title: "Streaming response", description: "A new question scrolls to the top, and the response fills the space below it. Scroll up while it streams, and it stops following." },
    { name: "saved", title: "Open at the last question", description: "Set `defaultScrollPosition=\"last-anchor\"`. If the last turn fits, it opens at the end." },
    { name: "history", title: "Load earlier messages", description: "The messages in view stay where they are. Give every message a stable `messageId`." },
    { name: "jump", title: "Jump to a message", description: "The hooks work in any component inside the provider." },
  ],
  anatomy: `<MessageScrollerProvider>
  <MessageScroller>
    <MessageScrollerViewport>
      <MessageScrollerContent>
        <MessageScrollerItem>{/* A Bubble */}</MessageScrollerItem>
      </MessageScrollerContent>
    </MessageScrollerViewport>
    <MessageScrollerButton />
  </MessageScroller>
</MessageScrollerProvider>`,
  customize: [
    { text: "MessageScroller fills its parent, so the parent needs a height.", code: `<div className="flex h-dvh flex-col">\n  <MessageScrollerProvider>\n    <MessageScroller className="flex-1">…</MessageScroller>\n  </MessageScrollerProvider>\n</div>` },
    { text: "The gap between messages and the space around them are classes on the content. Keep some padding, or the shadows of the bubbles are cut off.", code: `<MessageScrollerContent className="gap-3 p-6">` },
    { text: "A part of the row before a new question stays visible. Change how much on the provider.", code: `<MessageScrollerProvider scrollPreviousItemPeek={24}>` },
    { text: "At either end of the list, scrolling continues on the page. For a chat that fills the screen, turn that off on the viewport. On a phone, it also keeps a pull at the top from reloading the page.", code: `<MessageScrollerViewport className="overscroll-contain">` },
    { text: "The frame and the viewport have a `data-scrollable` attribute with `start`, `end` or both. Use it for a line at the edge, for example.", code: `<MessageScroller className="border-b border-transparent data-[scrollable~=end]:border-tb-line">` },
  ],
  keyboard: [
    ["Tab", "Moves to the list when it can scroll, then to links and buttons in it, and to the scroll button."],
    ["Arrow keys, Page Up, Page Down", "Scroll the list while it has focus. Scrolling up stops following a response."],
    ["Home, End", "Go to the first or the newest message. At the end, it follows again."],
    ["Enter, Space", "Press the scroll button. Focus then moves to the list."],
  ],
  accessibility: [
    "The viewport is a region named \"Messages\". Give it an `aria-label` that says which conversation it is, if there can be more than one.",
    "The content has `role=\"log\"`, so screen readers read out new messages. Set `aria-busy` while a response streams, so it is read once at the end.",
    "Color and position show who sent a message, but screen readers can't see either. If the text doesn't make it clear, add a hidden name: `<span className=\"sr-only\">You: </span>`.",
    "The scroll button can't get focus while it is hidden.",
    "With reduced motion, it jumps instead of scrolling smoothly.",
  ],
  shadcn: {
    page: "message-scroller",
    differences: [
      "It doesn't need the `@shadcn/react` package. The scroll behavior is part of the component.",
      "It includes our scroll bar, and the content has 16 px of padding.",
      "The page scrolls smoothly to a new `scrollAnchor` row, unless the user prefers reduced motion.",
      "At either end of the list, scrolling continues on the page. Add `overscroll-contain` to the viewport to turn that off.",
      "There is no `spacerClassName` and no `data-autoscrolling`. The space below a new question is a bottom margin on the content.",
      "`data-pending-scroll` is only on the viewport. In a function for `render`, the state of MessageScrollerButton is that of Button.",
      "Rows outside the viewport are rendered normally, because `content-visibility` would cut off the shadows of bubbles.",
    ],
  },
  related: ["bubble", "prompt-input", "reasoning", "tool", "scroll-area"],
} satisfies ComponentMeta;
