import type { ComponentMeta } from "../../meta";

export default {
  title: "Confirmation",
  group: "AI",
  description: "Asks the user in a chat before an AI agent does something, and shows the answer afterwards.",
  use: [
    "Before a tool call that sends a message, buys something or removes data.",
    "When the agent needs access to private data, such as a calendar.",
    "Name the action on the button, such as \"Send invoice\", and say in the description what happens next.",
  ],
  avoid: [
    "Before something the user started, such as pressing Delete, use Alert Dialog.",
    "For a message that needs no answer, use Alert.",
    "For harmless calls, such as a search, show a Tool without asking.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "Leave `approved` undefined while the question is open." },
    { name: "destructive", title: "Destructive", description: "Use `variant=\"destructive\"` when the action can't be undone." },
    { name: "with-tool", title: "With a tool call", description: "The Tool shows the details, and the Confirmation goes away after the answer." },
    { name: "answered", title: "In a saved conversation", description: "Without buttons, it only shows the answer." },
  ],
  anatomy: `<Confirmation>
  <ConfirmationTitle>
    <ConfirmationRequest />
    <ConfirmationAccepted />
    <ConfirmationRejected />
  </ConfirmationTitle>
  <ConfirmationDescription />
  <ConfirmationActions>
    <ConfirmationAction />
  </ConfirmationActions>
</Confirmation>`,
  customize: [
    { text: "The `approval` and the `state` have the same form as in many AI libraries, so you can often pass theirs through. The component doesn't depend on any of them.", code: `<Confirmation approval={part.approval} state={part.state}>` },
    { text: "ConfirmationAction is a Button and takes the same props.", code: `<ConfirmationAction size="sm" loading={saving} onClick={approve}>Approve</ConfirmationAction>` },
    { text: "Stretch the buttons on small screens.", code: `<ConfirmationActions className="*:flex-1 sm:*:flex-none">` },
  ],
  keyboard: [
    ["Tab", "Moves between the buttons."],
    ["Enter, Space", "Press the button with focus. Focus then moves to the answer."],
  ],
  accessibility: [
    "It is a group named by its title and described by its description, so screen readers say what the buttons are about.",
    "The buttons disappear after the answer. If one of them had focus, it moves to the group, and the new title is read out.",
    "If you remove the whole Confirmation after the answer, move focus to something useful, such as the text box.",
    "It doesn't take focus when it appears. Put it inside an element with `role=\"log\"`, so the question is read out.",
  ],
  related: ["tool", "alert-dialog", "alert", "message-scroller", "button"],
} satisfies ComponentMeta;
