"use client";

import { useState } from "react";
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
} from "@throwbackui/react/message-scroller";

const conversation = [
  "Are you coming to the climbing gym on Thursday?",
  "Yes, I finish work at five.",
  "Good. Sam is coming too, and wants to try the new wall.",
  "The one at the back? I heard it is hard.",
  "It has a few easy routes on the left side.",
  "Then I will start there.",
  "Do you need shoes? You can rent them for €4.",
  "I have my own now. They finally fit.",
  "Perfect. We meet at six at the entrance.",
  "See you there!",
  "One more thing: the parking lot is closed this week.",
  "Thanks, I will take the bike.",
].map((text, index) => ({ id: `message-${index}`, text, mine: index % 2 === 1 }));

export default function MessageScrollerHistory() {
  const [first, setFirst] = useState(6);

  return (
    <Card className="h-80 w-full max-w-sm gap-0 overflow-hidden p-0">
      <MessageScrollerProvider defaultScrollPosition="end">
        <MessageScroller>
          <MessageScrollerViewport aria-label="Conversation with Noor">
            <MessageScrollerContent className="gap-3">
              {first > 0 ? (
                <MessageScrollerItem key="earlier">
                  <Button
                    variant="outline"
                    size="sm"
                    className="self-center"
                    onClick={() => setFirst(first - 3)}
                  >
                    Load earlier messages
                  </Button>
                </MessageScrollerItem>
              ) : null}
              {conversation.slice(first).map(({ id, text, mine }) => (
                <MessageScrollerItem key={id} messageId={id}>
                  <Bubble align={mine ? "end" : "start"} variant={mine ? "default" : "secondary"}>
                    <BubbleContent>{text}</BubbleContent>
                  </Bubble>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
    </Card>
  );
}
