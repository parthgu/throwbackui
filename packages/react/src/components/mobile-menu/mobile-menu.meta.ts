import type { ComponentMeta } from "../../meta";

export default {
  title: "Mobile Menu",
  group: "Navigation",
  description: "A full-screen navigation menu for phones, built from tiles.",
  use: [
    "For site or app navigation that doesn't fit in the header on a phone.",
    "Use a tall tile for the most important page, pill or default tiles for the rest, and a primary tile at the end for the main action.",
    "Show it on small screens only. Add `md:hidden` to the trigger and show normal links on larger screens.",
  ],
  avoid: [
    "For the navigation of an app that also has a sidebar on a wide screen, use Sidebar. On phones it opens as a drawer.",
    "For the links in a header on a wide screen, use plain links.",
    "For a short list of actions on one thing, use Dropdown Menu.",
    "To ask a question or show a form on top of the page, use Dialog or Drawer.",
    "To switch between two to five views of the same page, use Tabs.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "current-page", title: "Closing after navigation", description: "Tiles close the menu when clicked. Mark the current page with `aria-current` and a check mark." },
    { name: "stay-open", title: "Tiles that keep it open", description: "Use a plain Tile for actions that shouldn't close the menu." },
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
    { text: "The panel has a faint dot grid background. Remove it with a class.", code: `<MobileMenuContent className="bg-none">…</MobileMenuContent>` },
  ],
  keyboard: [
    ["Enter, Space", "Open the menu from its button."],
    ["Tab, Shift + Tab", "Move through the tiles. Focus stays inside the menu."],
    ["Escape", "Closes the menu. Focus goes back to the button that opened it."],
  ],
  accessibility: [
    "It is a modal dialog, so the page behind it can't be reached or scrolled while it is open.",
    "`MobileMenuTitle` is the accessible name of the menu. Every menu needs one. Add `className=\"sr-only\"` if you don't want to show it.",
    "Put a `MobileMenuClose` in the header. Phones have no Escape key, so screen reader users need it to leave the menu.",
    "A MobileMenuTile closes the menu when it is pressed. Its slot is `tile`, as in Tile.",
    "The trigger and the close button need an `aria-label` if they only show an icon.",
  ],
  props: {
    MobileMenu: [
      ["open", "The controlled open state. Use it with `onOpenChange`."],
      ["defaultOpen", "Whether it is open initially, when uncontrolled."],
      ["onOpenChange", "Called when the menu opens or closes."],
    ],
    MobileMenuTrigger: [["render", "The button to use, such as `<Button size=\"icon\" />`."]],
    MobileMenuContent: [
      ["initialFocus", "The element that gets focus when the menu opens. By default it is the first button, and the menu itself on touch screens."],
      ["finalFocus", "The element that gets focus when it closes. By default it is the trigger."],
    ],
    MobileMenuClose: [["render", "The button to use, such as `<Button size=\"icon\" />`."]],
    MobileMenuTile: [["render", "The link to use, such as `<a href=\"/hours\" />`. Without it, the tile is a button. A component that renders a button needs its own `type=\"button\"` and `disabled`."]],
  },
  baseUi: "dialog",
  related: ["tile", "button", "dropdown-menu", "dialog", "drawer", "sidebar", "tabs"],
} satisfies ComponentMeta;
