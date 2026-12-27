import type { ComponentMeta } from "../../meta";

export default {
  title: "Popover",
  group: "Overlays",
  description: "A small panel that opens next to a button.",
  use: [
    "For something small that belongs to a button, such as a short form, a few filters or more details.",
    "When people still need to see the page behind it.",
    "When the content is interactive, which a tooltip can't be.",
  ],
  avoid: [
    "For a list of actions, use Dropdown Menu. It has the right keyboard behavior and roles.",
    "To choose one value from a list, use Select.",
    "To preview the page behind a link, use Hover Card.",
    "To label an icon button, use Tooltip.",
    "For a long form, or a decision the user has to make first, use Dialog.",
    "For a date, use Date Picker. It is a Popover with a Calendar already inside.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "Use `render` to make the trigger a Button." },
    { name: "form", title: "A small form", description: "Control `open` to close it after saving. Focus moves to the first field, and back to the button when it closes." },
    { name: "positions", title: "Positions", description: "Set the position with `side` and `align`. It flips or shifts to stay on screen." },
    { name: "modal", title: "Modal", description: "With `modal`, the page behind it is blocked. Include a PopoverClose, which keeps the keyboard inside." },
  ],
  anatomy: `<Popover>
  <PopoverTrigger />
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle />
      <PopoverDescription />
    </PopoverHeader>
    <PopoverClose />
  </PopoverContent>
</Popover>`,
  customize: [
    { text: "It is 288 px wide by default, and never wider than the screen. Set another width, or fit it to the content.", code: `<PopoverContent className="w-auto" />` },
    { text: "Long content scrolls inside it. `sideOffset` is the gap to the button, in pixels.", code: `<PopoverContent sideOffset={8} className="max-h-80" />` },
    { text: "Use `anchor` to position it next to another element, such as the field that contains the button.", code: `<PopoverContent anchor={fieldRef} align="start" />` },
    { text: "All popups use the `tb-popup` class. Change its tokens to restyle them together.", code: `:root {\n  --tb-surface: #ffffff;\n  --tb-line: #e1e4e8;\n  --tb-shadow-high: 0 12px 32px rgb(24 32 48 / 0.16);\n}` },
  ],
  keyboard: [
    ["Enter, Space", "Opens or closes it from the button."],
    ["Tab, Shift+Tab", "Moves through the content, and out of it again."],
    ["Escape", "Closes it and moves focus back to the button."],
  ],
  accessibility: [
    "The panel is a `dialog`, and the button says whether it is open.",
    "PopoverTitle is its accessible name, and PopoverDescription is its description. Without a title, pass an `aria-label` to PopoverContent.",
    "Focus moves to the first thing you can use inside, or to the panel itself. When it was opened by touch, it is always the panel, so the keyboard doesn't open. Change it with `initialFocus`.",
    "Clicking outside closes it, and the page stays usable. Pass `modal` to Popover to block the page. It then needs a PopoverClose, or Tab still leaves the panel.",
  ],
  props: {
    Popover: [
      ["open", "The controlled open state."],
      ["defaultOpen", "Whether it is open initially."],
      ["onOpenChange", "Called when it opens or closes."],
      ["modal", "Blocks the rest of the page while it is open."],
    ],
    PopoverTrigger: [
      ["render", "The element to use as the trigger, such as `<Button />`."],
      ["openOnHover", "Also opens it on hover."],
    ],
    PopoverClose: [["render", "The element to use as the button, such as `<Button />`."]],
    PopoverContent: [
      ["side", "Which side of the button it opens on."],
      ["align", "How it aligns with the button."],
      ["sideOffset", "The gap between the button and the panel, in pixels."],
      ["alignOffset", "Moves it along the button, in pixels."],
      ["anchor", "The element to position it next to, if it isn't the button."],
      ["initialFocus", "What gets focus when it opens."],
      ["finalFocus", "What gets focus when it closes."],
    ],
  },
  shadcn: {
    page: "popover",
    differences: [
      "PopoverContent also takes `anchor`.",
      "It scrolls when the content is taller than the screen, and keeps 8 px away from the edges.",
    ],
  },
  baseUi: "popover",
  related: ["date-picker", "dialog", "dropdown-menu", "tooltip", "hover-card", "select"],
} satisfies ComponentMeta;
