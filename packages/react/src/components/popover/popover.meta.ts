import type { ComponentMeta } from "../../meta";

export default {
  title: "Popover",
  group: "Overlays",
  description: "A flat panel that opens next to a button.",
  use: [
    "A button opens something small that belongs to it: a short form, a few filters or more details.",
    "People still need to see the page behind it while it is open.",
    "The content has something to press or type in. A tooltip can't hold that.",
  ],
  avoid: [
    "For a list of actions, use Dropdown Menu. It has the right keys and roles for one.",
    "To choose one value from a list, use Select.",
    "For a few words that explain an icon, use Tooltip.",
    "For a long form, or a decision that has to be made before going on, use Dialog.",
    "For a date, use Date Picker. It is a Popover with a Calendar already inside.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "`render` turns the trigger into our Button." },
    { name: "form", title: "A small form", description: "Control `open` to close it once the form is saved. Focus starts in the first field and goes back to the button." },
    { name: "positions", title: "Positions", description: "`side` and `align` say where it opens. It flips or slides when it would leave the screen." },
  ],
  anatomy: `<Popover>
  <PopoverTrigger />
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle />
      <PopoverDescription />
    </PopoverHeader>
  </PopoverContent>
</Popover>`,
  customize: [
    { text: "It is 288 px wide and never wider than the screen. Set another width, or let the content decide.", code: `<PopoverContent className="w-auto" />` },
    { text: "Long content scrolls inside it. `sideOffset` is the gap to the button, in pixels.", code: `<PopoverContent sideOffset={8} className="max-h-80" />` },
    { text: "`anchor` opens it next to something else than the button, such as the field the button is in.", code: `<PopoverContent anchor={fieldRef} align="start" />` },
    { text: "Anything that opens on top of the page shares the `tb-popup` look. Change its tokens to change them all.", code: `:root {\n  --tb-surface: #ffffff;\n  --tb-line: #e1e4e8;\n  --tb-shadow-high: 0 12px 32px rgb(24 32 48 / 0.16);\n}` },
  ],
  keyboard: [
    ["Enter, Space", "Opens or closes it from the button."],
    ["Tab, Shift+Tab", "Moves through the content, and out of it again."],
    ["Escape", "Closes it and moves focus back to the button."],
  ],
  accessibility: [
    "The panel is a `dialog`, and the button says whether it is open.",
    "PopoverTitle names it and PopoverDescription describes it. Without a title, pass an `aria-label` to PopoverContent.",
    "Focus moves to the first thing you can use inside, or to the panel itself. When it was opened by touch, it is always the panel, so the keyboard doesn't jump up. `initialFocus` changes that.",
    "Pressing outside closes it and leaves the page usable. Pass `modal` to Popover to block the page, and give people a button that closes it.",
  ],
  props: {
    Popover: [
      ["open", "Whether it is open, if you control it."],
      ["defaultOpen", "Whether it starts open."],
      ["onOpenChange", "Called when it opens or closes."],
      ["modal", "Blocks the rest of the page while it is open."],
    ],
    PopoverTrigger: [
      ["render", "The element to use as the button, such as our Button."],
      ["openOnHover", "Also opens it when the pointer rests on the button."],
    ],
    PopoverContent: [
      ["side", "The side of the button it opens on."],
      ["align", "Which edge of the button it lines up with."],
      ["sideOffset", "The gap to the button, in pixels."],
      ["alignOffset", "Moves it along the button, in pixels."],
      ["anchor", "What to open next to, if it isn't the button."],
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
  related: ["date-picker", "dialog", "dropdown-menu", "tooltip", "select"],
} satisfies ComponentMeta;
