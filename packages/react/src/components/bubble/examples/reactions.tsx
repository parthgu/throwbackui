import { Bubble, BubbleContent, BubbleReactions } from "@throwbackui/react/bubble";

export default function BubbleReactionsExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Bubble variant="secondary">
        <BubbleContent>We got the keys! Come and see the new place on Sunday.</BubbleContent>
        <BubbleReactions role="img" aria-label="Reactions: 2 hearts and a party popper">
          <span>❤️ 2</span>
          <span>🎉</span>
        </BubbleReactions>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>I'll bring lunch</BubbleContent>
        <BubbleReactions role="img" aria-label="Reaction: thumbs up" align="start">
          👍
        </BubbleReactions>
      </Bubble>
    </div>
  );
}
