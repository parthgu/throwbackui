import type { ComponentMeta } from "../../meta";

export default {
  title: "Button",
  group: "Buttons",
  description: "Runs an action. The default variant is glossy blue, for the main action on a page.",
  use: [
    "For actions, such as saving, sending, deleting or opening a dialog.",
    "Use the default variant for the main action, once per view. Use secondary or outline for the rest.",
    "Use destructive only for deleting, or for something that can't be undone.",
    "Use ghost or link in dense layouts, such as toolbars and tables.",
  ],
  avoid: [
    "To go to another page, style a link with `buttonVariants` so it is still a link.",
    "To switch a setting on or off, use Switch.",
    "To pick one of a few options, use Segmented Control.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "variants", title: "Variants", description: "Default, secondary and destructive are glossy. Outline, ghost and link are flat." },
    { name: "sizes", title: "Sizes", description: "Each size has a round version for icon buttons." },
    { name: "icons", title: "With an icon", description: "Icons are sized automatically. A button with only an icon needs an `aria-label`." },
    { name: "loading", title: "Loading", description: "With `loading`, a spinner replaces the icon and clicks are ignored. The button keeps focus." },
    { name: "disabled", title: "Disabled" },
    { name: "as-link", title: "As a link", description: "`buttonVariants` gives any element the same classes." },
  ],
  customize: [
    { text: "Your classes override the built-in ones.", code: `<Button className="w-full rounded-xl">Continue</Button>` },
    { text: "Glossy buttons have a gradient over the background color. Remove it with `bg-none` to use a flat color.", code: `<Button className="bg-tb-soft bg-none">Continue</Button>` },
    { text: "Labels stay on one line by default. Allow a long one to wrap where space is tight.", code: `<Button className="h-auto min-h-10 max-w-full py-1.5 whitespace-normal">Accept and continue to payment</Button>` },
    { text: "Change the color of the default button with the gel tokens.", code: `:root {\n  --tb-gel-top: #e8f7e9;\n  --tb-gel-mid: #b4e3b8;\n  --tb-gel-low: #84cc8b;\n  --tb-gel-end: #b5ebb0;\n  --tb-gel-edge: #1d5a26;\n  --tb-gel-ink: #0b2a10;\n}` },
  ],
  keyboard: [["Enter, Space", "Presses the button."]],
  accessibility: [
    "It is a real `<button>` with `type=\"button\"`, so it never submits a form by accident. Pass `type=\"submit\"` when it should.",
    "While `loading`, it is marked busy and disabled for screen readers but keeps keyboard focus. The change isn't announced, so say it in an element with `role=\"status\"`, as in the loading example.",
    "A button with only an icon needs an `aria-label`.",
  ],
  props: {
    Button: [["disabled", "Disables the button."], "focusableWhenDisabled", "render"],
  },
  shadcn: { page: "button", differences: ["Adds a `loading` prop."] },
  baseUi: "button",
  related: ["button-group", "toggle", "toggle-group", "segmented-control", "spinner"],
} satisfies ComponentMeta;
