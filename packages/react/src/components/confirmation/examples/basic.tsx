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

export default function ConfirmationBasic() {
  const [approved, setApproved] = useState<boolean>();

  return (
    <Confirmation approval={{ approved }} className="max-w-md">
      <ConfirmationTitle>
        <ConfirmationRequest>Send the invoice to Amara Osei?</ConfirmationRequest>
        <ConfirmationAccepted>You approved sending the invoice</ConfirmationAccepted>
        <ConfirmationRejected>You didn't allow sending the invoice</ConfirmationRejected>
      </ConfirmationTitle>
      <ConfirmationDescription>Invoice 1042 for €240, due on January 15.</ConfirmationDescription>
      <ConfirmationActions>
        <ConfirmationAction variant="secondary" onClick={() => setApproved(false)}>
          Don't send
        </ConfirmationAction>
        <ConfirmationAction onClick={() => setApproved(true)}>Send invoice</ConfirmationAction>
      </ConfirmationActions>
    </Confirmation>
  );
}
