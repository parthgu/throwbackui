"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@throwbackui/react/prompt-input";

const ideas = ["Plan a week of dinners", "Write a thank you note"];

export default function PromptInputControlled() {
  const [text, setText] = useState("");

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {ideas.map((idea) => (
          <Button key={idea} variant="outline" size="sm" onClick={() => setText(idea)}>
            {idea}
          </Button>
        ))}
      </div>
      <PromptInput value={text} onValueChange={setText}>
        <PromptInputTextarea aria-label="Message" placeholder="Write your own, or start from an idea" />
        <PromptInputFooter>
          <span className="px-3 text-sm text-tb-ink-muted">{text.length} characters</span>
          <PromptInputSubmit />
        </PromptInputFooter>
      </PromptInput>
    </div>
  );
}
