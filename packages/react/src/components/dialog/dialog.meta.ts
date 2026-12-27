import type { ComponentMeta } from "../../meta";

export default {
  title: "Dialog",
  group: "Overlays",
  description: "A modal window for a short task.",
  use: [
    "For a short task that has to be finished before going on, such as renaming a file.",
    "Put the main action last in the footer, and label it with a verb, such as Delete project.",
  ],
  avoid: [
    "To confirm a destructive action, use Alert Dialog. A click outside doesn't close it.",
    "For a few details next to a button, use Popover.",
    "For a panel that slides in from an edge and can be swiped away, use Drawer.",
    "For a list of actions, use Dropdown Menu.",
    "To confirm that something worked, use Toast, which doesn't interrupt the user.",
    "For the main menu on a phone, use Mobile Menu.",
    "For a long form or several steps, use a page with its own URL.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "scrolling", title: "Long content", description: "Long content scrolls, while the header and footer stay in place." },
    { name: "from-menu", title: "From a menu", description: "Open the dialog with state, and render it next to the menu, not inside it. Focus returns to the menu button when it closes." },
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
    { text: "Change the width with `max-w-*`. On phones there is always a margin around it.", code: `<DialogContent className="max-w-2xl">…</DialogContent>` },
    { text: "Place it near the top instead of in the middle.", code: `<DialogContent className="self-start">…</DialogContent>` },
    { text: "Change the padding with `--inset`. The header and footer use it too.", code: `<DialogContent className="[--inset:32px]">…</DialogContent>` },
    { text: "Change the overlay of every dialog with one token.", code: `:root {\n  --tb-overlay: rgb(24 32 48 / 0.4);\n}` },
  ],
  keyboard: [
    ["Tab, Shift + Tab", "Moves through the dialog and wraps around at the end."],
    ["Escape", "Closes it and returns focus to the button that opened it."],
  ],
  accessibility: [
    "Every dialog needs a `DialogTitle`, which becomes its name. To hide it, add the class `sr-only`.",
    "Focus starts on the first field or button. On touch screens it starts on the panel, so the keyboard doesn't open. It also starts on the panel when only buttons follow a long text, so reading starts at the top. Change it with `initialFocus`.",
    "The page behind it can't be scrolled, clicked or read until it closes. With `modal={false}` on Dialog there is no overlay, and the page stays usable.",
    "On a phone it stays above the on-screen keyboard.",
    "Clicking outside closes it. Set `disablePointerDismissal` on Dialog if that could lose the user's input.",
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
  related: ["alert-dialog", "drawer", "popover", "dropdown-menu", "toast", "mobile-menu"],
} satisfies ComponentMeta;
