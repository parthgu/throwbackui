import type { ComponentMeta } from "../../meta";

export default {
  title: "Tile",
  group: "Layout",
  description: "A large glass link or button in three sizes: pill, default and tall.",
  use: [
    "A screen has a few large places to go or things to do, like a home screen, a dashboard or a phone menu.",
    "You want targets that are easy to hit with a thumb.",
    "Put tiles of different sizes close together in a grid, with 6 px between them (`gap-1.5`).",
    "Use primary for the one main action in the group, and at most once.",
  ],
  avoid: [
    "For an action in a form, a toolbar or a dialog, use Button.",
    "For text, forms or anything longer than two lines, use Card. It is flat and easier to read.",
    "For a full screen menu on a phone, use Mobile Menu. Its tiles also close the menu.",
    "To pick one of a few options, use Segmented Control or Radio Group.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "sizes", title: "Sizes", description: "A pill for one line with an icon, the default for a short label, and tall for media." },
    { name: "grid", title: "A grid of mixed sizes", description: "Tiles fill the space they get, so a tall one can stand next to three pills." },
    { name: "elements", title: "Button, link or static", description: "It is a button until you pass `render`. A tile that is a `<div>` only shows something and doesn't react." },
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
    { text: "A tile is as wide as its place in the grid. Use grid classes to make one span more.", code: `<Tile className="col-span-2">Living room</Tile>` },
    { text: "Icons are 20 px. In `TileMedia`, give a drawing or a picture its own size.", code: `<TileMedia>\n  <img src="/garden.jpg" alt="" className="size-full object-cover" />\n</TileMedia>` },
    { text: "Style another element as a tile with `tileVariants`.", code: `<summary className={tileVariants({ size: "pill" })}>More</summary>` },
    { text: "Change the corners and the glass of every tile with tokens.", code: `:root {\n  --tb-radius-tile: 16px;\n  --tb-radius-tile-lg: 24px;\n  --tb-glass-mid: rgb(220 226 236 / 0.6);\n}` },
  ],
  keyboard: [["Enter", "Follows the link or presses the button."], ["Space", "Presses the button."]],
  accessibility: [
    "It is a real `<button>` with `type=\"button\"`, or the real link you pass to `render`.",
    "The title and the description are both part of its name, so keep them short.",
    "Hide a picture that only decorates with `aria-hidden` or an empty `alt`.",
    "HTML has no disabled link. A disabled tile that is a link is made `inert`, so it can't be pressed, focused or read out.",
  ],
  props: {
    Tile: [
      ["disabled", "Turns the tile off."],
      ["render", "The element to use instead of a button, such as `<a href=\"/docs\" />` or `<div />`."],
    ],
  },
  related: ["mobile-menu", "card", "button", "segmented-control"],
} satisfies ComponentMeta;
