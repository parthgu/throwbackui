import type { ComponentMeta } from "../../meta";

export default {
  title: "Textarea",
  group: "Forms",
  description: "A multi-line text field that grows as you type.",
  use: [
    "For text that can be longer than one line, such as a comment, a description or an address.",
    "Set `rows` to the number of lines you expect. The size of the box hints at how much to write.",
  ],
  avoid: [
    "For a short answer such as a name or an email address, use Input.",
    "For a message to an AI assistant, use Prompt Input.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "field", title: "With a label and a count", description: "The count is a FieldDescription, so it is linked to the textarea." },
    { name: "height", title: "Height", description: "`rows` sets the minimum height. Add a `max-h-*` class to make it scroll after a few lines." },
    { name: "states", title: "Error and disabled" },
  ],
  customize: [
    { text: "Disable auto-growing to keep a fixed height.", code: `<Textarea rows={6} className="field-sizing-fixed" />` },
    { text: "Hide the resize handle in the corner.", code: `<Textarea className="resize-none" />` },
  ],
  keyboard: [
    ["Enter", "Starts a new line. It never submits the form."],
    ["Tab", "Moves to the next control."],
  ],
  accessibility: [
    "It is a real `<textarea>`. Put it in a Field with a FieldLabel, or give it an `aria-label`.",
    "A placeholder disappears while typing, so it can't replace the label.",
    "In browsers that don't support auto-growing yet, it keeps its `rows` height, scrolls, and can be resized by hand.",
  ],
  props: { Textarea: [["rows", "The minimum height, in lines of text."]] },
  shadcn: { page: "textarea", differences: ["`rows` sets the minimum height, also in browsers that support auto-growing. The default is 3.", "Focus is shown as an outline instead of a ring. Inside shadcn's Input Group, which draws its own, add `focus-visible:outline-none`."] },
  baseUi: "field",
  related: ["field", "input", "input-group", "prompt-input"],
} satisfies ComponentMeta;
