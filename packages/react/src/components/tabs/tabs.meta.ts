import type { ComponentMeta } from "../../meta";

export default {
  title: "Tabs",
  group: "Navigation",
  description: "Shows one part of a page at a time, with a row of labels to switch between the parts.",
  use: [
    "A page has a few parts about the same thing, and people need one of them at a time: details, shipping and returns.",
    "Use the default groove for a small part of a page, such as a card or a panel.",
    "Use the `line` variant for the main sections of a page with a lot of content. It is flat.",
  ],
  avoid: [
    "To choose a value or change how one list is shown, use Segmented Control. Tabs always come with panels.",
    "When people need to compare the parts or read all of them, show them below each other with headings, or use Accordion.",
    "When each part has its own address, use links in a `<nav>`.",
    "For steps that have to be done in order, use a page for each step.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "line", title: "Line", description: "Flat, for the sections of a page." },
    { name: "many", title: "Many tabs", description: "The row scrolls inside its own edges, and the chosen tab is always in view." },
    { name: "icons", title: "With icons, full width", description: "Add `w-full` to the list and the tabs share the space." },
    { name: "vertical", title: "Vertical", description: "For a wider place, such as a settings page. The labels have to be short." },
    { name: "disabled", title: "Disabled" },
  ],
  anatomy: `<Tabs>
  <TabsList>
    <TabsTrigger />
  </TabsList>
  <TabsContent />
</Tabs>`,
  customize: [
    { text: "Put the tabs in the middle of the page.", code: `<TabsList className="self-center">…</TabsList>` },
    { text: "Change the white thumb of every Tabs and Segmented Control with its tokens.", code: `:root {\n  --tb-thumb-top: #ffffff;\n  --tb-thumb-end: #f6f3ee;\n  --tb-thumb-edge: #c4bdb1;\n}` },
  ],
  keyboard: [
    ["Tab", "Moves to the chosen tab, and then on to its panel."],
    ["Arrow keys", "Move to the next or previous tab. Left and right in a row, up and down in a column."],
    ["Home, End", "Move to the first or last tab."],
    ["Enter, Space", "Open the tab that has focus."],
  ],
  accessibility: [
    "Give TabsList an `aria-label` that says what the tabs are about.",
    "Arrow keys only move the focus. Add `activateOnFocus` to TabsList to open a tab as soon as it has focus, if its content is there right away.",
    "Set `defaultValue` or `value`. Without one, the panel only appears once the page has loaded its scripts.",
    "A panel that isn't shown is not on the page. Add `keepMounted` to TabsContent to keep what people typed in it.",
  ],
  props: {
    Tabs: ["value", "defaultValue", "onValueChange", "orientation"],
    TabsList: [["activateOnFocus", "Opens a tab as soon as the arrow keys reach it. Without it, Enter or Space opens the tab."], "loopFocus"],
    TabsTrigger: ["value", ["disabled", "Turns this tab off."], "render"],
    TabsContent: ["value", "keepMounted"],
  },
  shadcn: {
    page: "tabs",
    differences: [
      "The list scrolls sideways when the tabs don't fit, and keeps the chosen one in view.",
      "The mark of the chosen tab slides to the next one.",
      "In the `line` variant the list is as wide as the page, with a thin line under it.",
    ],
  },
  baseUi: "tabs",
  related: ["segmented-control", "accordion", "toggle-group"],
} satisfies ComponentMeta;
