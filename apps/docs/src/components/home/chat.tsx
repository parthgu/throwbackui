"use client";

import { useEffect, useRef, useState } from "react";
import { Bubble, BubbleContent } from "@throwbackui/react/bubble";
import { Button } from "@throwbackui/react/button";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@throwbackui/react/prompt-input";

const answers: Record<string, string> = {
  "Which button should I use?": "Use the default blue button for the main action, and secondary buttons for everything else.",
  "Does it use backdrop blur?":
    "No. Every surface is opaque, and the gloss is made of CSS gradients.",
};
const other = "This demo only has two answers. In your app, the reply comes from your own server.";

type Message = { id: number; mine: boolean; text: string };

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, mine: true, text: "What is this chat built with?" },
    { id: 1, mine: false, text: "Bubble for the messages and Prompt Input for the text box." },
    { id: 2, mine: true, text: "Does it work on mobile?" },
    { id: 3, mine: false, text: "Yes. Try one of the questions below." },
  ]);
  const [status, setStatus] = useState<"ready" | "submitted" | "streaming">("ready");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function send(text: string) {
    const id = messages.length;
    const question = { id, mine: true, text };
    const words = (answers[text.trim()] ?? other).split(" ");
    const write = (count: number) => {
      const reply = { id: id + 1, mine: false, text: words.slice(0, count).join(" ") };
      setMessages([...messages, question, reply]);
      setStatus(count < words.length ? "streaming" : "ready");
      if (count < words.length) timer.current = setTimeout(() => write(count + 1), 70);
    };
    setMessages([...messages, question]);
    setStatus("submitted");
    timer.current = setTimeout(() => write(1), 600);
  }

  function stop() {
    clearTimeout(timer.current);
    setStatus("ready");
  }

  return (
    <div className="flex h-122 flex-col md:h-full md:min-h-98">
      {/* The newest message stays in view, because the list starts from the bottom. Older ones fade out at the top. */}
      <div className="-mx-4 -mb-2 flex min-h-0 flex-1 flex-col-reverse overflow-y-auto mask-t-from-[calc(100%-1rem)] px-4 pb-7">
        <div role="log" aria-label="Example chat" aria-busy={status !== "ready"} className="flex flex-col gap-3">
          {messages.map(({ id, mine, text }) => (
            <Bubble key={id} align={mine ? "end" : "start"} variant={mine ? "default" : "secondary"}>
              <BubbleContent className="whitespace-pre-wrap">{text}</BubbleContent>
            </Bubble>
          ))}
        </div>
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        {Object.keys(answers).map((question) => (
          <Button
            key={question}
            variant="outline"
            size="sm"
            disabled={status !== "ready"}
            focusableWhenDisabled
            onClick={() => send(question)}
          >
            {question}
          </Button>
        ))}
      </div>
      <PromptInput status={status} onSubmit={send} onStop={stop}>
        <PromptInputTextarea aria-label="Message" placeholder="Write a message" />
        <PromptInputFooter>
          <PromptInputSubmit />
        </PromptInputFooter>
      </PromptInput>
    </div>
  );
}
