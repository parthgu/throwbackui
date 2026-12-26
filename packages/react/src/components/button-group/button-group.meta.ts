import type { ComponentMeta } from "../../meta";

export default {
  title: "Button Group",
  group: "Buttons",
  description: "Groups related buttons, inputs and selects into one connected control.",
  use: [
    "For two to four actions on the same item, such as Reply, Forward and Archive.",
    "For a split button, such as Publish with an arrow that opens more options.",
    "To join a button to an input, such as an email field and Subscribe.",
    "To add a fixed prefix or suffix to an input, such as https:// or kg. Use ButtonGroupText.",
  ],
  avoid: [
    "For items that stay switched on, such as bold and italic, use Toggle Group.",
    "To pick exactly one option, use Segmented Control.",
    "For unrelated actions, such as Cancel and Save, use separate buttons with a gap.",
    "For more than four actions, use Dropdown Menu. The group stays on one line, so a long one doesn't fit on a phone.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "split", title: "Split button", description: "A main action next to a menu of related options." },
    { name: "input", title: "With an input", description: "The input fills the remaining space, and the group uses the corner radius of a field." },
    { name: "icons", title: "Icons and nested groups", description: "Nested groups have a gap between them. Every icon button needs an `aria-label`." },
    { name: "separator", title: "Ghost buttons", description: "Ghost buttons have no border, so add a ButtonGroupSeparator between them." },
    { name: "vertical", title: "Vertical" },
    { name: "sizes", title: "Sizes", description: "Set the size on each button, and use the same one in the whole group." },
  ],
  anatomy: `<ButtonGroup>
  <ButtonGroupText />
  <Input />
  <Button />
  <ButtonGroupSeparator />
  <Button />
</ButtonGroup>`,
  customize: [
    { text: "Change the outer corners of one group. The corners inside stay square.", code: `<ButtonGroup className="[--tb-group-radius:12px]">…</ButtonGroup>` },
    { text: "A group with an input is as wide as its content. Set a width to make it fill a form.", code: `<ButtonGroup className="w-full max-w-sm">…</ButtonGroup>` },
  ],
  keyboard: [
    ["Tab", "Moves to the next button or field. Each one is its own stop."],
    ["Enter, Space", "Presses the button that has focus."],
  ],
  accessibility: [
    "It has the role `group`. Give it an `aria-label` that says what the buttons have in common.",
    "ButtonGroupText is not connected to the input next to it. Include the same information in the input's label, or point `aria-describedby` at the text.",
  ],
  props: { ButtonGroupText: ["render"] },
  shadcn: {
    page: "button-group",
    differences: [
      "ButtonGroupSeparator is only needed between ghost buttons. The other variants share a border.",
      "Links styled with `buttonVariants` join the group too.",
      "ButtonGroupSeparator comes from Base UI directly, so there is no Separator component to install.",
    ],
  },
  related: ["button", "toolbar", "input-group", "toggle-group", "segmented-control", "input", "select", "dropdown-menu"],
} satisfies ComponentMeta;
