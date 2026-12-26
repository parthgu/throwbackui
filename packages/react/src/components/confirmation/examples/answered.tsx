import {
  Confirmation,
  ConfirmationAccepted,
  ConfirmationDescription,
  ConfirmationRejected,
  ConfirmationTitle,
} from "@throwbackui/react/confirmation";

const requests = [
  { id: "calendar", approved: true, reason: "Allowed by you at 10:24" },
  { id: "contacts", approved: false, reason: "Denied by you at 10:25" },
];

export default function ConfirmationAnswered() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {requests.map((approval) => (
        <Confirmation key={approval.id} approval={approval}>
          <ConfirmationTitle>
            <ConfirmationAccepted>The assistant can read your calendar</ConfirmationAccepted>
            <ConfirmationRejected>The assistant can't read your contacts</ConfirmationRejected>
          </ConfirmationTitle>
          <ConfirmationDescription>{approval.reason}</ConfirmationDescription>
        </Confirmation>
      ))}
    </div>
  );
}
