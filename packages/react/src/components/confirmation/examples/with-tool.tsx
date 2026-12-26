"use client";

import { useState } from "react";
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
  const state =
    approved === undefined ? "approval-requested" : approved ? "output-available" : "output-denied";

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Tool>
        <ToolHeader title="Book a table" state={state} />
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
            <ConfirmationAction variant="secondary" onClick={() => setApproved(false)}>
              Cancel
            </ConfirmationAction>
            <ConfirmationAction onClick={() => setApproved(true)}>Book table</ConfirmationAction>
          </ConfirmationActions>
        </Confirmation>
      ) : null}
    </div>
  );
}
