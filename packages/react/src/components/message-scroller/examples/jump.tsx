"use client";

import { Bubble, BubbleContent } from "@throwbackui/react/bubble";
import { Button } from "@throwbackui/react/button";
import { Card } from "@throwbackui/react/card";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
  useMessageScrollerVisibility,
} from "@throwbackui/react/message-scroller";

const turns = [
  {
    id: "flour",
    topic: "Flour",
    question: "Which flour should I use for my first bread?",
    answer:
      "Bread flour with 12 to 13% protein. It holds more water than all-purpose flour, so the dough gets stronger and the bread rises higher. If you only have all-purpose flour, use a little less water.",
  },
  {
    id: "starter",
    topic: "Starter",
    question: "How do I know that the starter is ready?",
    answer:
      "Drop a spoonful into a glass of water. If it floats, it has enough gas. It should also double within six hours after you feed it, and smell a little sour.",
  },
  {
    id: "oven",
    topic: "Oven",
    question: "How hot should the oven be?",
    answer:
      "Heat it to 250 °C with the pot inside for 45 minutes. Bake for 20 minutes with the lid on, then take it off, turn the oven down to 220 °C and bake for 25 more minutes.",
  },
];

function Topics() {
  const { scrollToMessage } = useMessageScroller();
  const { currentAnchorId } = useMessageScrollerVisibility();

  return (
    <nav aria-label="Questions" className="flex flex-wrap gap-1.5">
      {turns.map(({ id, topic }) => (
        <Button
          key={id}
          size="sm"
          variant={id === currentAnchorId ? "secondary" : "ghost"}
          aria-current={id === currentAnchorId ? "true" : undefined}
          onClick={() => scrollToMessage(id, { behavior: "smooth", scrollMargin: 16 })}
        >
          {topic}
        </Button>
      ))}
    </nav>
  );
}

export default function MessageScrollerJump() {
  return (
    <MessageScrollerProvider defaultScrollPosition="start">
      <div className="flex w-full max-w-md flex-col gap-3">
        <Topics />
        <Card className="h-80 gap-0 overflow-hidden p-0">
          <MessageScroller>
            <MessageScrollerViewport aria-label="Baking questions">
              <MessageScrollerContent>
                {turns.flatMap(({ id, question, answer }) => [
                  <MessageScrollerItem key={id} messageId={id} scrollAnchor>
                    <Bubble align="end">
                      <BubbleContent>
                        <span className="sr-only">You: </span>
                        {question}
                      </BubbleContent>
                    </Bubble>
                  </MessageScrollerItem>,
                  <MessageScrollerItem key={`${id}-answer`} messageId={`${id}-answer`}>
                    <Bubble variant="secondary">
                      <BubbleContent>
                        <span className="sr-only">Assistant: </span>
                        {answer}
                      </BubbleContent>
                    </Bubble>
                  </MessageScrollerItem>,
                ])}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </Card>
      </div>
    </MessageScrollerProvider>
  );
}
