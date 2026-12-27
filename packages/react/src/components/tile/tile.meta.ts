import type { ComponentMeta } from "../../meta";

export default {
  title: "Tile",
  group: "Layout",
  description: "A large button or link, in three sizes.",
  use: [
    "For a few large links or actions, such as on a home screen, a dashboard or a phone menu.",
    "When you need targets that are easy to tap.",
    "Combine different sizes in a grid with a 6 px gap (`gap-1.5`).",
    "Use the primary variant for the main action, at most once per group.",
  ],
  avoid: [
    "For an action in a form, a toolbar or a dialog, use Button.",
    "For text, forms or anything longer than two lines, use Card.",
    "For a full screen menu on a phone, use Mobile Menu. Its tiles also close the menu.",
    "To pick one of a few options, use Segmented Control or Radio Group.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "sizes", title: "Sizes", description: "Pill fits an icon and one line of text, default fits a short label, and tall has room for media." },
    { name: "grid", title: "A grid of mixed sizes", description: "Tiles fill their grid cell, so a tall one can sit next to three pills." },
    { name: "elements", title: "Button, link or static", description: "A tile is a button by default. Use `render` to make it a link, or a `<div>` that isn't interactive." },
    { name: "disabled", title: "Disabled" },
  ],
  anatomy: `
<Tile size="tall">
  <TileMedia />
  <span>
    <TileTitle />
    <TileDescription />
  </span>
</Tile>`,
  customize: [
    { text: "A tile is as wide as its grid cell. Use grid classes to make one span several columns.", code: `<Tile className="col-span-2">Living room</Tile>` },
    { text: "Icons are 20 px. In `TileMedia`, give a drawing or a picture its own size.", code: `<TileMedia>\n  <img src="/garden.jpg" alt="" className="size-full object-cover" />\n</TileMedia>` },
    { text: "Style another element as a tile with `tileVariants`.", code: `<summary className={tileVariants({ size: "pill" })}>More</summary>` },
    { text: "Change the corners and the glass of every tile with tokens.", code: `:root {\n  --tb-radius-tile: 16px;\n  --tb-radius-tile-lg: 24px;\n  --tb-glass-mid: #dfe5ee;\n}` },
  ],
  keyboard: [["Enter", "Follows the link or presses the button."], ["Space", "Presses the button."]],
  accessibility: [
    "It is a real `<button>` with `type=\"button\"`, or the real link you pass to `render`.",
    "The title and the description are both part of its name, so keep them short.",
    "Hide decorative images with `aria-hidden` or an empty `alt`.",
    "HTML has no disabled link. A disabled tile that is a link is made `inert`, so it can't be pressed, focused or read out.",
  ],
  props: {
    Tile: [
      ["disabled", "Disables the tile."],
      ["render", "The element to use instead of a button, such as `<a href=\"/docs\" />` or `<div />`. A component that renders a button needs its own `type=\"button\"` and `disabled`."],
    ],
  },
  related: ["mobile-menu", "card", "button", "segmented-control"],
} satisfies ComponentMeta;
