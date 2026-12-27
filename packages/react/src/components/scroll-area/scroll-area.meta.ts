import type { ComponentMeta } from "../../meta";

export default {
  title: "Scroll Area",
  group: "Layout",
  description: "A scrolling container with the same scroll bars in every browser.",
  use: [
    "For a list or a log with a fixed height inside a panel, such as a Card, a Window or a Popover.",
    "For a row of items that is wider than its container, with a horizontal ScrollBar.",
    "When the scroll bar should stay visible, so people see that there is more.",
  ],
  avoid: [
    "For the whole page, use the scrolling of the browser.",
    "Dialog, Drawer, Select, Command and Table already scroll by themselves.",
    "For very long lists, use a library that only renders the visible rows.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "Set the height on ScrollArea." },
    { name: "horizontal", title: "Horizontal", description: "Add a ScrollBar with `orientation=\"horizontal\"`, and `w-max` on the content." },
    { name: "in-window", title: "In both directions", description: "The two scroll bars leave the corner free." },
  ],
  anatomy: `<ScrollArea>
  {/* Anything */}
  <ScrollBar orientation="horizontal" />
</ScrollArea>`,
  customize: [
    { text: "Use `max-h-*` if it should only scroll when the content is long.", code: `<ScrollArea className="max-h-80">…</ScrollArea>` },
    { text: "The scroll bar lies over the content. Add padding at the end to keep text clear of it.", code: `<ScrollArea className="h-72">\n  <div className="pe-4">…</div>\n</ScrollArea>` },
  ],
  keyboard: [
    ["Arrow keys", "Scroll while the area has focus."],
    ["Page Up, Page Down", "Scroll up or down by one screen."],
    ["Home, End", "Go to the top or the bottom."],
  ],
  accessibility: [
    "It can have focus when there is something to scroll, so it works with the keyboard.",
    "It scrolls like any other element. Only the scroll bars are drawn.",
    "If the area is an important part of the page, put it in a `<section>` with a heading or an `aria-label`.",
  ],
  props: {
    ScrollArea: ["overflowEdgeThreshold"],
    ScrollBar: ["orientation", "keepMounted"],
  },
  shadcn: {
    page: "scroll-area",
    differences: ["A maximum height works too."],
  },
  baseUi: "scroll-area",
  related: ["table", "window", "card", "separator"],
} satisfies ComponentMeta;
