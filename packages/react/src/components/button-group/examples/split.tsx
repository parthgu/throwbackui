import { Button } from "@throwbackui/react/button";
import { ButtonGroup } from "@throwbackui/react/button-group";
import { ChevronDownIcon } from "lucide-react";

export default function ButtonGroupSplit() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup aria-label="Publish">
        <Button>Publish</Button>
        <Button size="icon" aria-label="More ways to publish">
          <ChevronDownIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Export">
        <Button variant="secondary">Export</Button>
        <Button variant="secondary" size="icon" aria-label="More ways to export">
          <ChevronDownIcon />
        </Button>
      </ButtonGroup>
    </div>
  );
}
