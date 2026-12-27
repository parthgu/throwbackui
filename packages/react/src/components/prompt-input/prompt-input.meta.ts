import type { ComponentMeta } from "../../meta";

export default {
  title: "Prompt Input",
  group: "AI",
  description: "A text box for chat and AI apps, with a button to send a message or stop the response.",
  use: [
    "For AI assistants and chats, where Enter sends and messages can be long.",
    "Pass `status` and `onStop` so the user can stop a response while it streams.",
    "Put secondary buttons in the footer, such as attaching a file or picking a model. Use the ghost variant for them.",
  ],
  avoid: [
    "For a search or a single line in a form, use Input.",
    "For long text in a form, where Enter should make a new line, use Textarea.",
    "For the messages themselves, use Bubble inside a Message Scroller.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "The box clears after sending and keeps focus." },
    { name: "chat", title: "A working chat", description: "The response streams in. Click the button to stop it, or start typing the next message." },
    { name: "attachments", title: "With files and a model picker", description: "Keep the list of files in your own state. You can put any button in the footer." },
    { name: "controlled", title: "Controlled", description: "Use `value` and `onValueChange` to fill in a suggestion or a saved draft." },
    { name: "disabled", title: "Disabled" },
  ],
  anatomy: `<PromptInput>
  <PromptInputAttachments>
    <PromptInputAttachment name="plan.pdf" />
  </PromptInputAttachments>
  <PromptInputTextarea />
  <PromptInputFooter>
    <PromptInputSubmit />
  </PromptInputFooter>
</PromptInput>`,
  customize: [
    { text: "It grows to 12 lines and then scrolls. Change the limit or the starting height on the textarea.", code: `<PromptInputTextarea className="max-h-40 min-h-20" />` },
    { text: "`status` uses the same values as many AI libraries, so you can often pass theirs through. The component doesn't depend on any of them.", code: `<PromptInput status={status} onStop={stop} onSubmit={(text) => send(text)}>` },
    { text: "Give the textarea a `name` to submit it with a form `action`, such as a server action. The text clears when the action is done.", code: `<PromptInput action={ask}>\n  <PromptInputTextarea name="question" aria-label="Question" />` },
  ],
  keyboard: [
    ["Enter", "Sends the text. It does nothing while a response is streaming, or without text and attachments."],
    ["Shift + Enter", "Makes a new line."],
    ["Enter, while choosing a word in Japanese, Chinese or Korean", "Accepts the word without sending the message."],
  ],
  accessibility: [
    "Give the textarea an `aria-label`. A placeholder disappears as soon as someone types.",
    "The send button is named \"Send\", and \"Stop\" while a response is streaming. Change both with `sendLabel` and `stopLabel`.",
    "The button keeps focus when a response ends, and focus moves to the text when a file is removed.",
    "The text is 16 px, so a phone doesn't zoom in when someone taps it.",
    "Put the messages in an element with `role=\"log\"`, so new ones are read out. Set `aria-busy` on it while a response is streaming, so it isn't read word by word.",
  ],
  props: {
    PromptInputTextarea: [["placeholder", "A hint shown while the textarea is empty. It doesn't replace the `aria-label`."], ["name", "The name of the text when the form is submitted natively."]],
  },
  related: ["message-scroller", "bubble", "button", "input"],
} satisfies ComponentMeta;
