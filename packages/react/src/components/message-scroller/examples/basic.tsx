"use client";

import { useEffect, useRef, useState } from "react";
import { Bubble, BubbleContent } from "@throwbackui/react/bubble";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@throwbackui/react/message-scroller";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@throwbackui/react/prompt-input";
import { Window, WindowControls, WindowTitle, WindowTitleBar } from "@throwbackui/react/window";

const answers = [
  "Start with a slow day. Walk through Alfama in the morning, before the trams fill up, and have lunch near the cathedral. In the afternoon, take the ferry to Cacilhas for the view back over the city.\n\nOn the second day, go to Belém early. The monastery opens at 9:30, and the line is short for the first half hour. Buy the pastries afterwards and eat them in the garden across the street.\n\nKeep the third day for Sintra. The train leaves from Rossio every 20 minutes and takes 40 minutes. Book the palace in advance, because the morning tickets sell out.",
  "Yes. A Navegante card costs €0.50, and you can load it with a 24-hour ticket for the metro, buses, trams and the ferry. It pays for itself after four trips.",
];

type Message = { id: string; from: "user" | "assistant"; text: string };

export default function MessageScrollerBasic() {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", from: "user", text: "I have three days in Lisbon in October. Is that enough?" },
    {
      id: "2",
      from: "assistant",
      text: "Three days are enough for the city and one day trip. October is mild, around 22 °C, with a little rain. Do you want a plan for each day?",
    },
  ]);
  const [streaming, setStreaming] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Stands in for a request to your own server.
  function send(text: string) {
    const id = String(messages.length + 1);
    const words = answers[(messages.length / 2 - 1) % answers.length]!.split(" ");
    setMessages([...messages, { id, from: "user", text }]);
    setStreaming(true);

    function write(count: number) {
      const reply: Message = { id: `${id}-reply`, from: "assistant", text: words.slice(0, count).join(" ") };
      setMessages([...messages, { id, from: "user", text }, reply]);
      if (count < words.length) timer.current = setTimeout(() => write(count + 1), 30);
      else setStreaming(false);
    }
    timer.current = setTimeout(() => write(1), 600);
  }

  return (
    <Window className="h-120 w-full max-w-lg">
      <WindowTitleBar>
        <WindowControls />
        <WindowTitle>Travel assistant</WindowTitle>
      </WindowTitleBar>
      <MessageScrollerProvider autoScroll>
        <MessageScroller className="flex-1">
          <MessageScrollerViewport aria-label="Travel assistant">
            <MessageScrollerContent aria-busy={streaming}>
              {messages.map(({ id, from, text }) => (
                <MessageScrollerItem key={id} messageId={id} scrollAnchor={from === "user"}>
                  <Bubble
                    align={from === "user" ? "end" : "start"}
                    variant={from === "user" ? "default" : "secondary"}
                  >
                    <BubbleContent className="whitespace-pre-wrap">
                      <span className="sr-only">{from === "user" ? "You: " : "Assistant: "}</span>
                      {text}
                    </BubbleContent>
                  </Bubble>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <div className="p-3 pt-0">
        <PromptInput
          status={streaming ? "streaming" : "ready"}
          onSubmit={send}
          onStop={() => {
            clearTimeout(timer.current);
            setStreaming(false);
          }}
        >
          <PromptInputTextarea aria-label="Message" placeholder="Plan each day for me" />
          <PromptInputFooter>
            <PromptInputSubmit />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </Window>
  );
}
