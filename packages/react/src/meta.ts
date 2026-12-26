/** The order of the sidebar and the component list. */
export const groups = [
  "Buttons",
  "Forms",
  "Controls",
  "Pickers",
  "Overlays",
  "Menus",
  "Navigation",
  "Layout",
  "Feedback",
  "Data display",
  "AI",
] as const;

/**
 * What the docs, the Markdown for agents, the shadcn registry and the agent skill say about a
 * component. Props are not in here, because they come from the types.
 */
export type ComponentMeta = {
  title: string;
  group: (typeof groups)[number];
  /** One plain sentence. Also the description in the shadcn registry. */
  description: string;
  /** When to use it. Each line is one situation, written as a full sentence. */
  use: string[];
  /** When to use something else, and what. */
  avoid: string[];
  /** Files in `examples/`, without the extension. The first one is the live example at the top. */
  examples: { name: string; title: string; description?: string }[];
  /** How the parts nest, as JSX. Leave it out for a component with one part. */
  anatomy?: string;
  /** What to change with classes or tokens, each with a short code sample if it helps. */
  customize: { text: string; code?: string }[];
  /** Keys, and what each one does. */
  keyboard?: [keys: string, action: string][];
  /** What it does for screen readers, and what the developer still has to do. */
  accessibility: string[];
  /**
   * Props worth listing that come from Base UI or HTML, by part. Our own props, and any with a
   * default of ours, are listed without this. Add a description when the original has none.
   */
  props?: Record<string, (string | [name: string, description: string])[]>;
  /** The page on ui.shadcn.com/docs/components/base, and how ours differs in use. */
  shadcn?: { page: string; differences?: string[] };
  /** The page on base-ui.com/react/components. */
  baseUi?: string;
  /** Folder names of related components. */
  related: string[];
};
