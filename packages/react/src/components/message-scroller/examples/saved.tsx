import { Bubble, BubbleContent } from "@throwbackui/react/bubble";
import { Card } from "@throwbackui/react/card";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@throwbackui/react/message-scroller";

const messages = [
  { id: "a1", from: "user", text: "Can I still change the address of my order?" },
  {
    id: "a2",
    from: "support",
    text: "Yes, until it leaves the warehouse. Open the order and choose Edit address. We send you an email with the new date.",
  },
  { id: "a3", from: "user", text: "And how do I send one of the two lamps back?" },
  {
    id: "a4",
    from: "support",
    text: "You have 30 days to return it.\n\n1. Open the order and choose Return an item.\n2. Select the lamp and tell us why you are sending it back.\n3. Print the label, or show the code at a parcel shop.\n\nPack the lamp in its own box, and leave out the bulb. It can break and damage the shade.\n\nWe refund the money within five days after the parcel arrives. You get an email when that happens. The money goes back to the card you paid with.",
  },
] as const;

export default function MessageScrollerSaved() {
  return (
    <Card className="h-96 w-full max-w-md gap-0 overflow-hidden p-0">
      <MessageScrollerProvider defaultScrollPosition="last-anchor">
        <MessageScroller>
          <MessageScrollerViewport aria-label="Conversation about order 4821">
            <MessageScrollerContent>
              {messages.map(({ id, from, text }) => (
                <MessageScrollerItem key={id} messageId={id} scrollAnchor={from === "user"}>
                  <Bubble
                    align={from === "user" ? "end" : "start"}
                    variant={from === "user" ? "default" : "secondary"}
                  >
                    <BubbleContent className="whitespace-pre-wrap">
                      <span className="sr-only">{from === "user" ? "You: " : "Support: "}</span>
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
    </Card>
  );
}
