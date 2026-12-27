import type { ComponentMeta } from "../../meta";

export default {
  title: "Reasoning",
  group: "AI",
  description: "The thoughts of an AI model, open while it thinks and closed when it is done.",
  use: [
    "Above a response, for the reasoning that some models send before their answer.",
    "Set `isStreaming` while the model thinks. It opens, shows the time it took at the end, and closes.",
    "For the steps of an agent, with a Tool for each call inside it.",
  ],
  avoid: [
    "For a single tool call, use Tool.",
    "For the response itself, use Bubble.",
    "If you have no text to show, use a Spinner with \"Thinking…\" next to it.",
    "For other content that opens and closes, use Accordion.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "If the user opens or closes it, it stays that way." },
    { name: "saved", title: "In a saved conversation", description: "Pass the `duration` you stored. `defaultOpen` stops it from opening and closing by itself." },
    { name: "steps", title: "With tools", description: "Change the text of the button with `getThinkingMessage`." },
  ],
  anatomy: `<Reasoning>
  <ReasoningTrigger />
  <ReasoningContent />
</Reasoning>`,
  customize: [
    { text: "Translate the button, or say what the model is doing.", code: `<ReasoningTrigger\n  getThinkingMessage={(isStreaming, duration) =>\n    isStreaming ? "Denkt nach…" : duration === undefined ? "Gedanken" : \`\${duration} Sekunden nachgedacht\`\n  }\n/>` },
    { text: "Text keeps its line breaks. For Markdown, pass the elements of your own renderer.", code: `<ReasoningContent>\n  <Markdown>{text}</Markdown>\n</ReasoningContent>` },
    { text: "`useReasoning` gives a trigger of your own `isStreaming`, `isOpen` and `duration`.", code: `function Status() {\n  const { isStreaming, duration } = useReasoning();\n  return isStreaming ? "Working" : \`Done in \${duration} s\`;\n}` },
  ],
  keyboard: [["Enter, Space", "Open or close the text."]],
  accessibility: [
    "The trigger is a button that says whether the text is open. If the text closes by itself while something in it has focus, focus moves to the trigger.",
    "Inside an element with `role=\"log\"`, set `aria-busy` while the model thinks, so the thoughts aren't read out word by word.",
    "The height isn't animated with reduced motion.",
  ],
  props: {
    Reasoning: [
      ["open", "The controlled open state. It then doesn't open or close by itself."],
      ["defaultOpen", "Whether it is open at first. It then stays as it is until the user changes it."],
      ["onOpenChange", "Called when the user opens or closes it. It isn't called when it opens or closes by itself."],
      "disabled",
    ],
    ReasoningTrigger: [
      ["getThinkingMessage", "Gives the text of the button. The default says \"Thinking…\" and then how long it took."],
    ],
    ReasoningContent: [["className", "Applies to the text inside the panel. `style`, `ref` and `data-*` go to the panel."]],
  },
  baseUi: "collapsible",
  related: ["tool", "bubble", "message-scroller", "spinner", "accordion"],
} satisfies ComponentMeta;
