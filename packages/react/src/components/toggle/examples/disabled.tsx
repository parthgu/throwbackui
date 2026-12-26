import { Toggle } from "@throwbackui/react/toggle";
import { LockIcon } from "lucide-react";

export default function ToggleDisabled() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle disabled variant="outline">
        <LockIcon />
        Lock
      </Toggle>
      <Toggle disabled variant="outline" defaultPressed>
        <LockIcon />
        Lock
      </Toggle>
    </div>
  );
}
