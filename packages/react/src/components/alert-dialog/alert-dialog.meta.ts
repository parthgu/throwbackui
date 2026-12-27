import type { ComponentMeta } from "../../meta";

export default {
  title: "Alert Dialog",
  group: "Overlays",
  description: "A modal window that asks for a decision before anything else can be done.",
  use: [
    "To confirm a destructive action, or one that can't be undone.",
    "Before the user loses their input, such as when they leave a form with unsaved changes.",
    "Ask one question in the title, and name the item. Label the main button with the same verb, such as Delete project.",
  ],
  avoid: [
    "For a form or any other content, use Dialog. It also closes with a click outside.",
    "To say that something worked, use Toast.",
    "For an action that can be undone, do it right away and show a Toast with an Undo button.",
    "For an error in a field, use Field, which shows it under the field.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "The action doesn't close the dialog, so control `open` and close it when the action is done." },
    { name: "media", title: "With an icon", description: "The icon is beside the text." },
    { name: "small", title: "Small", description: "For a short question with two short answers. The text is centered and the buttons have the same width." },
    { name: "loading", title: "While the action runs", description: "Keep the dialog open until the action is done. Don't let it close in the meantime." },
  ],
  anatomy: `
<AlertDialog>
  <AlertDialogTrigger />
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogMedia />
      <AlertDialogTitle />
      <AlertDialogDescription />
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel />
      <AlertDialogAction />
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
`,
  customize: [
    { text: "Change the width with `max-w-*`.", code: `<AlertDialogContent className="max-w-lg">…</AlertDialogContent>` },
    { text: "Change the background of the icon with a class.", code: `<AlertDialogMedia className="bg-tb-track">…</AlertDialogMedia>` },
    { text: "Change the padding with `--inset`, as in Dialog.", code: `<AlertDialogContent className="[--inset:32px]">…</AlertDialogContent>` },
  ],
  keyboard: [
    ["Tab, Shift + Tab", "Moves between the buttons and wraps around at the end."],
    ["Enter, Space", "Presses the focused button."],
    ["Escape", "Closes it without doing the action, and returns focus to the button that opened it."],
  ],
  accessibility: [
    "It has the role `alertdialog`, so screen readers read the title and the description when it opens. Always include both.",
    "Focus starts on the first button. Put AlertDialogCancel first, so pressing Enter by accident changes nothing. On touch screens, and when only buttons follow a long text, it starts on the panel.",
    "Clicking outside doesn't close it. Always include an AlertDialogCancel, because phones have no Escape key.",
    "The page behind it can't be scrolled, clicked or read until it closes.",
  ],
  props: {
    AlertDialog: ["open", "defaultOpen", "onOpenChange"],
    AlertDialogTrigger: ["render"],
    AlertDialogContent: [
      ["initialFocus", "What gets focus when it opens: a ref, or false to leave focus where it is."],
      ["finalFocus", "What gets focus when it closes: a ref, or false to leave focus where it is."],
    ],
    AlertDialogAction: ["variant", "size", "loading", ["onClick", "Runs the action. Close the dialog here."]],
    AlertDialogCancel: ["variant", "size"],
  },
  shadcn: {
    page: "alert-dialog",
    differences: [
      "AlertDialogCancel is `secondary` instead of `outline`.",
      "The panel is centered by the element around it, so move it with `self-start` or a margin. `top-*` has no effect.",
    ],
  },
  baseUi: "alert-dialog",
  related: ["dialog", "toast", "button", "drawer"],
} satisfies ComponentMeta;
