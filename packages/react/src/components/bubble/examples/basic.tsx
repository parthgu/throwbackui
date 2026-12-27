import { Bubble, BubbleContent, BubbleGroup } from "@throwbackui/react/bubble";

export default function BubbleBasic() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Bubble align="end">
        <BubbleContent>
          <span className="sr-only">You: </span>
          Can I move my booking to Friday?
        </BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble variant="secondary">
          <BubbleContent>
            <span className="sr-only">Restaurant: </span>
            Yes, there are two tables left.
          </BubbleContent>
        </Bubble>
        <Bubble variant="secondary">
          <BubbleContent>Would you like the one at 7:00 or the one at 8:30?</BubbleContent>
        </Bubble>
      </BubbleGroup>
      <Bubble align="end">
        <BubbleContent>
          <span className="sr-only">You: </span>
          8:30, please
        </BubbleContent>
      </Bubble>
    </div>
  );
}
