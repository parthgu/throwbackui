"use client";

import { useEffect, useRef, useState } from "react";
import { Bubble, BubbleContent } from "@throwbackui/react/bubble";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@throwbackui/react/prompt-input";

const answer =
  "Water it once a week, and a little less in winter. Push a finger into the soil first: if it still feels damp, wait a day or two. Yellow leaves mostly mean too much water.";

type Message = { id: number; from: "you" | "assistant"; text: string };

export default function PromptInputChat() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: "assistant", text: "Hello! What would you like to know about your plants?" },
  ]);
  const [status, setStatus] = useState<"ready" | "submitted" | "streaming">("ready");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Stands in for a request to your own server.
  function send(text: string) {
    const id = messages.length;
    const question: Message = { id, from: "you", text };
    setMessages([...messages, question]);
    setStatus("submitted");

    const words = answer.split(" ");
    function write(count: number) {
      const reply: Message = { id: id + 1, from: "assistant", text: words.slice(0, count).join(" ") };
      setMessages([...messages, question, reply]);
      setStatus(count < words.length ? "streaming" : "ready");
      if (count < words.length) timer.current = setTimeout(() => write(count + 1), 80);
    }
    timer.current = setTimeout(() => write(1), 700);
  }

  function stop() {
    clearTimeout(timer.current);
    setStatus("ready");
  }

  return (
    <div className="flex h-112 w-full max-w-xl flex-col">
      {/* The newest message stays in view, because the list starts from the bottom. */}
      <div
        role="region"
        aria-label="Messages"
        tabIndex={0}
        className="flex min-h-0 flex-1 flex-col-reverse -mx-4 overflow-y-auto rounded-(--tb-radius-tile) px-4 pt-2 pb-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-tb-ring"
      >
        <div role="log" aria-label="Chat" aria-busy={status !== "ready"} className="flex flex-col gap-3">
          {messages.map(({ id, from, text }) => (
            <Bubble
              key={id}
              align={from === "you" ? "end" : "start"}
              variant={from === "you" ? "default" : "secondary"}
            >
              <BubbleContent className="whitespace-pre-wrap">
                <span className="sr-only">{from === "you" ? "You: " : "Assistant: "}</span>
                {text}
              </BubbleContent>
            </Bubble>
          ))}
        </div>
      </div>
      <PromptInput status={status} onSubmit={send} onStop={stop}>
        <PromptInputTextarea aria-label="Message" placeholder="How often do I water a fern?" />
        <PromptInputFooter>
          <PromptInputSubmit />
        </PromptInputFooter>
      </PromptInput>
    </div>
  );
}
