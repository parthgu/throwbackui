import type { ComponentMeta } from "../../meta";

export default {
  title: "Skeleton",
  group: "Feedback",
  description: "A gray placeholder in the shape of content that is still loading.",
  use: [
    "While a page or a list loads and you know what its layout will be.",
    "To stop the page from moving when the content arrives. Give each block the size of what replaces it.",
  ],
  avoid: [
    "If you don't know the layout, or for a short wait inside a control, use Spinner.",
    "If you know how far along it is, use Progress.",
    "For something that loads in less than about half a second, show nothing.",
    "For an empty list, write a message.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "card", title: "In a card", description: "Use the real Card, and put skeletons where its text and picture will be." },
    { name: "loading", title: "Replaced by content", description: "The blocks have the size of the content, so nothing moves. A `status` element tells screen readers when it has loaded." },
  ],
  customize: [
    { text: "Set the size and the corners with classes.", code: `<Skeleton className="h-10 w-32 rounded-full" />` },
    { text: "Turn off the animation.", code: `<Skeleton className="h-4 animate-none" />` },
  ],
  accessibility: [
    "It is an empty `<div>`, so screen readers skip it. Say that something is loading in a `<p role=\"status\">`, which can have the class `sr-only`.",
    "Add `aria-busy=\"true\"` to the container until the content is there.",
    "With reduced motion turned on, it doesn't pulse.",
  ],
  shadcn: { page: "skeleton" },
  related: ["spinner", "progress", "card"],
} satisfies ComponentMeta;
