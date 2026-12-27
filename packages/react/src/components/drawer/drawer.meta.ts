import type { ComponentMeta } from "../../meta";

export default {
  title: "Drawer",
  group: "Overlays",
  description: "A panel that slides in from an edge of the screen and can be swiped away.",
  use: [
    "On phones, for details or a short task that opens from the bottom, near the thumb.",
    "On wide screens, for a form or details beside the page, from the right.",
    "For a list that starts low and can be dragged up to fill the screen, with `snapPoints`.",
  ],
  avoid: [
    "To confirm that something should be deleted, use Alert Dialog.",
    "For a short form on a wide screen, use Dialog.",
    "For the main menu on a phone, use Mobile Menu, or Sidebar for an app that shows it beside the page on a wide screen.",
    "For a list of actions, use Dropdown Menu.",
    "For a long form with several steps, use a page with its own URL.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "It opens from the bottom. `showSwipeHandle` adds the handle." },
    { name: "sides", title: "Sides", description: "`swipeDirection` is the direction that closes it, so `right` opens it on the right." },
    { name: "form", title: "Form", description: "Control `open` to close it after saving." },
    { name: "scrolling", title: "Long content", description: "Long content scrolls, while the header and footer stay in place. It never covers the whole screen." },
    { name: "snap-points", title: "Snap points", description: "It stops at each height in `snapPoints`: a length, or a fraction of the screen." },
    { name: "nested", title: "Nested", description: "A Drawer inside another one opens in front of it. Avoid more than two." },
  ],
  anatomy: `
<Drawer>
  <DrawerTrigger />
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle />
      <DrawerDescription />
    </DrawerHeader>
    {/* Anything */}
    <DrawerFooter>
      <DrawerClose />
    </DrawerFooter>
  </DrawerContent>
</Drawer>
`,
  customize: [
    { text: "A drawer on the left or the right is 384 px wide, and at most 85% of the screen. Change it with a class.", code: `<DrawerContent className="w-[min(32rem,85%)]">…</DrawerContent>` },
    { text: "On wide screens, limit the width of the content, or of the drawer itself.", code: `<DrawerContent className="mx-auto max-w-xl">…</DrawerContent>` },
    { text: "Change the padding with `--inset`. The header and footer use it too.", code: `<DrawerContent className="[--inset:32px]">…</DrawerContent>` },
  ],
  keyboard: [
    ["Tab, Shift + Tab", "Moves through the drawer and wraps around at the end."],
    ["Escape", "Closes it and returns focus to the button that opened it."],
  ],
  accessibility: [
    "Every drawer needs a `DrawerTitle`, which becomes its name. To hide it, add the class `sr-only`.",
    "Always include a DrawerClose or another button that closes it. Swiping doesn't work with a keyboard or a screen reader.",
    "Focus starts on the first field or button. On touch screens it starts on the panel, so the keyboard doesn't open. In a long text it starts on the part that scrolls, so the arrow keys work. Change it with `initialFocus`.",
    "With `snapPoints`, everything can be scrolled into view at each stop. Dragging only makes the drawer larger.",
    "The page behind it can't be scrolled, clicked or read until it closes. Set `modal={false}` on Drawer to keep the page usable.",
    "It stays above the on-screen keyboard of a phone. With reduced motion it appears without sliding.",
  ],
  props: {
    Drawer: [
      "open",
      "defaultOpen",
      "onOpenChange",
      ["swipeDirection", "The direction that closes it: `down`, `up`, `left` or `right`. It opens from that side."],
      ["snapPoints", "The heights where it stops: a fraction of the screen up to 1, a number of pixels, or a length such as `\"20rem\"`."],
      "snapPoint",
      "onSnapPointChange",
      "modal",
      "disablePointerDismissal",
    ],
    DrawerTrigger: ["render"],
    DrawerContent: [
      ["initialFocus", "What gets focus when it opens: a ref, or false to leave focus where it is."],
      ["finalFocus", "What gets focus when it closes: a ref, or false to leave focus where it is."],
    ],
    DrawerClose: ["render"],
  },
  shadcn: {
    page: "drawer",
    differences: [
      "The header and the footer stay in place when the content is long.",
      "The padding comes from `--inset` on DrawerContent, so the content doesn't need its own `p-4`.",
      "The buttons in the footer are in a row, with the main one last.",
    ],
  },
  baseUi: "drawer",
  related: ["dialog", "alert-dialog", "mobile-menu", "sidebar", "popover"],
} satisfies ComponentMeta;
