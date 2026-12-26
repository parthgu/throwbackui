"use client";

import { Reasoning, ReasoningContent, ReasoningTrigger } from "@throwbackui/react/reasoning";
import { Tool, ToolContent, ToolHeader, ToolOutput } from "@throwbackui/react/tool";

export default function ReasoningSteps() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Reasoning duration={8} defaultOpen>
        <ReasoningTrigger getThinkingMessage={(thinking) => (thinking ? "Looking for a room…" : "Checked 2 rooms")} />
        <ReasoningContent className="flex flex-col gap-3">
          <p>The meeting is for six people and needs a screen.</p>
          <Tool variant="flat">
            <ToolHeader title="Check the Garden room" state="output-available" stateLabel="Taken" />
            <ToolContent>
              <ToolOutput output="Booked from 14:00 to 16:00 by the design team." />
            </ToolContent>
          </Tool>
          <Tool variant="flat">
            <ToolHeader title="Check the Harbor room" state="output-available" stateLabel="Free" />
            <ToolContent>
              <ToolOutput output="Free all day. Eight seats and a screen." />
            </ToolContent>
          </Tool>
        </ReasoningContent>
      </Reasoning>
      <p>The Harbor room is free at 14:00. It has eight seats and a screen.</p>
    </div>
  );
}
