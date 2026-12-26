import type { ComponentMeta } from "../../meta";

export default {
  title: "Toggle Group",
  group: "Buttons",
  description: "A set of buttons that stay pressed in. Any number of them can be on, or none.",
  use: [
    "Several options can be on at the same time, and they take effect at once: bold, italic and underline, or filters above a list. Add `multiple`.",
    "One option can be on, and pressing it again turns it off: helpful or not helpful.",
    "The options are short, a word or an icon, and there are two to seven of them.",
  ],
  avoid: [
    "When exactly one option is always chosen, such as day, week or month, use Segmented Control. Toggle Group can end up with nothing chosen.",
    "When the choice is part of a form that is sent later, or when the options need a sentence each, use Radio Group for one answer and Checkbox for several.",
    "For one setting that is on or off, use Switch.",
    "For buttons that do something and don't stay on, use Button Group.",
    "To switch between parts of a page, use Tabs.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "filters", title: "Filters", description: "The outline shows what can be pressed. Items move to the next line when there is no room." },
    { name: "single", title: "One at a time", description: "Without `multiple`, pressing one turns the other off. Pressing it again leaves none on." },
    { name: "joined", title: "Joined", description: "With `spacing={0}` the items become one shape." },
    { name: "sizes", title: "Sizes" },
    { name: "vertical", title: "Vertical", description: "The up and down arrow keys move through it." },
    { name: "disabled", title: "Disabled", description: "The whole group, or one item." },
  ],
  anatomy: `<ToggleGroup>
  <ToggleGroupItem />
  <ToggleGroupItem />
</ToggleGroup>`,
  customize: [
    { text: "A pressed item has `data-pressed`, so you can change how it looks.", code: `<ToggleGroupItem value="star" className="data-pressed:bg-tb-surface">Starred</ToggleGroupItem>` },
    { text: "The pale blue of every pressed item is a token.", code: `:root {\n  --tb-soft: #e4f5e6;\n  --tb-soft-hover: #d3edd6;\n}` },
  ],
  keyboard: [
    ["Tab", "Moves into the group, and then out of it."],
    ["Arrow keys", "Move to the next or previous item. Left and right in a row, up and down in a column."],
    ["Home, End", "Move to the first or last item."],
    ["Enter, Space", "Press the item, or release it."],
  ],
  accessibility: [
    "Every item is a button that is announced as pressed or not pressed.",
    "Give the group an `aria-label` that says what the items change, and give every item with only an icon its own.",
    "A Field doesn't give it a name. Point `aria-labelledby` at the visible label.",
    "A pressed item has a dark edge and is pushed in, so it doesn't depend on color. In high contrast mode it is filled.",
    "Keep the label the same when an item is pressed. If it changed from Mute to Unmute, a screen reader would say both the new name and the state.",
  ],
  props: {
    ToggleGroup: [
      "value",
      "defaultValue",
      "onValueChange",
      ["multiple", "Lets more than one item be on. Without it, pressing one turns the others off."],
      ["disabled", "Turns the whole group off."],
      ["orientation", "A row or a column. Also decides which arrow keys work."],
    ],
    ToggleGroupItem: ["value", ["disabled", "Turns this item off."]],
  },
  shadcn: {
    page: "toggle-group",
    differences: [
      "The sizes match our Button: 32, 40 and 48 px.",
      "In a vertical group the up and down arrow keys move between items.",
      "Items with a gap between them wrap onto a new line when there is no room.",
    ],
  },
  baseUi: "toggle-group",
  related: ["segmented-control", "radio-group", "button-group", "checkbox", "switch"],
} satisfies ComponentMeta;
