import { Bubble, BubbleContent } from "@throwbackui/react/bubble";

export default function BubbleVariants() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Bubble align="end">
        <BubbleContent>Default, for your side</BubbleContent>
      </Bubble>
      <Bubble variant="tinted" align="end">
        <BubbleContent>Tinted, a flat blue</BubbleContent>
      </Bubble>
      <Bubble variant="destructive" align="end">
        <BubbleContent>Destructive, for a failed message</BubbleContent>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent>Secondary, for the reply</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>Muted, a flat gray</BubbleContent>
      </Bubble>
      <Bubble variant="outline">
        <BubbleContent>Outline, for a card or a quote</BubbleContent>
      </Bubble>
      <Bubble variant="ghost">
        <BubbleContent>Ghost has no frame and takes the full width, for long answers.</BubbleContent>
      </Bubble>
    </div>
  );
}
