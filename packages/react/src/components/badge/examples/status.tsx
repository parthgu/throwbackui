import { Badge } from "@throwbackui/react/badge";
import { Spinner } from "@throwbackui/react/spinner";
import { CheckIcon, TriangleAlertIcon } from "lucide-react";

export default function BadgeStatus() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>
        <CheckIcon aria-hidden="true" data-icon="inline-start" />
        Paid
      </Badge>
      <Badge variant="secondary">
        <Spinner aria-hidden="true" data-icon="inline-start" />
        Checking
      </Badge>
      <Badge variant="destructive">
        <TriangleAlertIcon aria-hidden="true" data-icon="inline-start" />
        Card declined
      </Badge>
      <Badge variant="outline">
        <span aria-hidden="true" className="size-2 rounded-full bg-tb-link forced-colors:bg-[CanvasText]" />
        Online
      </Badge>
      <Badge variant="outline">
        <span aria-hidden="true" className="size-2 rounded-full border-[1.5px] border-tb-edge-strong" />
        Away
      </Badge>
    </div>
  );
}
