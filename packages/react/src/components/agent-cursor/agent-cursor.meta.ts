import type { ComponentMeta } from "../../meta";

export default {
  title: "Agent Cursor",
  group: "AI",
  description: "A pointer with a name that shows where an AI agent is working on the page.",
  use: [
    "To show which field, row or button an agent is using while it works in your app.",
    "In a shared document or on a canvas, for one or more agents.",
    "In a demo or a product tour, to show a click with `pressed`.",
  ],
  avoid: [
    "For an explanation next to a control, use Tooltip or Popover.",
    "For what an agent did, use Tool. The pointer leaves no record.",
    "Don't use it as the only sign that something changed. Say it in text too.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "Change `x` and `y`, and the pointer moves there. `pressed` shows a ring around the tip." },
    { name: "variants", title: "Variants", description: "Silver for a second agent, and flat for dense screens." },
    { name: "target", title: "Point at an element", description: "Measure the element and pass its position in pixels." },
  ],
  anatomy: `<div className="relative">
  <AgentCursor x="40%" y={120}>
    <AgentCursorLabel />
  </AgentCursor>
</div>`,
  customize: [
    { text: "The label is optional. It ends in an ellipsis at 80% of the width of the container.", code: `<AgentCursor x="40%" y={120} />` },
    { text: "Change how long the movement takes. The pointer and the label move together.", code: `<AgentCursor x={x} y={y} className="[&_*]:duration-300">` },
  ],
  accessibility: [
    "It is hidden from screen readers. Say what the agent does in an element with `role=\"status\"`.",
    "Clicks go through it, so it never blocks the page.",
    "With reduced motion, it jumps to the new position.",
    "It doesn't move the mouse or the focus of the user.",
  ],
  related: ["tool", "tooltip", "voice-wave", "window"],
} satisfies ComponentMeta;
