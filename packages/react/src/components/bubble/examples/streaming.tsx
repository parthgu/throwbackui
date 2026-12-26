"use client";

import { useEffect, useState } from "react";
import { Bubble, BubbleContent } from "@throwbackui/react/bubble";
import { Button } from "@throwbackui/react/button";

const answer =
  "Water it once a week in summer and every two weeks in winter. If the soil still feels damp, wait a few days.".split(" ");

export default function BubbleStreaming() {
  const [words, setWords] = useState(answer.length);
  const writing = words < answer.length;

  // Stands in for text that arrives from your server.
  useEffect(() => {
    if (!writing) return;
    const timer = setTimeout(() => setWords(words + 1), 80);
    return () => clearTimeout(timer);
  }, [words, writing]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div role="log" aria-label="Chat" aria-busy={writing} className="flex min-h-40 flex-col gap-3">
        <Bubble align="end">
          <BubbleContent>How often do I water a fern?</BubbleContent>
        </Bubble>
        <Bubble variant="secondary">
          <BubbleContent>{answer.slice(0, words).join(" ")}</BubbleContent>
        </Bubble>
      </div>
      <Button
        variant="secondary"
        size="sm"
        className="self-center"
        disabled={writing}
        focusableWhenDisabled
        onClick={() => setWords(0)}
      >
        Ask again
      </Button>
    </div>
  );
}
