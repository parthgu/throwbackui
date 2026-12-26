import type { ComponentMeta } from "../../meta";

export default {
  title: "Dialog",
  group: "Overlays",
  description: "A flat white panel over the page, for one short task or question.",
  use: [
    "The person has to finish or answer something before they go on, such as renaming a file.",
    "Ask before deleting something that can't be brought back. Repeat what will be deleted in the title.",
    "Put the main action last in the footer, with a word that says what it does: Delete project, not OK.",
  ],
  avoid: [
    "For a few details next to a button, use Popover.",
    "For a list of actions, use Dropdown Menu.",
    "To say that something worked, use Toast, which doesn't interrupt.",
    "For the main menu on a phone, use Mobile Menu.",
    "For a long form or several steps, make a page. It can be linked to and survives a reload.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "confirm", title: "Asking before deleting", description: "Without the button in the corner there are two clear answers. Focus starts on the safe one." },
    { name: "scrolling", title: "Long content", description: "The content scrolls between the title and the buttons, which stay in place." },
    { name: "from-menu", title: "From a menu", description: "Open the dialog with state from `onClick`, and put it next to the menu instead of inside it. Focus returns to the button of the menu." },
    { name: "popups-inside", title: "Menus and popovers inside", description: "They open on top of the dialog. Escape closes one layer at a time." },
  ],
  anatomy: `
<Dialog>
  <DialogTrigger />
  <DialogContent>
    <DialogHeader>
      <DialogTitle />
      <DialogDescription />
    </DialogHeader>
    {/* Anything */}
    <DialogFooter>
      <DialogClose />
    </DialogFooter>
  </DialogContent>
</Dialog>
`,
  customize: [
    { text: "Change the width with `max-w-*`. The margin around it on a phone stays.", code: `<DialogContent className="max-w-2xl">…</DialogContent>` },
    { text: "Place it near the top instead of in the middle.", code: `<DialogContent className="self-start">…</DialogContent>` },
    { text: "Change the space inside with `--inset`, which the title and the footer use too.", code: `<DialogContent className="[--inset:32px]">…</DialogContent>` },
    { text: "Change the layer behind every dialog with one token.", code: `:root {\n  --tb-overlay: rgb(24 32 48 / 0.4);\n}` },
  ],
  keyboard: [
    ["Tab, Shift + Tab", "Moves through the dialog, and around again at the end."],
    ["Escape", "Closes it and returns focus to the button that opened it."],
  ],
  accessibility: [
    "Every dialog needs a `DialogTitle`, which becomes its name. To hide it, add the class `sr-only`.",
    "Focus starts on the first field or button. On a touch screen it starts on the panel, so the keyboard doesn't jump up. It also does when there are only buttons after a long text, so people start at the top. Pass `initialFocus` to choose another place.",
    "The page behind it can't be scrolled, clicked or read until it closes.",
    "On a phone it stays above the on-screen keyboard.",
    "A press outside closes it. Add `disablePointerDismissal` to the Dialog when someone could lose what they typed.",
  ],
  props: {
    Dialog: ["open", "defaultOpen", "onOpenChange", "modal", "disablePointerDismissal"],
    DialogTrigger: ["render"],
    DialogContent: [
      "showCloseButton",
      ["initialFocus", "What gets focus when it opens: a ref, or false to leave focus where it is."],
      ["finalFocus", "What gets focus when it closes: a ref, or false to leave focus where it is."],
    ],
    DialogClose: ["render"],
  },
  shadcn: {
    page: "dialog",
    differences: [
      "The title and the footer stay in place when the content is long, without extra classes.",
      "The panel is centered by the element around it, so move it with `self-start` or a margin. `top-*` has no effect.",
      "The padding comes from `--inset`, so change that instead of adding `p-*`.",
      "The Close button in the footer is `secondary` instead of `outline`.",
    ],
  },
  baseUi: "dialog",
  related: ["popover", "dropdown-menu", "toast", "mobile-menu"],
} satisfies ComponentMeta;
