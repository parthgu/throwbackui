"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import {
  Window,
  WindowContent,
  WindowControls,
  WindowTitle,
  WindowTitleBar,
} from "@throwbackui/react/window";

export default function WindowClosable() {
  const [open, setOpen] = useState(true);
  const [minimized, setMinimized] = useState(false);

  if (!open) {
    return (
      <Button
        variant="secondary"
        autoFocus
        onClick={() => {
          setOpen(true);
          setMinimized(false);
        }}
      >
        Open the tips
      </Button>
    );
  }

  return (
    <Window role="region" aria-label="Tips" className="w-full max-w-sm">
      <WindowTitleBar className={minimized ? "border-b-0" : undefined}>
        <WindowControls
          onClose={() => setOpen(false)}
          onMinimize={() => setMinimized(!minimized)}
          minimizeLabel={minimized ? "Show the text" : "Hide the text"}
        />
        <WindowTitle>Tips</WindowTitle>
      </WindowTitleBar>
      <WindowContent hidden={minimized}>
        Drag a file onto the page to upload it. You can drop several at once.
      </WindowContent>
    </Window>
  );
}
