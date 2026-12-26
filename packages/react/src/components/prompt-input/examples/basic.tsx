"use client";

import { useState } from "react";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@throwbackui/react/prompt-input";

export default function PromptInputBasic() {
  const [sent, setSent] = useState("");

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <PromptInput onSubmit={(text) => setSent(text)}>
        <PromptInputTextarea aria-label="Message" placeholder="Ask about your orders" />
        <PromptInputFooter>
          <PromptInputSubmit />
        </PromptInputFooter>
      </PromptInput>
      <p role="status" className="min-h-5 px-3 text-sm wrap-anywhere text-tb-ink-muted">
        {sent && `Sent: ${sent}`}
      </p>
    </div>
  );
}
