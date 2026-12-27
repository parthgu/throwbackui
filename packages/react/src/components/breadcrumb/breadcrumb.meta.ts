import type { ComponentMeta } from "../../meta";

export default {
  title: "Breadcrumb",
  group: "Navigation",
  description: "Shows where the current page is in the site, with a link to each level above it.",
  use: [
    "On pages at least two levels deep, such as a file in a folder or a product in a category.",
    "At the top of the page, above the title.",
  ],
  avoid: [
    "To switch between views of the same page, use Tabs.",
    "For the main navigation of an app, use Sidebar.",
    "For the steps of a form, use a heading such as \"Step 2 of 4\", or Progress.",
    "On a site with one level of pages, leave it out.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "menu", title: "With a menu", description: "In a deep structure, put the levels in the middle in a Dropdown Menu." },
    { name: "separator", title: "Another separator", description: "Pass children to BreadcrumbSeparator." },
  ],
  anatomy: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink />
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbEllipsis />
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage />
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
  customize: [
    { text: "Use the link component of your framework with `render`.", code: `<BreadcrumbLink render={<Link href="/projects" />}>Projects</BreadcrumbLink>` },
    { text: "It wraps when there isn't enough room. To cut off one long name instead, limit its width.", code: `<BreadcrumbPage className="max-w-40 truncate">Notes from the meeting in December</BreadcrumbPage>` },
  ],
  keyboard: [
    ["Tab", "Moves to the next link."],
    ["Enter", "Opens the link."],
  ],
  accessibility: [
    "It is a `<nav>` with the name \"breadcrumb\". Set `aria-label` to translate it.",
    "The last item is a BreadcrumbPage. It is marked as the current page and can't be opened.",
    "Separators and BreadcrumbEllipsis are hidden from screen readers. A button with an ellipsis needs an `aria-label`.",
  ],
  props: {
    BreadcrumbLink: [["href", "The address of the page."], ["render", "Uses another element or component, such as the link of a router."]],
    BreadcrumbSeparator: [["children", "Replaces the arrow."]],
  },
  shadcn: { page: "breadcrumb" },
  related: ["dropdown-menu", "tabs", "sidebar", "pagination"],
} satisfies ComponentMeta;
