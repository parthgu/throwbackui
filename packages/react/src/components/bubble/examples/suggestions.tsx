"use client";

import { useState } from "react";
import { Bubble, BubbleContent, BubbleGroup } from "@throwbackui/react/bubble";

const questions = ["Where is my order?", "How do I return something?", "Can I talk to a person?"];

export default function BubbleSuggestions() {
  const [asked, setAsked] = useState<string[]>([]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div role="log" aria-label="Chat" className="flex flex-col gap-3">
        <Bubble variant="secondary">
          <BubbleContent>Hello! What can I help with?</BubbleContent>
        </Bubble>
        {asked.map((question, index) => (
          <Bubble key={index} align="end">
            <BubbleContent>{question}</BubbleContent>
          </Bubble>
        ))}
      </div>
      <BubbleGroup role="group" aria-label="Suggested questions">
        {questions.map((question) => (
          <Bubble key={question} variant="tinted" align="end">
            <BubbleContent
              render={<button type="button" onClick={() => setAsked([...asked, question])} />}
            >
              {question}
            </BubbleContent>
          </Bubble>
        ))}
      </BubbleGroup>
    </div>
  );
}
