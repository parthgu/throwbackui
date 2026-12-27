"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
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
  const tips = useRef<HTMLDivElement>(null);

  if (!open) {
    return (
      <Button
        variant="secondary"
        autoFocus
        onClick={() => {
          flushSync(() => {
            setOpen(true);
            setMinimized(false);
          });
          // The button is gone, and focus with it.
          tips.current!.focus();
        }}
      >
        Open the tips
      </Button>
    );
  }

  return (
    <Window
      ref={tips}
      tabIndex={-1}
      role="region"
      aria-label="Tips"
      className="w-full max-w-sm focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring"
    >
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
