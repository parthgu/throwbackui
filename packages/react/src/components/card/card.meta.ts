import type { ComponentMeta } from "../../meta";

export default {
  title: "Card",
  group: "Layout",
  description: "A container for related content, such as text, a form, an image or a stat.",
  use: [
    "To group related content, such as a plan, an invoice or a set of settings.",
    "For a grid of similar items, such as stats, products or articles.",
    "Put actions that apply to the whole card in the footer.",
  ],
  avoid: [
    "If the whole thing is one link or button, use Tile. A Card isn't clickable.",
    "For a grid of features or a menu, use Tile.",
    "For something that opens on top of the page, use Popover or Dialog.",
    "Don't put a Card inside a Card. Use a Separator or spacing instead.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "pricing", title: "Pricing", description: "Cards in the same grid row have equal heights. Add `flex-1` to the content to line up the buttons." },
    { name: "settings", title: "Settings with a form", description: "Wrap the card in the form, so the button in the footer submits it." },
    { name: "image", title: "With an image", description: "An `img`, `svg`, `picture` or `video` as the first child goes edge to edge and follows the corners." },
    { name: "stats", title: "Stats", description: "`size=\"sm\"` reduces the padding." },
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
    { text: "All the padding comes from one variable, so you can change it with one class.", code: `<Card className="[--card-spacing:--spacing(8)]">` },
    { text: "Add a border class to the header to get a divider. The spacing adjusts.", code: `<CardHeader className="border-b">` },
    { text: "Change the corners, border or background of every card with the tokens. Tiles and popups share the corners.", code: `:root {\n  --tb-radius-tile: 16px;\n  --tb-line: #d5d9df;\n}` },
  ],
  accessibility: [
    "A card is a plain `<div>` with no role.",
    "The title is a `<div>` too, because the right heading level depends on the page. Put an `<h2>` or `<h3>` inside it, so screen reader users can jump between cards.",
    "For a list of cards, use a `<ul>` with a card in each `<li>`, so the number of cards is read out.",
    "A picture needs an `alt` that says what it shows, or an empty one if it is only decoration.",
  ],
  shadcn: {
    page: "card",
    differences: [
      "Text is 16 px, and there is more padding.",
      "The footer has a line above it and no gray background.",
      "An `svg`, `picture` or `video` at the top or bottom touches the edges too, not only an `img`.",
      "In a very narrow card the `CardAction` goes under the title.",
    ],
  },
  related: ["tile", "window", "separator", "badge", "button"],
} satisfies ComponentMeta;
