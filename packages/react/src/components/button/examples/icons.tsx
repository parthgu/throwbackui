import { Button } from "@throwbackui/react/button";
import { ArrowRightIcon, PlusIcon } from "lucide-react";

export default function ButtonIcons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary">
        Next
        <ArrowRightIcon />
      </Button>
      <Button variant="secondary" size="icon" aria-label="Add a project">
        <PlusIcon />
      </Button>
    </div>
  );
}
