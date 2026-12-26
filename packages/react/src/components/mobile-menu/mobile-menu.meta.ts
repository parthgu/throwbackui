import type { ComponentMeta } from "../../meta";

export default {
  title: "Mobile Menu",
  group: "Navigation",
  description: "A full screen phone menu made of tiles.",
  use: [
    "A site or an app has more places to go than fit in the header on a phone.",
    "Give the most important page a tall tile, the everyday ones a pill or a default tile, and the main action a primary tile at the end.",
    "Show it on small screens only. Add `md:hidden` to the trigger and show normal links from that width up.",
  ],
  avoid: [
    "For the links in a header on a wide screen, use plain links.",
    "For a short list of actions on one thing, use Dropdown Menu.",
    "To ask a question or show a form on top of the page, use Dialog.",
    "To switch between two to five views of the same page, use Tabs.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "current-page", title: "Closing after navigation", description: "A tile closes the menu when it is pressed. Mark the current page with `aria-current` and a check mark." },
    { name: "stay-open", title: "Tiles that keep it open", description: "Use a plain Tile for something people press more than once." },
  ],
  anatomy: `
<MobileMenu>
  <MobileMenuTrigger />
  <MobileMenuContent>
    <MobileMenuHeader>
      <MobileMenuTitle />
      <MobileMenuClose />
    </MobileMenuHeader>
    <MobileMenuRow>
      <MobileMenuTile />
      <MobileMenuTile />
    </MobileMenuRow>
  </MobileMenuContent>
</MobileMenu>`,
  customize: [
    { text: "The tiles in a row share its width. To stack a few next to a tall one, put them in a grid.", code: `<MobileMenuRow>\n  <MobileMenuTile size="tall">Bread</MobileMenuTile>\n  <div className="grid gap-1.5">\n    <MobileMenuTile size="pill">Hours</MobileMenuTile>\n    <MobileMenuTile size="pill">Visit us</MobileMenuTile>\n  </div>\n</MobileMenuRow>` },
    { text: "With Next.js or another router, pass its link to `render`.", code: `<MobileMenuTile render={<Link href="/hours" />}>Hours</MobileMenuTile>` },
    { text: "The panel has a faint dot grid behind the glass. Take it away with a class.", code: `<MobileMenuContent className="bg-none">…</MobileMenuContent>` },
  ],
  keyboard: [
    ["Enter, Space", "Open the menu from its button."],
    ["Tab, Shift + Tab", "Move through the tiles. Focus stays inside the menu."],
    ["Escape", "Closes the menu. Focus goes back to the button that opened it."],
  ],
  accessibility: [
    "It is a modal dialog, so the page behind it can't be reached or scrolled while it is open.",
    "`MobileMenuTitle` gives it a name. Every menu needs one. Add `className=\"sr-only\"` if you don't want to show it.",
    "Put a `MobileMenuClose` in the header. A phone has no Escape key, and a screen reader can't leave the menu without one.",
    "The trigger and the close button need an `aria-label` if they only show an icon.",
  ],
  props: {
    MobileMenu: [
      ["open", "Whether the menu is open. Set it, together with `onOpenChange`, to open and close it yourself."],
      ["defaultOpen", "Whether it starts open, if you don't set `open`."],
      ["onOpenChange", "Called when the menu opens or closes."],
    ],
    MobileMenuTrigger: [["render", "The button to use, such as `<Button size=\"icon\" />`."]],
    MobileMenuContent: [
      ["initialFocus", "The element that gets focus when the menu opens. By default it is the first one."],
      ["finalFocus", "The element that gets focus when it closes. By default it is the trigger."],
    ],
    MobileMenuClose: [["render", "The button to use, such as `<Button size=\"icon\" />`."]],
    MobileMenuTile: [["render", "The link to use, such as `<a href=\"/hours\" />`. Without it, the tile is a button."]],
  },
  baseUi: "dialog",
  related: ["tile", "button", "dropdown-menu", "dialog", "tabs"],
} satisfies ComponentMeta;
