import type { ComponentMeta } from "../../meta";

export default {
  title: "Tooltip",
  group: "Overlays",
  description: "A small label that appears on hover or keyboard focus.",
  use: [
    "To show the name of an icon button.",
    "To show a keyboard shortcut, with Kbd.",
    "Keep it to a few words.",
  ],
  avoid: [
    "Don't put essential information in a tooltip. Touch screens don't show it.",
    "For more than one line, or for anything with a link or a button in it, use Popover.",
    "To preview the page behind a link, use Hover Card.",
    "To explain a field, write the text under the field.",
    "A button with a text label rarely needs one.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "toolbar", title: "In a toolbar", description: "The first tooltip opens after a delay. While one is open, the others appear right away." },
    { name: "sides", title: "Sides", description: "It flips to the other side when there isn't enough room." },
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
    { text: "Set a larger maximum width with a class.", code: `<TooltipContent className="max-w-80">…</TooltipContent>` },
  ],
  keyboard: [
    ["Tab", "Shows it right away when its button gets focus."],
    ["Escape", "Hides it. Focus stays on the button."],
  ],
  accessibility: [
    "Screen readers don't announce it, so an icon button still needs an `aria-label` with the same text.",
    "It doesn't open on a touch screen.",
    "The pointer can move onto the tooltip without closing it, so people who zoom in can read it.",
    "The trigger has to be focusable, such as a button or a link.",
  ],
  props: {
    TooltipProvider: [
      ["delay", "How long to wait before the first tooltip opens, in milliseconds."],
      ["timeout", "How long after a tooltip closes the next one still opens without a delay, in milliseconds."],
    ],
    Tooltip: ["open", "defaultOpen", "onOpenChange", "disabled"],
    TooltipTrigger: ["render", ["delay", "Overrides the delay of the provider for this one."], "closeOnClick"],
  },
  shadcn: {
    page: "tooltip",
    differences: [
      "The default `delay` is 400 ms instead of 0, so tooltips don't flash while the pointer moves across the page.",
      "It has the same background as the other popups, and no arrow.",
      "The default `sideOffset` is 8 instead of 4, which leaves room for the focus ring.",
    ],
  },
  baseUi: "tooltip",
  related: ["hover-card", "popover", "kbd", "button", "dropdown-menu"],
} satisfies ComponentMeta;
