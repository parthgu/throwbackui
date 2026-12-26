import { Bubble, BubbleContent } from "@throwbackui/react/bubble";

export default function BubbleLongText() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Bubble align="end">
        <BubbleContent>
          Is this the right form?{" "}
          <a href="https://example.com/forms">
            example.com/forms/2026/travel/request-for-a-refund-of-train-tickets
          </a>
        </BubbleContent>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent className="space-y-2">
          <p>Almost. That one is for trips you have already taken.</p>
          <p>
            For next month, fill in the <a href="https://example.com/travel">travel request</a>{" "}
            first. Your manager gets an email, and you can book as soon as they say yes.
          </p>
        </BubbleContent>
      </Bubble>
    </div>
  );
}
