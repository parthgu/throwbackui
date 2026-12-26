import { Alert, AlertDescription, AlertTitle } from "@throwbackui/react/alert";
import { InfoIcon } from "lucide-react";

export default function AlertBasic() {
  return (
    <Alert className="max-w-md">
      <InfoIcon aria-hidden="true" />
      <AlertTitle>Maintenance on Sunday</AlertTitle>
      <AlertDescription>
        Uploads are paused from 02:00 to 04:00. Everything else keeps working.
      </AlertDescription>
    </Alert>
  );
}
