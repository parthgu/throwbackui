"use client";

import { useEffect, useState } from "react";
import { Button } from "@throwbackui/react/button";
import { Reasoning, ReasoningContent, ReasoningTrigger } from "@throwbackui/react/reasoning";

const thoughts =
  "The user wants to repot a fern. Ferns like damp soil, so the pot needs a hole at the bottom.\n\nSpring is the best time, because the plant grows quickly then. It is December now, so I should say that waiting is better, unless the roots already grow out of the pot.".split(
    " ",
  );

export default function ReasoningBasic() {
  const [words, setWords] = useState(thoughts.length);
  const thinking = words < thoughts.length;

  // Stands in for text that arrives from your server.
  useEffect(() => {
    if (!thinking) return;
    const timer = setTimeout(() => setWords(words + 1), 70);
    return () => clearTimeout(timer);
  }, [words, thinking]);

  return (
    <div className="flex min-h-72 w-full max-w-md flex-col items-start gap-4">
      <Reasoning isStreaming={thinking}>
        <ReasoningTrigger />
        <ReasoningContent>{thoughts.slice(0, words).join(" ")}</ReasoningContent>
      </Reasoning>
      {thinking ? null : (
        <p>Wait until March if you can. If roots grow out of the pot, repot it now in one that is 3 cm wider.</p>
      )}
      <Button
        variant="secondary"
        size="sm"
        className="mt-auto self-center"
        disabled={thinking}
        focusableWhenDisabled
        onClick={() => setWords(1)}
      >
        Think again
      </Button>
    </div>
  );
}
