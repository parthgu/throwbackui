import type { ComponentMeta } from "../../meta";

export default {
  title: "Pagination",
  group: "Navigation",
  description: "Links to the pages of a long list.",
  use: [
    "Below a table, a list or search results that are split into pages.",
    "When people need to come back to the same page, because each page has its own URL.",
  ],
  avoid: [
    "To switch between views, use Tabs.",
    "For the steps of a form, use buttons named Back and Continue.",
    "For a feed that nobody reads to the end, use a button named \"Show more\".",
    "For a list that fits on one page, leave it out.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "state", title: "With state", description: "When the list is already loaded, change the page in `onClick`. Keep the `href`, so the links still open in a new tab. Without an `href` the link is disabled." },
    { name: "compact", title: "Previous and next only", description: "Change the labels with `text`, and `aria-label` with them." },
  ],
  anatomy: `<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink />
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <PaginationNext />
    </PaginationItem>
  </PaginationContent>
</Pagination>`,
  customize: [
    { text: "Use the link component of your framework with `render`. On the first and last page, leave it out to disable the link.", code: `<PaginationNext render={isLast ? undefined : <Link href="/orders?page=3" />} />` },
    { text: "Align it to the start instead of the center.", code: `<Pagination className="justify-start">…</Pagination>` },
  ],
  keyboard: [
    ["Tab", "Moves to the next link."],
    ["Enter", "Opens the page."],
  ],
  accessibility: [
    "It is a `<nav>` with the name \"pagination\". Set `aria-label` to say which list it belongs to, or to translate it.",
    "The links are real links. The open page is marked with `aria-current=\"page\"`.",
    "A link without an `href` is marked as disabled but can still have focus, so the keyboard keeps its place on the last page.",
    "When the page doesn't reload, announce the change with a `<p role=\"status\">`.",
    "PaginationPrevious and PaginationNext only show their arrow on phones. Their `aria-label` stays the same.",
  ],
  props: {
    PaginationLink: [
      ["href", "The address of the page. Without it, the link is disabled."],
      ["render", "Uses another element or component, such as the link of a router."],
    ],
    PaginationPrevious: [
      ["href", "The address of the page before. Without it, the link is disabled."],
      ["render", "Uses another element or component, such as the link of a router."],
    ],
    PaginationNext: [
      ["href", "The address of the page after. Without it, the link is disabled."],
      ["render", "Uses another element or component, such as the link of a router."],
    ],
  },
  shadcn: {
    page: "pagination",
    differences: [
      "The links are plain `<a>` elements, without the role `button`.",
      "A link without an `href` is disabled.",
      "The open page is blue.",
      "PaginationLink has a `render` prop.",
      "`data-active` has no value, so write `data-active:` instead of `data-[active=true]:`.",
    ],
  },
  related: ["table", "button", "breadcrumb"],
} satisfies ComponentMeta;
