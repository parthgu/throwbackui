"use client";

import { useState } from "react";
import {
  Confirmation,
  ConfirmationAccepted,
  ConfirmationAction,
  ConfirmationActions,
  ConfirmationDescription,
  ConfirmationRejected,
  ConfirmationRequest,
  ConfirmationTitle,
} from "@throwbackui/react/confirmation";

export default function ConfirmationDestructive() {
  const [approved, setApproved] = useState<boolean>();

  return (
    <Confirmation approval={{ approved }} className="max-w-md">
      <ConfirmationTitle>
        <ConfirmationRequest>Delete 38 old screenshots?</ConfirmationRequest>
        <ConfirmationAccepted>38 screenshots deleted</ConfirmationAccepted>
        <ConfirmationRejected>The screenshots were kept</ConfirmationRejected>
      </ConfirmationTitle>
      <ConfirmationRequest>
        <ConfirmationDescription>They are all from before 2025. You can't undo this.</ConfirmationDescription>
      </ConfirmationRequest>
      <ConfirmationActions>
        <ConfirmationAction variant="secondary" onClick={() => setApproved(false)}>
          Keep them
        </ConfirmationAction>
        <ConfirmationAction variant="destructive" onClick={() => setApproved(true)}>
          Delete
        </ConfirmationAction>
      </ConfirmationActions>
    </Confirmation>
  );
}
