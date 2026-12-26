import type { ComponentMeta } from "../../meta";

export default {
  title: "Card",
  group: "Layout",
  description: "A flat white surface that keeps one subject together: text, a form, a picture or a number.",
  use: [
    "Content about one thing needs an edge around it, such as a plan, an invoice or a group of settings.",
    "Several of the same kind sit next to each other in a grid, such as stats, products or articles.",
    "Use the footer for the actions that belong to everything in the card.",
  ],
  avoid: [
    "If the whole thing is one link or button, use Tile. A Tile is small, made of glass and pressed. A Card is flat, holds content and is never pressed itself.",
    "For a grid of features or a menu, use Tile.",
    "For something that opens on top of the page, use Popover or Dialog.",
    "Don't put a Card inside a Card. Use a line or some space instead.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "pricing", title: "Pricing", description: "Cards in a grid row are equally tall. `flex-1` on the content lines up the buttons." },
    { name: "settings", title: "Settings with a form", description: "The form goes around the card, so the button in the footer submits it." },
    { name: "image", title: "With a picture", description: "An `img`, `svg`, `picture` or `video` that comes first touches the edges and follows the corners." },
    { name: "stats", title: "Stats", description: "`size=\"sm\"` has less space inside." },
  ],
  anatomy: `<Card>
  <CardHeader>
    <CardTitle />
    <CardDescription />
    <CardAction />
  </CardHeader>
  <CardContent />
  <CardFooter />
</Card>`,
  customize: [
    { text: "All the space inside comes from one variable, so one class changes it everywhere.", code: `<Card className="[--card-spacing:--spacing(8)]">` },
    { text: "Add a line under the header with a border class. The space under it follows.", code: `<CardHeader className="border-b">` },
    { text: "Change the corners, the edge or the surface of every card with the tokens. Tiles and popups share the corners.", code: `:root {\n  --tb-radius-tile: 16px;\n  --tb-line: #d5d9df;\n}` },
  ],
  accessibility: [
    "A card is a plain `<div>` and says nothing to a screen reader by itself.",
    "The title is a `<div>` too, because only you know the right heading level. Put an `<h2>` or `<h3>` inside it, so people can jump from card to card.",
    "For a list of cards, use a `<ul>` with a card in each `<li>`, so the number of cards is read out.",
    "A picture needs an `alt` that says what it shows, or an empty one if it is only decoration.",
  ],
  shadcn: {
    page: "card",
    differences: [
      "Text is 16 px, and there is more space inside.",
      "The footer has a line above it and no gray background.",
      "An `svg`, `picture` or `video` at the top or bottom touches the edges too, not only an `img`.",
      "In a very narrow card the `CardAction` goes under the title.",
    ],
  },
  related: ["tile", "badge", "button"],
} satisfies ComponentMeta;
