"use client";

import { useState } from "react";
import { Bubble, BubbleContent } from "@throwbackui/react/bubble";
import { Button } from "@throwbackui/react/button";
import { CircleAlertIcon } from "lucide-react";

export default function BubbleFailed() {
  const [sending, setSending] = useState(false);

  function send() {
    setSending(true);
    setTimeout(() => setSending(false), 1500);
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Bubble variant={sending ? "default" : "destructive"} align="end">
        <BubbleContent>I'm outside, by the blue door</BubbleContent>
      </Bubble>
      <div className="flex items-center justify-end gap-2 text-sm">
        {sending ? null : <CircleAlertIcon className="size-4 text-tb-danger" />}
        <span role="status">{sending ? "Sending" : "Not sent"}</span>
        <Button variant="outline" size="xs" loading={sending} onClick={send}>
          Try again
        </Button>
      </div>
    </div>
  );
}
