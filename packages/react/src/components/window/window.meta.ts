import type { ComponentMeta } from "../../meta";

export default {
  title: "Window",
  group: "Layout",
  description: "A panel with a title bar and optional red, yellow and green dots.",
  use: [
    "To frame something that works like a small app, such as an editor, a chat, a preview or a file list.",
    "On a landing page, to give plans, screenshots or code samples a retro frame.",
    "For a panel on the page that the user can close or minimize. Add `onClose` or `onMinimize`.",
  ],
  avoid: [
    "For plain content, such as a form or a stat, use Card.",
    "For something that opens on top of the page and needs an answer, use Dialog. A Window doesn't move focus or block the page.",
    "In settings and tables, use the flat variant or a Card.",
    "Don't put a Window inside a Window.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "pricing", title: "Pricing", description: "Windows in the same grid row have equal heights. Add `flex-1` to the list to line up the buttons." },
    { name: "closable", title: "Close and minimize", description: "A dot with a handler is a button with an icon. Move focus to something useful after closing." },
    { name: "editor", title: "With a toolbar", description: "Put a flat Toolbar between the title bar and the content." },
    { name: "image", title: "With an image", description: "Leave out WindowContent, and the picture touches the edges." },
    { name: "flat", title: "Flat", description: "No gradient and no shadow. The dots are optional in both variants." },
  ],
  anatomy: `<Window>
  <WindowTitleBar>
    <WindowControls />
    <WindowTitle />
    <WindowAction />
  </WindowTitleBar>
  <WindowContent />
  <WindowFooter />
</Window>`,
  customize: [
    { text: "The padding of the content and the footer comes from one variable.", code: `<Window className="[--window-spacing:--spacing(4)]">…</Window>` },
    { text: "Limit the height and let the content scroll. `tabIndex` lets people scroll it with the keyboard.", code: `<Window className="max-h-96">\n  <WindowTitleBar>…</WindowTitleBar>\n  <WindowContent className="overflow-y-auto" tabIndex={0}>…</WindowContent>\n</Window>` },
    { text: "Change the colors of the dots with tokens, for example to gray.", code: `:root {\n  --tb-window-red: #d3d6dd;\n  --tb-window-red-edge: #666b75;\n}` },
  ],
  keyboard: [["Enter, Space", "Press a dot that is a button."]],
  accessibility: [
    "A window is a plain `<div>` with no role. If people should be able to jump to it, add `role=\"region\"` and an `aria-label`.",
    "The title is a `<div>`, because the right heading level depends on the page. Put an `<h2>` or `<h3>` inside it.",
    "Dots without a handler are hidden from screen readers. With one, they are buttons named Close, Minimize and Zoom. Change the names with `closeLabel`, `minimizeLabel` and `zoomLabel`.",
    "Each button is 24 by 24 px and has an icon, so its meaning doesn't rely on color.",
  ],
  related: ["card", "dialog", "toolbar", "menubar", "tile"],
} satisfies ComponentMeta;
