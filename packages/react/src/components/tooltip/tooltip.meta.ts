import type { ComponentMeta } from "../../meta";

export default {
  title: "Tooltip",
  group: "Overlays",
  description: "A small label that appears when you point at a control or move to it with the keyboard.",
  use: [
    "Show the name of a button that only has an icon.",
    "Add the keyboard shortcut of a button.",
    "Keep it to a few words.",
  ],
  avoid: [
    "Never make it the only place where something is said. Touch screens don't show it, so put anything people need on the page.",
    "For more than one line, or for anything with a link or a button in it, use Popover.",
    "To explain a field, write the text under the field.",
    "A button with a text label rarely needs one.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "toolbar", title: "In a toolbar", description: "The first tooltip waits a moment. While one is open, the next ones appear right away." },
    { name: "sides", title: "Sides", description: "It moves to the other side when there is no room." },
    { name: "with-menu", title: "On a button that opens a menu", description: "Put one trigger in the `render` prop of the other. The tooltip closes when the menu opens." },
  ],
  anatomy: `
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger />
    <TooltipContent />
  </Tooltip>
</TooltipProvider>
`,
  customize: [
    { text: "Put one `TooltipProvider` around the app, and set the delay in milliseconds there.", code: `<TooltipProvider delay={200}>…</TooltipProvider>` },
    { text: "Allow a wider one with a class.", code: `<TooltipContent className="max-w-80">…</TooltipContent>` },
  ],
  keyboard: [
    ["Tab", "Shows it right away when its button gets focus."],
    ["Escape", "Hides it. Focus stays on the button."],
  ],
  accessibility: [
    "It is only for the eyes. Screen readers don't read it, so a button with only an icon still needs its own `aria-label` with the same words.",
    "It doesn't open on a touch screen.",
    "The pointer can move onto the tooltip without closing it, so people who zoom in can read it.",
    "The trigger has to be something that can have focus, such as a button or a link.",
  ],
  props: {
    TooltipProvider: [
      ["delay", "How long to wait before the first tooltip opens, in milliseconds."],
      ["timeout", "How soon after one closes the next still opens right away, in milliseconds."],
    ],
    Tooltip: ["open", "defaultOpen", "onOpenChange", "disabled"],
    TooltipTrigger: ["render", ["delay", "Overrides the delay of the provider for this one."], "closeOnClick"],
  },
  shadcn: {
    page: "tooltip",
    differences: [
      "The default `delay` is 400 ms instead of 0, so tooltips don't flash when the pointer crosses the page.",
      "It is white, like everything else that opens on top of the page, and has no arrow.",
      "The default `sideOffset` is 8 instead of 4, which leaves room for the focus ring.",
    ],
  },
  baseUi: "tooltip",
  related: ["popover", "button", "dropdown-menu"],
} satisfies ComponentMeta;
