import type { ComponentMeta } from "../../meta";

export default {
  title: "Tabs",
  group: "Navigation",
  description: "Switches between sections of content in the same place.",
  use: [
    "To split related content into sections when people only need one at a time, such as details, shipping and returns.",
    "Use the default variant for a small part of a page, such as a card or a panel.",
    "Use the `line` variant for the main sections of a page.",
  ],
  avoid: [
    "To choose a value or change how one list is shown, use Segmented Control. Tabs always have panels.",
    "When people need to compare or read all of the content, show it under headings or use Accordion.",
    "When each part has its own URL, use links in a `<nav>`, or Sidebar for a whole app.",
    "For steps that have to be done in order, use a page for each step.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "line", title: "Line", description: "A flat style for the main sections of a page." },
    { name: "many", title: "Many tabs", description: "The list scrolls sideways and keeps the selected tab in view." },
    { name: "icons", title: "With icons, full width", description: "Add `w-full` to the list and the tabs share the space." },
    { name: "vertical", title: "Vertical", description: "Works well in wide layouts, such as a settings page. Keep the labels short." },
    { name: "disabled", title: "Disabled" },
  ],
  anatomy: `<Tabs>
  <TabsList>
    <TabsTrigger />
  </TabsList>
  <TabsContent />
</Tabs>`,
  customize: [
    { text: "Center the tabs.", code: `<TabsList className="self-center">…</TabsList>` },
    { text: "Change the thumb of all tabs and segmented controls with its tokens.", code: `:root {\n  --tb-thumb-top: #ffffff;\n  --tb-thumb-end: #f6f3ee;\n  --tb-thumb-edge: #c4bdb1;\n}` },
  ],
  keyboard: [
    ["Tab", "Moves to the selected tab, and then to its panel."],
    ["Arrow keys", "Move to the next or previous tab. Left and right in a row, up and down in a column."],
    ["Home, End", "Move to the first or last tab."],
    ["Enter, Space", "Open the focused tab."],
  ],
  accessibility: [
    "Give TabsList an `aria-label` that says what the tabs are about.",
    "Arrow keys only move focus. Add `activateOnFocus` to TabsList to open a tab as soon as it gets focus. Only do this if the content loads instantly.",
    "Set `defaultValue` or `value`. Without one, the panel only appears after hydration.",
    "Inactive panels are unmounted. Add `keepMounted` to TabsContent to keep their state, such as text in a form.",
  ],
  props: {
    Tabs: ["value", "defaultValue", "onValueChange", "orientation"],
    TabsList: [["activateOnFocus", "Opens a tab as soon as the arrow keys reach it. Without it, Enter or Space opens the tab."], "loopFocus"],
    TabsTrigger: ["value", ["disabled", "Disables this tab."], "render"],
    TabsContent: ["value", "keepMounted"],
  },
  shadcn: {
    page: "tabs",
    differences: [
      "The list scrolls sideways when the tabs don't fit, and keeps the selected one in view.",
      "The indicator slides to the selected tab.",
      "In the `line` variant the list is as wide as the page, with a thin line under it.",
    ],
  },
  baseUi: "tabs",
  related: ["segmented-control", "accordion", "toggle-group"],
} satisfies ComponentMeta;
