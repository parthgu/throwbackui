"use client";

import { useEffect, useState } from "react";
import { AgentCursor, AgentCursorLabel } from "@throwbackui/react/agent-cursor";
import { Badge } from "@throwbackui/react/badge";
import { Button } from "@throwbackui/react/button";
import {
  Window,
  WindowContent,
  WindowControls,
  WindowTitle,
  WindowTitleBar,
} from "@throwbackui/react/window";

const steps = [
  { x: "56%", y: "62%", label: "Assistant", pressed: false },
  { x: "74%", y: "31%", label: "Checking the date", pressed: false },
  { x: "74%", y: "31%", label: "Checking the date", pressed: true },
  { x: "58%", y: "76%", label: "Writing the summary", pressed: false },
];

export default function AgentCursorBasic() {
  const [step, setStep] = useState(0);
  const { x, y, label, pressed } = steps[step]!;

  // Stands in for the steps of an agent. It stops at the last one.
  useEffect(() => {
    if (step === steps.length - 1) return;
    const timer = setTimeout(() => setStep(step + 1), 1200);
    return () => clearTimeout(timer);
  }, [step]);

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <Window className="relative w-full">
        <WindowTitleBar>
          <WindowControls />
          <WindowTitle>Spring campaign</WindowTitle>
        </WindowTitleBar>
        <WindowContent className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-tb-ink-muted">Start date</span>
            <span>March 3</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-tb-ink-muted">Status</span>
            <Badge variant="secondary">Draft</Badge>
          </div>
          <p className="min-h-18 border-t border-tb-line pt-4 text-tb-ink-muted">
            {step === steps.length - 1
              ? "Three emails and a landing page for the new garden tools."
              : "No summary yet."}
          </p>
        </WindowContent>
        <AgentCursor x={x} y={y} pressed={pressed}>
          <AgentCursorLabel>{label}</AgentCursorLabel>
        </AgentCursor>
      </Window>
      <p role="status" className="sr-only">
        {step === steps.length - 1 ? "The assistant wrote a summary." : ""}
      </p>
      <Button
        variant="secondary"
        size="sm"
        disabled={step < steps.length - 1}
        focusableWhenDisabled
        onClick={() => setStep(0)}
      >
        Play again
      </Button>
    </div>
  );
}
