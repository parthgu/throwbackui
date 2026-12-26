import { Alert, AlertDescription, AlertTitle } from "@throwbackui/react/alert";
import { CircleAlertIcon } from "lucide-react";

export default function AlertDestructive() {
  return (
    <Alert variant="destructive" className="max-w-md">
      <CircleAlertIcon aria-hidden="true" />
      <AlertTitle>Your payment didn’t go through</AlertTitle>
      <AlertDescription>
        <p>The bank declined the card ending in 4021.</p>
        <p>
          Try again, or <a href="#cards">use another card</a>.
        </p>
      </AlertDescription>
    </Alert>
  );
}
