import type { ComponentMeta } from "../../meta";

export default {
  title: "Toast",
  group: "Overlays",
  description: "A short message about something that just happened, which goes away by itself.",
  use: [
    "Confirm something that is not visible on the page, such as a copied link or a sent invitation.",
    "Offer Undo right after an action, instead of asking for confirmation before it.",
    "Follow a task in the background from start to finish with `toast.promise`.",
  ],
  avoid: [
    "For a mistake in a form, show the text next to the field. A toast is gone before it is fixed.",
    "For something that needs an answer, use Dialog.",
    "When the result is already visible on the page, show nothing.",
    "Don't put the only way to do something in a toast, because it disappears.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "types", title: "Types", description: "The icon and the words carry the meaning. Red is only for errors." },
    { name: "undo", title: "With Undo", description: "Give people more time when there is something to press. `timeout` is in milliseconds, and 0 keeps the toast until it is closed." },
    { name: "promise", title: "Loading", description: "One toast that turns into success or failure. A promise that fails still throws, so catch it." },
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
    { text: "Put one `Toaster` in the root layout. After that, call `toast.add` from any file, also outside React.", code: `<body>\n  {children}\n  <Toaster />\n</body>` },
    { text: "Set how long toasts stay and how many show at once.", code: `<Toaster timeout={8000} limit={2} />` },
    { text: "Keep a separate list, for example for one part of an app, with a manager of its own from `createToastManager`.", code: `<Toaster toastManager={uploads} />` },
  ],
  keyboard: [
    ["F6", "Moves to the toasts from anywhere on the page, and back again."],
    ["Tab", "Moves through the toasts and their buttons."],
    ["Escape", "Closes the toast that has focus."],
  ],
  accessibility: [
    "The toasts are in a region called Notifications. Screen readers read a new toast without moving focus, and can jump to the region by name.",
    "A toast waits its turn to be read. For something urgent, such as a payment that failed, add `priority: \"high\"` to interrupt.",
    "The timer stops while the pointer or keyboard focus is on a toast, and while the window is in the background.",
    "The icon is hidden from screen readers, so the title has to make sense alone: \"Couldn't save your changes\", not \"Error\".",
    "A toast can be swiped away in any direction. The close button does the same.",
    "On a phone they appear along the top, so they don't cover the buttons at the bottom or end up behind the keyboard.",
  ],
  props: {
    Toaster: [
      ["timeout", "How long a toast stays, in milliseconds. 0 keeps it until it is closed."],
      ["limit", "How many toasts show at once. Older ones wait behind them."],
      ["toastManager", "Where the toasts come from. The default is the shared `toast`."],
      "children",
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
  related: ["dialog", "button"],
} satisfies ComponentMeta;
