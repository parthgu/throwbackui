import type { ComponentMeta } from "../../meta";

export default {
  title: "Toast",
  group: "Overlays",
  description: "A short notification that disappears by itself.",
  use: [
    "To confirm something that isn't visible on the page, such as a copied link or a sent invitation.",
    "To offer Undo right after an action, instead of asking for confirmation first.",
    "To show the progress and result of a background task, with `toast.promise`.",
  ],
  avoid: [
    "For form errors, show the message next to the field. A toast may disappear before the user has fixed the problem.",
    "For a message that has to stay on the page, use Alert.",
    "For something that needs a decision, use Dialog.",
    "When the result is already visible on the page, show nothing.",
    "Don't put the only way to do something in a toast, because it disappears.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "types", title: "Types", description: "Each type has its own icon. Only errors are red." },
    { name: "undo", title: "With Undo", description: "Set a longer `timeout` when the toast has an action. It is in milliseconds, and 0 keeps the toast open until it is closed." },
    { name: "promise", title: "Loading", description: "One toast that updates when the promise resolves or rejects. A rejected promise still throws, so catch it." },
    { name: "over-dialog", title: "Over a dialog", description: "Toasts stay on top, and screen readers still announce them." },
  ],
  anatomy: `
<Toaster />

{/* Or with a layout of your own: */}
<ToastProvider toastManager={toast}>
  <ToastPortal>
    <ToastViewport>
      <Toast>
        <ToastContent>
          <ToastTitle />
          <ToastDescription />
          <ToastAction />
          <ToastClose />
        </ToastContent>
      </Toast>
    </ToastViewport>
  </ToastPortal>
</ToastProvider>
`,
  customize: [
    { text: "Put one `Toaster` in the root layout. Then call `toast.add` from any file, including outside React.", code: `<body>\n  {children}\n  <Toaster />\n</body>` },
    { text: "Set how long toasts stay and how many show at once.", code: `<Toaster timeout={8000} limit={2} />` },
    { text: "Use `createToastManager` to keep a separate list of toasts, for example for one part of an app.", code: `<Toaster toastManager={uploads} />` },
  ],
  keyboard: [
    ["F6", "Moves to the toasts from anywhere on the page, and back again."],
    ["Tab", "Moves through the toasts and their buttons."],
    ["Escape", "Closes the toast that has focus."],
  ],
  accessibility: [
    "The toasts are in a region called Notifications. Change that with `label` on Toaster, and the name of the close buttons with `closeLabel`. Screen readers read a new toast without moving focus, and can jump to the region by name.",
    "Screen readers finish what they are saying before they read a toast. For something urgent, such as a failed payment, add `priority: \"high\"` to interrupt.",
    "The timer stops while the pointer or keyboard focus is on a toast, and while the window is in the background.",
    "The icon is hidden from screen readers, so the title has to make sense alone: \"Couldn't save your changes\", not \"Error\".",
    "Focus goes back to where it was when the last toast is closed with the keyboard.",
    "A toast can be swiped away in any direction. The close button does the same.",
    "On a phone they appear along the top, so they don't cover buttons at the bottom of the screen or end up behind the keyboard.",
  ],
  props: {
    Toaster: [
      ["timeout", "How long a toast stays open, in milliseconds. 0 keeps it open until it is closed."],
      ["limit", "How many toasts show at once. Older ones wait behind them."],
      ["toastManager", "The toast manager to use. The default is the shared `toast`."],
      ["children", "Your app, if it uses `useToastManager`. The Toaster is then its provider."],
    ],
    Toast: ["toast", "swipeDirection"],
  },
  shadcn: {
    page: "toast",
    differences: [
      "On a phone, toasts appear along the top instead of the bottom.",
      "A second `Toaster` for the same manager shows nothing, so no toast appears twice.",
      "Toasts can be swiped away in any direction by default, not only down and right.",
    ],
  },
  baseUi: "toast",
  related: ["alert", "dialog", "button"],
} satisfies ComponentMeta;
