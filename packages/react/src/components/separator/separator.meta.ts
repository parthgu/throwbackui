import type { ComponentMeta } from "../../meta";

export default {
  title: "Separator",
  group: "Layout",
  description: "A thin line between two pieces of content.",
  use: [
    "To divide sections inside a Card, a Popover or a page where spacing alone isn't clear enough.",
    "Between short items in a row, such as links or facts, with `orientation=\"vertical\"`.",
  ],
  avoid: [
    "Between the rows of a list, use the `divide-y divide-tb-line` classes on the list.",
    "In a menu, a toolbar or a field group, use the separator of that component, such as DropdownMenuSeparator.",
    "If more space between the sections is enough, leave the line out.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "vertical", title: "Vertical", description: "A vertical line is as tall as its flex container." },
    { name: "in-card", title: "In a card", description: "Above a total. For the actions of a card, CardFooter already has a line." },
  ],
  customize: [
    { text: "The line is a border. Change its color with a border class.", code: `<Separator className="border-tb-edge" />` },
    { text: "Add space around it with a margin.", code: `<Separator className="my-6" />` },
    { text: "Make a vertical line shorter than its container.", code: `<Separator orientation="vertical" className="h-4 self-center" />` },
  ],
  accessibility: [
    "It has the role `separator`, and a vertical one says so.",
    "If the line is only decoration, add `aria-hidden=\"true\"`.",
  ],
  props: {
    Separator: ["orientation"],
  },
  shadcn: {
    page: "separator",
    differences: ["It is a border instead of a background, so it stays visible in high contrast mode. Color it with `border-*` instead of `bg-*`."],
  },
  baseUi: "separator",
  related: ["card", "button-group", "toolbar"],
} satisfies ComponentMeta;
