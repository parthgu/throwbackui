import type { ComponentMeta } from "../../meta";

export default {
  title: "Accordion",
  group: "Navigation",
  description: "A list of headings that expand to show their content.",
  use: [
    "For FAQs and other lists where people only need one or two of the answers.",
    "For extra details that would make a page too long, such as delivery and returns on a product page.",
    "For groups of settings or filters in a sidebar.",
  ],
  avoid: [
    "When most people need all of the text, show it under normal headings.",
    "When the parts are equally important and only one is needed at a time, use Tabs.",
    "For a list of actions, use Dropdown Menu.",
    "Don't put an accordion inside another one. Give the part its own page.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "questions", title: "Questions in a card", description: "With `hiddenUntilFound`, the browser's find-in-page also searches closed items and opens the one that matches. Try searching for charities or 60 days." },
    { name: "multiple", title: "Multiple open", description: "With `multiple`, opening one leaves the others open." },
    { name: "disabled", title: "Disabled" },
  ],
  anatomy: `<Accordion>
  <AccordionItem>
    <AccordionTrigger />
    <AccordionContent />
  </AccordionItem>
</Accordion>`,
  customize: [
    { text: "Classes on AccordionContent apply to the text, not to the wrapper that animates the height." , code: `<AccordionContent className="text-tb-ink">…</AccordionContent>` },
    { text: "Make the rows more compact. Keep them at least 40 px high.", code: `<AccordionTrigger className="min-h-10 py-2 text-sm">…</AccordionTrigger>` },
  ],
  keyboard: [
    ["Tab", "Moves to the next heading, or into the text of an open one."],
    ["Enter, Space", "Open or close the item."],
  ],
  accessibility: [
    "Every trigger is a button inside a heading, so screen reader users can jump between them. Set `headingLevel` on Accordion to one below the heading above it.",
    "Find-in-page only searches closed items when `hiddenUntilFound` is set. Browsers that don't support it keep the item closed.",
    "Without `hiddenUntilFound` or `keepMounted`, the content of a closed item isn't rendered, so search engines can't read it.",
  ],
  props: {
    Accordion: ["value", "defaultValue", "onValueChange", "multiple", "hiddenUntilFound", "keepMounted", ["disabled", "Disables every item."]],
    AccordionItem: [["value", "Names the item, for `value` and `defaultValue`."], "onOpenChange", ["disabled", "Disables this item."]],
  },
  shadcn: {
    page: "accordion",
    differences: [
      "Adds `headingLevel` to Accordion. The default is 3, as in shadcn/ui.",
      "Uses one chevron that rotates, instead of swapping two icons.",
      "The height is animated with a CSS transition, so you don't need to add keyframes to your theme.",
    ],
  },
  baseUi: "accordion",
  related: ["tabs", "card", "dropdown-menu"],
} satisfies ComponentMeta;
