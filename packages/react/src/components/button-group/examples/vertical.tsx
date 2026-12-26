import { Button } from "@throwbackui/react/button";
import { ButtonGroup } from "@throwbackui/react/button-group";
import { LocateIcon, MinusIcon, PlusIcon } from "lucide-react";

export default function ButtonGroupVertical() {
  return (
    <div className="flex items-start gap-6">
      <ButtonGroup orientation="vertical" aria-label="Map view">
        <Button variant="secondary" size="icon" aria-label="Zoom in">
          <PlusIcon />
        </Button>
        <Button variant="secondary" size="icon" aria-label="Zoom out">
          <MinusIcon />
        </Button>
        <Button variant="secondary" size="icon" aria-label="Show where I am">
          <LocateIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical" aria-label="Photo actions">
        <Button variant="outline">Rename</Button>
        <Button variant="outline">Duplicate</Button>
        <Button variant="outline">Move to an album</Button>
      </ButtonGroup>
    </div>
  );
}
