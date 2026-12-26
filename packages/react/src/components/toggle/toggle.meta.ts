import type { ComponentMeta } from "../../meta";

export default {
  title: "Toggle",
  group: "Buttons",
  description: "A button that stays pressed until you press it again.",
  use: [
    "For one option that is on or off and applies right away, such as bold, mute, pin or favorite.",
    "In a toolbar, where an icon has to show whether something is on.",
  ],
  avoid: [
    "For several related toggles, such as bold, italic and underline, use Toggle Group.",
    "For a setting with a label beside it, such as email notifications, use Switch.",
    "In a form that is submitted later, use Checkbox. A Toggle doesn't submit a value.",
    "For a button that does something once, use Button.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "outline", title: "With text", description: "The outline variant has a border, so it looks clickable when it isn't pressed." },
    { name: "sizes", title: "Sizes", description: "The same heights as Button. A toggle with only an icon is square." },
    { name: "controlled", title: "Controlled", description: "Use `pressed` and `onPressedChange`. The label stays the same in both states." },
    { name: "disabled", title: "Disabled" },
  ],
  customize: [
    { text: "A pressed toggle has `data-pressed`. Use it to style the state.", code: `<Toggle className="data-pressed:bg-tb-surface">Pin</Toggle>` },
    { text: "`toggleVariants` gives another element the same classes.", code: `<a href="/saved" className={toggleVariants({ variant: "outline" })}>Saved</a>` },
  ],
  keyboard: [["Enter, Space", "Presses the button, or releases it."]],
  accessibility: [
    "It is a real button that is announced as pressed or not pressed.",
    "A toggle with only an icon needs an `aria-label`.",
    "Keep the label the same when it is pressed. If it changed from Mute to Unmute, a screen reader would say both the new name and the state.",
    "A pressed toggle has a stronger border and an inset look, so the state doesn't rely on color. In high contrast mode it is filled.",
  ],
  props: {
    Toggle: [
      ["pressed", "Whether it is pressed, when controlled. Use it with `onPressedChange`."],
      ["defaultPressed", "Whether it is pressed at first, when uncontrolled."],
      ["onPressedChange", "Called with the new state when the user presses it."],
      ["disabled", "Disables the button."],
      ["value", "Identifies it inside a Toggle Group."],
    ],
  },
  shadcn: { page: "toggle", differences: ["The sizes match Button: 32, 40 and 48 px."] },
  baseUi: "toggle",
  related: ["toggle-group", "switch", "button", "toolbar"],
} satisfies ComponentMeta;
