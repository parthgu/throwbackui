import type { ComponentMeta } from "../../meta";

export default {
  title: "Button Group",
  group: "Buttons",
  description: "Joins buttons, inputs and selects that belong together into one shape.",
  use: [
    "Two to four buttons act on the same thing, such as Reply, Forward and Archive for one message.",
    "A button has a second button for more choices next to it, such as Publish and an arrow.",
    "A button acts on the field next to it, such as an email field and Subscribe.",
    "A field needs a fixed text in front of it or after it, such as https:// or kg. Use ButtonGroupText.",
  ],
  avoid: [
    "For items that stay switched on, such as bold and italic, use Toggle Group.",
    "To pick exactly one option, use Segmented Control.",
    "For actions that have nothing to do with each other, such as Cancel and Save, use separate buttons with a gap.",
    "For more than four actions, use Dropdown Menu. The group stays on one line, so a long one doesn't fit on a phone.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "split", title: "Split button", description: "The main action, and a smaller button that opens the other choices." },
    { name: "input", title: "With an input", description: "The input takes the space that is left, and the group takes the corners of a field." },
    { name: "icons", title: "Icons and nested groups", description: "Groups inside a group get a gap between them. Every icon button needs an `aria-label`." },
    { name: "separator", title: "Ghost buttons", description: "They have no edge, so ButtonGroupSeparator draws the line between them." },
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
    { text: "A group with an input is as wide as its content. Give it a width when it should fill a form.", code: `<ButtonGroup className="w-full max-w-sm">…</ButtonGroup>` },
  ],
  keyboard: [
    ["Tab", "Moves to the next button or field. Each one is its own stop."],
    ["Enter, Space", "Presses the button that has focus."],
  ],
  accessibility: [
    "It has the role `group`. Give it an `aria-label` that says what the buttons have in common.",
    "ButtonGroupText is not connected to the input next to it. Say the same thing in the input's label, or point `aria-describedby` at the text.",
  ],
  props: { ButtonGroupText: ["render"] },
  shadcn: {
    page: "button-group",
    differences: [
      "ButtonGroupSeparator is only needed between ghost buttons. The others share one edge already.",
      "Links styled with `buttonVariants` join the group too.",
      "ButtonGroupSeparator comes from Base UI directly, so there is no Separator component to install.",
    ],
  },
  related: ["button", "toggle-group", "segmented-control", "input", "select", "dropdown-menu"],
} satisfies ComponentMeta;
