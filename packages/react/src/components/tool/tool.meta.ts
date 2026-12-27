import type { ComponentMeta } from "../../meta";

export default {
  title: "Tool",
  group: "AI",
  description: "One tool call of an AI agent, with its state, and its input and output when opened.",
  use: [
    "To show what an AI agent does between its messages, such as searching, reading a file or calling an API.",
    "Pass the `state` of the call as it changes. The user sees whether it is running, done or failed.",
    "Use the flat variant when an agent makes many calls in a row.",
  ],
  avoid: [
    "For the thoughts of the model, use Reasoning.",
    "To ask before a tool runs, use Confirmation.",
    "For other content that opens and closes, such as questions and answers, use Accordion.",
    "For the progress of an upload or an import, use Progress.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "An object is shown as JSON, and text as it is." },
    { name: "states", title: "States", description: "Set `disabled` on Tool while there is nothing to open. A failed call can be open from the start." },
    { name: "running", title: "Running", description: "Change `state` when the result is there. Use `stateLabel` to show how long it took." },
    { name: "custom-output", title: "Your own output", description: "Pass an element as the `output`, such as a Table." },
    { name: "flat", title: "Flat", description: "No gloss and no shadow, for a long list of calls." },
  ],
  anatomy: `<Tool>
  <ToolHeader state="output-available" />
  <ToolContent>
    <ToolInput />
    <ToolOutput />
  </ToolContent>
</Tool>`,
  customize: [
    { text: "The values of `state` are the same as in many AI libraries, so you can often pass theirs through. The component doesn't depend on any of them.", code: `<Tool>\n  <ToolHeader type={part.type} state={part.state} />\n  <ToolContent>\n    <ToolInput input={part.input} />\n    <ToolOutput output={part.output} errorText={part.errorText} />\n  </ToolContent>\n</Tool>` },
    { text: "Translate the texts with `stateLabel` on the header and `label` on the input and the output.", code: `<ToolHeader title="Bestellungen suchen" state="output-available" stateLabel="Fertig" />\n<ToolInput label="Eingabe" input={input} />` },
    { text: "ToolContent takes any content, for example an image that the tool made.", code: `<ToolContent className="p-0">\n  <img src={url} alt="A plan of the garden" />\n</ToolContent>` },
  ],
  keyboard: [
    ["Enter, Space", "Open or close the details."],
    ["Arrow keys", "Scroll a long input or output while it has focus."],
  ],
  accessibility: [
    "The header is a button that says whether it is open. Its name is the title and the state, such as \"Search orders Done\".",
    "The state is always written out. The color of the light only repeats it.",
    "A change of the state isn't read out by itself. If it matters, say it in the next message or in an element with `role=\"status\"`.",
    "A long input or output scrolls at 256 px, and can have focus then.",
  ],
  props: {
    Tool: ["open", "defaultOpen", "onOpenChange", "disabled"],
    ToolContent: [["className", "Applies to the content inside the panel. `style`, `ref` and `data-*` go to the panel."]],
  },
  baseUi: "collapsible",
  related: ["reasoning", "confirmation", "message-scroller", "accordion"],
} satisfies ComponentMeta;
