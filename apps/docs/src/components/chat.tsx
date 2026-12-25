"use client";

import { useEffect, useRef, useState } from "react";
import { Bubble, BubbleContent, BubbleGroup } from "@throwbackui/react/bubble";
import { Button } from "@throwbackui/react/button";

const answers = [
  {
    question: "When do I use secondary?",
    answer: "For every other action on the screen. It is silver, so it stays quiet next to the blue one.",
  },
  {
    question: "Does the glass need blur?",
    answer:
      "No. It is a see-through gradient with a light edge, a highlight along the top and some shade along the bottom. It looks the same in every current browser.",
  },
] as const;

export function Chat() {
  const [asked, setAsked] = useState<{ question: string; answer: string; shown: number }>();
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const words = asked?.answer.split(" ") ?? [];
  const streaming = asked !== undefined && asked.shown < words.length;

  useEffect(() => () => clearInterval(timer.current), []);

  function ask({ question, answer }: (typeof answers)[number]) {
    let shown = 1;
    setAsked({ question, answer, shown });
    timer.current = setInterval(() => {
      shown += 1;
      setAsked({ question, answer, shown });
      if (shown >= answer.split(" ").length) clearInterval(timer.current);
    }, 70);
  }

  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div role="log" aria-label="Example chat" aria-busy={streaming} className="flex flex-col gap-3">
        <Bubble align="end">
          <BubbleContent>Which button saves?</BubbleContent>
        </Bubble>
        <BubbleGroup>
          <Bubble variant="secondary">
            <BubbleContent>The default one.</BubbleContent>
          </Bubble>
          <Bubble variant="secondary">
            <BubbleContent>It is blue and glossy, so keep it to one per screen.</BubbleContent>
          </Bubble>
        </BubbleGroup>
        {asked ? (
          <>
            <Bubble align="end">
              <BubbleContent>{asked.question}</BubbleContent>
            </Bubble>
            <Bubble variant="secondary">
              <BubbleContent>{words.slice(0, asked.shown).join(" ")}</BubbleContent>
            </Bubble>
          </>
        ) : null}
      </div>
      <div className="flex min-h-8 flex-wrap gap-2">
        {answers.map((item) => (
          <Button
            key={item.question}
            variant="outline"
            size="sm"
            disabled={streaming}
            focusableWhenDisabled
            onClick={() => ask(item)}
          >
            {item.question}
          </Button>
        ))}
      </div>
    </div>
  );
}
