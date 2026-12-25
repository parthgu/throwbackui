"use client";

import { Bubble, BubbleContent } from "@throwbackui/react/bubble";

export default function BubbleBasic() {
  return (
    <Bubble align="end">
      <BubbleContent>Is it done yet?</BubbleContent>
    </Bubble>
  );
}
