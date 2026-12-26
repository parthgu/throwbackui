import { Alert, AlertAction, AlertDescription, AlertTitle } from "@throwbackui/react/alert";
import { Button } from "@throwbackui/react/button";
import { HardDriveIcon } from "lucide-react";

export default function AlertWithAction() {
  return (
    <Alert className="max-w-lg">
      <HardDriveIcon aria-hidden="true" />
      <AlertTitle>Your storage is almost full</AlertTitle>
      <AlertDescription>You have used 14.2 of 15 GB.</AlertDescription>
      <AlertAction>
        <Button variant="secondary" size="sm">
          See files
        </Button>
      </AlertAction>
    </Alert>
  );
}
