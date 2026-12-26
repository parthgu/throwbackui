import { Badge } from "@throwbackui/react/badge";
import { Button } from "@throwbackui/react/button";
import { Spinner } from "@throwbackui/react/spinner";

export default function SpinnerInComponents() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button loading>Saving</Button>
      <Button variant="secondary" size="sm" loading>
        Uploading
      </Button>
      <Badge variant="secondary">
        <Spinner aria-hidden="true" data-icon="inline-start" />
        Syncing
      </Badge>
    </div>
  );
}
