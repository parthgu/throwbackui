import type { ComponentMeta } from "../../meta";

export default {
  title: "Button",
  group: "Buttons",
  description: "Starts an action. The default is the one glossy blue button for the main action.",
  use: [
    "The person presses it to do something: save, send, delete or open a dialog.",
    "Use the default blue for the main action, once per view. Everything next to it is secondary or outline.",
    "Use destructive only for deleting or for something that can't be undone.",
    "Use ghost or link in toolbars, tables and other crowded places, where shine turns into noise.",
  ],
  avoid: [
    "To go to another page, style a link with `buttonVariants` so it stays a real link.",
    "To switch a setting on or off, use Switch.",
    "To pick one of a few options, use Segmented Control.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "variants", title: "Variants", description: "Three glossy ones and three flat ones." },
    { name: "sizes", title: "Sizes", description: "Each size also has a round version for a single icon." },
    { name: "icons", title: "With an icon", description: "Icons size themselves. A button with only an icon needs an `aria-label`." },
    { name: "loading", title: "Loading", description: "A spinner replaces the icon, clicks are ignored and focus stays put." },
    { name: "disabled", title: "Disabled" },
    { name: "as-link", title: "As a link", description: "`buttonVariants` gives any element the same classes." },
  ],
  customize: [
    { text: "Classes you pass win over the built-in ones, so change one button in place.", code: `<Button className="w-full rounded-xl">Continue</Button>` },
    { text: "The glossy ones are painted with a gradient. A new background color shows once you take that away.", code: `<Button className="bg-tb-soft bg-none">Continue</Button>` },
    { text: "A label stays on one line. Let a long one wrap where there is little room.", code: `<Button className="h-auto min-h-10 max-w-full py-1.5 whitespace-normal">Accept and continue to payment</Button>` },
    { text: "Change the color of every main button with the gel tokens.", code: `:root {\n  --tb-gel-top: #e8f7e9;\n  --tb-gel-mid: #b4e3b8;\n  --tb-gel-low: #84cc8b;\n  --tb-gel-end: #b5ebb0;\n  --tb-gel-edge: #1d5a26;\n  --tb-gel-ink: #0b2a10;\n}` },
  ],
  keyboard: [["Enter, Space", "Presses the button."]],
  accessibility: [
    "It is a real `<button>` with `type=\"button\"`, so it never submits a form by accident. Pass `type=\"submit\"` when it should.",
    "While `loading`, it is marked busy and disabled for screen readers but keeps keyboard focus.",
    "A button with only an icon has no name until you add an `aria-label`.",
  ],
  props: {
    Button: [["disabled", "Turns the button off."], "focusableWhenDisabled", "render"],
  },
  shadcn: { page: "button", differences: ["Adds a `loading` prop."] },
  baseUi: "button",
  related: ["button-group", "toggle-group", "segmented-control", "spinner"],
} satisfies ComponentMeta;
