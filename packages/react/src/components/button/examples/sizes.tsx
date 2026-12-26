import { Button } from "@throwbackui/react/button";
import { PlusIcon } from "lucide-react";

export default function ButtonSizes() {
  return (
    <div className="grid justify-items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="secondary" size="xs">
          Extra small
        </Button>
        <Button variant="secondary" size="sm">
          Small
        </Button>
        <Button variant="secondary">Default</Button>
        <Button variant="secondary" size="lg">
          Large
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="secondary" size="icon-xs" aria-label="Add, extra small">
          <PlusIcon />
        </Button>
        <Button variant="secondary" size="icon-sm" aria-label="Add, small">
          <PlusIcon />
        </Button>
        <Button variant="secondary" size="icon" aria-label="Add, default">
          <PlusIcon />
        </Button>
        <Button variant="secondary" size="icon-lg" aria-label="Add, large">
          <PlusIcon />
        </Button>
      </div>
    </div>
  );
}
