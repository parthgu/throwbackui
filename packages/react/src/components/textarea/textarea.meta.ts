import type { ComponentMeta } from "../../meta";

export default {
  title: "Textarea",
  group: "Forms",
  description: "A text field for more than one line. It grows with what is written in it.",
  use: [
    "The answer can be longer than one line: a comment, a description or an address.",
    "Set `rows` to the number of lines you expect, because the size of the box tells people how much to write.",
  ],
  avoid: [
    "For a short answer such as a name or an email address, use Input.",
    "For a message to an AI assistant, use Prompt Input.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "field", title: "With a label and a count", description: "The count is help text, so it is linked to the box." },
    { name: "height", title: "Height", description: "`rows` is the smallest height. Set a `max-h` class to make it scroll after a few lines." },
    { name: "states", title: "Error and disabled" },
  ],
  customize: [
    { text: "Turn off growing to keep one fixed height.", code: `<Textarea rows={6} className="field-sizing-fixed" />` },
    { text: "Hide the handle in the corner that lets people resize it.", code: `<Textarea className="resize-none" />` },
  ],
  keyboard: [
    ["Enter", "Starts a new line. It never sends the form."],
    ["Tab", "Moves to the next control."],
  ],
  accessibility: [
    "It is a real `<textarea>`. Put it in a Field with a FieldLabel, or give it an `aria-label`.",
    "A placeholder disappears while typing, so it can't replace the label.",
    "In a browser that can't grow the box yet, it keeps its `rows` height, scrolls, and can be resized by hand.",
  ],
  props: { Textarea: [["rows", "The smallest height, in lines of text."]] },
  shadcn: { page: "textarea", differences: ["`rows` sets the smallest height, also in browsers where the box grows. The default is 3.", "Focus shows as an outline instead of a ring. Inside shadcn's Input Group, which draws its own, add `focus-visible:outline-none`."] },
  baseUi: "field",
  related: ["field", "input", "prompt-input"],
} satisfies ComponentMeta;
