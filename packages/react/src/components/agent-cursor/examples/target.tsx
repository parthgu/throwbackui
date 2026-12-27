"use client";

import { useRef, useState } from "react";
import { AgentCursor, AgentCursorLabel } from "@throwbackui/react/agent-cursor";
import { Button } from "@throwbackui/react/button";
import { Card, CardContent, CardHeader, CardTitle } from "@throwbackui/react/card";

const rows = ["Water the plants", "Reply to Jonas", "Book the train"];

export default function AgentCursorTarget() {
  const list = useRef<HTMLUListElement>(null);
  const [position, setPosition] = useState({ x: 150, y: 24 });
  const [target, setTarget] = useState("");

  function pointAt(index: number) {
    const area = list.current!.getBoundingClientRect();
    const row = list.current!.children[index]!.getBoundingClientRect();
    setTarget(rows[index]!);
    setPosition({ x: row.width / 2, y: row.top - area.top + row.height / 2 });
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Today</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="relative">
          <ul ref={list} className="divide-y divide-tb-line">
            {rows.map((row) => (
              <li key={row} className="flex min-h-12 items-center">
                {row}
              </li>
            ))}
          </ul>
          <AgentCursor x={position.x} y={position.y}>
            <AgentCursorLabel>Assistant</AgentCursorLabel>
          </AgentCursor>
        </div>
        <p role="status" className="sr-only">
          {target && `The assistant points at: ${target}`}
        </p>
        <div className="flex flex-wrap gap-2">
          {rows.map((row, index) => (
            <Button key={row} variant="secondary" size="sm" onClick={() => pointAt(index)}>
              Task {index + 1}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
