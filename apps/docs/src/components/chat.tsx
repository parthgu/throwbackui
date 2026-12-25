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

type Turn = { question: string; answer: string; done: boolean };

export function Chat() {
  const [turns, setTurns] = useState<Turn[]>([]);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const streaming = turns.some((turn) => !turn.done);

  useEffect(() => () => clearInterval(timer.current), []);

  function ask({ question, answer }: (typeof answers)[number]) {
    const words = answer.split(" ");
    let shown = 1;
    setTurns((all) => [...all, { question, answer: words[0] ?? "", done: false }]);
    timer.current = setInterval(() => {
      shown += 1;
      const done = shown >= words.length;
      if (done) clearInterval(timer.current);
      setTurns((all) =>
        all.map((turn) =>
          turn.question === question ? { ...turn, answer: words.slice(0, shown).join(" "), done } : turn,
        ),
      );
    }, 70);
  }

  const left = answers.filter(({ question }) => !turns.some((turn) => turn.question === question));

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
        {turns.map((turn) => (
          <div key={turn.question} className="flex flex-col gap-3">
            <Bubble align="end">
              <BubbleContent>{turn.question}</BubbleContent>
            </Bubble>
            <Bubble variant="secondary">
              <BubbleContent>{turn.answer}</BubbleContent>
            </Bubble>
          </div>
        ))}
      </div>
      <div className="flex min-h-8 flex-wrap gap-2">
        {left.map((item) => (
          <Button key={item.question} variant="outline" size="sm" disabled={streaming} focusableWhenDisabled onClick={() => ask(item)}>
            {item.question}
          </Button>
        ))}
        {left.length === 0 && !streaming ? (
          <Button variant="outline" size="sm" onClick={() => setTurns([])}>
            Start over
          </Button>
        ) : null}
      </div>
    </div>
  );
}
