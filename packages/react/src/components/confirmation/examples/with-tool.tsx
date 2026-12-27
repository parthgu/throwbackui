"use client";

import { useRef, useState } from "react";
import {
  Confirmation,
  ConfirmationAction,
  ConfirmationActions,
  ConfirmationDescription,
  ConfirmationTitle,
} from "@throwbackui/react/confirmation";
import { Tool, ToolContent, ToolHeader, ToolInput } from "@throwbackui/react/tool";

export default function ConfirmationWithTool() {
  const [approved, setApproved] = useState<boolean>();
  const header = useRef<HTMLButtonElement>(null);
  const state =
    approved === undefined ? "approval-requested" : approved ? "output-available" : "output-denied";

  function answer(next: boolean) {
    setApproved(next);
    // The buttons disappear, and the header shows the answer.
    header.current!.focus();
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Tool>
        <ToolHeader ref={header} title="Book a table" state={state} />
        <ToolContent>
          <ToolInput input={{ restaurant: "Taberna do Mar", people: 4, time: "19:30" }} />
        </ToolContent>
      </Tool>
      {approved === undefined ? (
        <Confirmation approval={{}}>
          <ConfirmationTitle>Book a table for four at 19:30?</ConfirmationTitle>
          <ConfirmationDescription>
            Taberna do Mar charges €20 per person if nobody comes.
          </ConfirmationDescription>
          <ConfirmationActions>
            <ConfirmationAction variant="secondary" onClick={() => answer(false)}>
              Cancel
            </ConfirmationAction>
            <ConfirmationAction onClick={() => answer(true)}>Book table</ConfirmationAction>
          </ConfirmationActions>
        </Confirmation>
      ) : null}
    </div>
  );
}
