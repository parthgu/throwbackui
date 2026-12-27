import type { ComponentMeta } from "../../meta";

export default {
  title: "Table",
  group: "Data display",
  description: "Rows and columns of data, with a header, a footer and a caption.",
  use: [
    "To compare the same details of several things, such as invoices, files or members.",
    "For numbers that people scan or add up.",
    "Use the plain variant inside a Card or a Window.",
  ],
  avoid: [
    "For a list with one or two details per item, use a list.",
    "For a few facts about one thing, use a description list in a Card.",
    "To pick one option from a list, use Radio Group or Select.",
    "To arrange a page, use grid or flex classes.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "Align numbers to the end and add `tabular-nums`, so the digits line up." },
    { name: "selection", title: "Row selection", description: "Set `data-state=\"selected\"` on the row. The column of checkboxes stays narrow by itself." },
    { name: "sorting", title: "Sorting", description: "Put a ghost Button in the heading, and set `aria-sort` on the column that is sorted." },
    { name: "in-card", title: "In a card, with actions", description: "The plain variant has no border or background of its own. Put it directly in the Card, not in CardContent, and its text lines up with the title." },
  ],
  anatomy: `<Table>
  <TableCaption />
  <TableHeader>
    <TableRow>
      <TableHead />
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell />
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell />
    </TableRow>
  </TableFooter>
</Table>`,
  customize: [
    { text: "Text stays on one line, and a wide table scrolls sideways. Let a column with long text wrap.", code: `<TableCell className="min-w-60 whitespace-normal">…</TableCell>` },
    { text: "Make the rows less tall.", code: `<TableCell className="h-9 py-1">…</TableCell>` },
    { text: "Turn off the hover color of a row.", code: `<TableRow className="hover:bg-transparent">…</TableRow>` },
  ],
  keyboard: [["Left, Right", "Scroll a wide table while it has focus."]],
  accessibility: [
    "It is a real `<table>`, so screen readers can move by row and column.",
    "Name it with a TableCaption, or with `aria-label` or `aria-labelledby`.",
    "A heading without visible text, such as the one above the actions, needs `sr-only` text.",
    "When it is too wide, the frame around it can have focus, so it can be scrolled with the keyboard. It is then a region with the name of the table.",
    "A row isn't a button. Put a link or a button in one of its cells.",
  ],
  shadcn: {
    page: "table",
    differences: [
      "It has a border and a background. `variant=\"plain\"` removes both.",
      "The frame can have focus when the table is too wide.",
    ],
  },
  related: ["pagination", "card", "checkbox", "badge"],
} satisfies ComponentMeta;
