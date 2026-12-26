import type { ComponentMeta } from "../../meta";

export default {
  title: "Prompt Input",
  group: "AI",
  description: "The box where someone writes to an assistant, with a send button that also stops the answer.",
  use: [
    "Someone writes to an AI assistant or in a chat, where Enter sends and the text can be long.",
    "Pass `status` and `onStop` while an answer is being written, so it can be stopped.",
    "Put a few quiet buttons in the footer, such as attaching a file or picking a model. Use the ghost variant for them, so the blue one stays the main action.",
  ],
  avoid: [
    "For a search or a single line in a form, use Input.",
    "For long text in a form, where Enter should make a new line, use Textarea.",
    "For the messages themselves, use Bubble.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "The box clears after sending and keeps focus." },
    { name: "chat", title: "A working chat", description: "The answer comes in word by word. Press the button again to stop it, or start typing the next question." },
    { name: "attachments", title: "With files and a model picker", description: "You keep the list of files. The footer takes any button." },
    { name: "controlled", title: "Fill in the text yourself", description: "`value` and `onValueChange` let a suggestion or a saved draft go in the box." },
    { name: "disabled", title: "Disabled" },
  ],
  anatomy: `<PromptInput>
  <PromptInputAttachments>
    <PromptInputAttachment />
  </PromptInputAttachments>
  <PromptInputTextarea />
  <PromptInputFooter>
    <PromptInputSubmit />
  </PromptInputFooter>
</PromptInput>`,
  customize: [
    { text: "It grows to 12 lines and then scrolls. Set another limit, or start taller, on the text area.", code: `<PromptInputTextarea className="max-h-40 min-h-20" />` },
    { text: "The values of `status` are the ones many AI libraries already use, so you can often pass theirs on. There is no library to install for this component.", code: `<PromptInput status={status} onStop={stop} onSubmit={(text) => send(text)}>` },
    { text: "Give the text area a `name` to send it with a form `action`, such as a server action. The box clears when the action is done.", code: `<PromptInput action={ask}>\n  <PromptInputTextarea name="question" aria-label="Question" />` },
  ],
  keyboard: [
    ["Enter", "Sends the text. It does nothing while the text is empty or an answer is being written."],
    ["Shift + Enter", "Makes a new line."],
    ["Enter, while choosing a word in Japanese, Chinese or Korean", "Accepts the word and doesn't send."],
  ],
  accessibility: [
    "Give the text area an `aria-label`. A placeholder disappears as soon as someone types.",
    "The send button is named \"Send\", and \"Stop\" while an answer is being written. Change both with `sendLabel` and `stopLabel`.",
    "The button keeps focus when an answer ends, and focus moves to the text when a file is removed.",
    "The text is 16 px, so a phone doesn't zoom in when someone taps it.",
    "Put the messages in an element with `role=\"log\"`, so new ones are read out. Set `aria-busy` on it while an answer is being written, so it isn't read word by word.",
  ],
  props: {
    PromptInputTextarea: [["placeholder", "A hint shown while the box is empty. It doesn't replace the `aria-label`."], ["name", "The name of the text when the form sends itself."]],
  },
  related: ["bubble", "button", "input"],
} satisfies ComponentMeta;
