import { AgentCursor, AgentCursorLabel } from "@throwbackui/react/agent-cursor";

export default function AgentCursorVariants() {
  return (
    <div className="relative h-56 w-full max-w-md rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface tb-dots">
      <AgentCursor x="12%" y="16%">
        <AgentCursorLabel>Assistant</AgentCursorLabel>
      </AgentCursor>
      <AgentCursor x="55%" y="38%" variant="secondary">
        <AgentCursorLabel>Research agent</AgentCursorLabel>
      </AgentCursor>
      <AgentCursor x="20%" y="66%" variant="flat">
        <AgentCursorLabel>Review agent</AgentCursorLabel>
      </AgentCursor>
    </div>
  );
}
