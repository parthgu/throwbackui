import type { ComponentMeta } from "../../meta";

export default {
  title: "Toggle Group",
  group: "Buttons",
  description: "A set of buttons that can be toggled on and off.",
  use: [
    "For several options that can be on at the same time and apply right away, such as text formatting or filters. Add `multiple`.",
    "For a choice that can be cleared again, such as a helpful or not helpful rating.",
    "For two to seven options with short labels or icons.",
  ],
  avoid: [
    "When exactly one option is always selected, such as day, week or month, use Segmented Control. A Toggle Group can have nothing selected.",
    "In a form that is submitted later, or when each option needs a sentence of explanation, use Radio Group for one answer and Checkbox for several.",
    "For one setting that is on or off, use Switch.",
    "For buttons that do something and don't stay on, use Button Group.",
    "To switch between parts of a page, use Tabs.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "filters", title: "Filters", description: "The outline variant makes it clear that the items are clickable. They wrap when there isn't enough room." },
    { name: "single", title: "Single selection", description: "Without `multiple`, only one item can be on. Click it again to turn it off." },
    { name: "joined", title: "Joined", description: "Set `spacing={0}` to join the items together." },
    { name: "sizes", title: "Sizes" },
    { name: "vertical", title: "Vertical", description: "The up and down arrow keys move between the items." },
    { name: "disabled", title: "Disabled", description: "Disable the whole group or a single item." },
  ],
  anatomy: `<ToggleGroup>
  <ToggleGroupItem />
  <ToggleGroupItem />
</ToggleGroup>`,
  customize: [
    { text: "Pressed items have `data-pressed`. Use it to style them.", code: `<ToggleGroupItem value="star" className="data-pressed:bg-tb-surface">Starred</ToggleGroupItem>` },
    { text: "The pale blue of pressed items is a token.", code: `:root {\n  --tb-soft: #e4f5e6;\n  --tb-soft-hover: #d3edd6;\n}` },
  ],
  keyboard: [
    ["Tab", "Moves into the group, and then out of it."],
    ["Arrow keys", "Move to the next or previous item. Left and right in a row, up and down in a column."],
    ["Home, End", "Move to the first or last item."],
    ["Enter, Space", "Toggle the item."],
  ],
  accessibility: [
    "Every item is a button that is announced as pressed or not pressed.",
    "Give the group an `aria-label` that says what the items change, and give every item with only an icon its own.",
    "A Field doesn't label it automatically. Point `aria-labelledby` at the visible label.",
    "Pressed items have a stronger border and an inset look, so the state doesn't rely on color. In high contrast mode they are filled.",
    "Keep the label the same when an item is pressed. If it changed from Mute to Unmute, a screen reader would say both the new name and the state.",
  ],
  props: {
    ToggleGroup: [
      "value",
      "defaultValue",
      "onValueChange",
      ["multiple", "Allows several items to be on. Without it, only one can be."],
      ["disabled", "Disables the whole group."],
      ["orientation", "`horizontal` or `vertical`. This also decides which arrow keys work."],
    ],
    ToggleGroupItem: ["value", ["disabled", "Disables this item."]],
  },
  shadcn: {
    page: "toggle-group",
    differences: [
      "The sizes match Button: 32, 40 and 48 px.",
      "In a vertical group the up and down arrow keys move between items.",
      "Items with a gap between them wrap when there isn't enough room.",
    ],
  },
  baseUi: "toggle-group",
  related: ["toggle", "segmented-control", "toolbar", "radio-group", "button-group", "checkbox", "switch"],
} satisfies ComponentMeta;
