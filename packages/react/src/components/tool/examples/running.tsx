"use client";

import { useEffect, useState } from "react";
import { Button } from "@throwbackui/react/button";
import { Tool, ToolContent, ToolHeader, ToolInput, ToolOutput } from "@throwbackui/react/tool";

export default function ToolRunning() {
  const [running, setRunning] = useState(false);

  // Stands in for the tool call.
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setRunning(false), 2000);
    return () => clearTimeout(timer);
  }, [running]);

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <Tool>
        <ToolHeader
          title="Get the weather in Lisbon"
          state={running ? "input-available" : "output-available"}
          stateLabel={running ? undefined : "2 seconds"}
        />
        <ToolContent>
          <ToolInput input={{ city: "Lisbon", days: 1 }} />
          <ToolOutput output={running ? undefined : { high: 22, low: 15, rain: "10%" }} />
        </ToolContent>
      </Tool>
      <Button variant="secondary" size="sm" disabled={running} focusableWhenDisabled onClick={() => setRunning(true)}>
        Run again
      </Button>
    </div>
  );
}
