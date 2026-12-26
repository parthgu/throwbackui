import type { ComponentMeta } from "../../meta";

export default {
  title: "Accordion",
  group: "Navigation",
  description: "A list of headings that open to show the text under them.",
  use: [
    "A list of questions and answers, where most people need one or two of the answers.",
    "Extra details that would make a page too long, such as delivery and returns on a product page.",
    "Groups of settings or filters in a narrow column.",
  ],
  avoid: [
    "When most people need all of the text, show it under normal headings.",
    "When the parts are equally important and only one is needed at a time, use Tabs.",
    "For a list of actions, use Dropdown Menu.",
    "Don't put an accordion inside another one. Give the part its own page.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "questions", title: "Questions in a card", description: "With `hiddenUntilFound`, the browser's own page search finds text in closed answers and opens the right one. Try searching for charities or 60 days." },
    { name: "multiple", title: "Several open", description: "With `multiple`, opening one leaves the others open." },
    { name: "disabled", title: "Disabled" },
  ],
  anatomy: `<Accordion>
  <AccordionItem>
    <AccordionTrigger />
    <AccordionContent />
  </AccordionItem>
</Accordion>`,
  customize: [
    { text: "Classes on AccordionContent go on the text. The part around it handles the height." , code: `<AccordionContent className="text-tb-ink">…</AccordionContent>` },
    { text: "Make a crowded list tighter. Rows should stay at least 40 px high.", code: `<AccordionTrigger className="min-h-10 py-2 text-sm">…</AccordionTrigger>` },
  ],
  keyboard: [
    ["Tab", "Moves to the next heading, or into the text of an open one."],
    ["Enter, Space", "Open or close the item."],
  ],
  accessibility: [
    "Every trigger is a button inside a heading, so people can jump from one to the next. Set `headingLevel` on Accordion to one below the heading above it.",
    "The browser can only search closed text when `hiddenUntilFound` is set. Browsers without that feature keep the text closed, and everything else works the same.",
    "Without `hiddenUntilFound` or `keepMounted`, the text of a closed item is not on the page, so search engines can't read it.",
  ],
  props: {
    Accordion: ["value", "defaultValue", "onValueChange", "multiple", "hiddenUntilFound", "keepMounted", ["disabled", "Turns every item off."]],
    AccordionItem: [["value", "Names the item, for `value` and `defaultValue`."], "onOpenChange", ["disabled", "Turns this item off."]],
  },
  shadcn: {
    page: "accordion",
    differences: [
      "Adds `headingLevel` to Accordion. The default is 3, as in shadcn/ui.",
      "One chevron turns around, in place of two that swap.",
      "The height is a CSS transition, so there are no animations to add to your theme.",
    ],
  },
  baseUi: "accordion",
  related: ["tabs", "card", "dropdown-menu"],
} satisfies ComponentMeta;
