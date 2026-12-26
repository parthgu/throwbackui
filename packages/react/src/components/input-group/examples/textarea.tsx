"use client";

import { useState } from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@throwbackui/react/input-group";
import { PaperclipIcon } from "lucide-react";

const limit = 280;

export default function InputGroupWithTextarea() {
  const [text, setText] = useState("");

  return (
    <InputGroup className="max-w-sm">
      <InputGroupTextarea
        aria-label="Comment"
        placeholder="Write a comment"
        maxLength={limit}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <InputGroupAddon align="block-end">
        <InputGroupButton size="icon-sm" aria-label="Attach a file">
          <PaperclipIcon />
        </InputGroupButton>
        <InputGroupText className="ms-auto text-sm tabular-nums">
          {limit - text.length} left
        </InputGroupText>
        <InputGroupButton size="sm" variant="default" disabled={!text.trim()} onClick={() => setText("")}>
          Comment
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
