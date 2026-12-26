import { Button } from "@throwbackui/react/button";
import { ButtonGroup } from "@throwbackui/react/button-group";
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon, RedoIcon, UndoIcon } from "lucide-react";

export default function ButtonGroupIcons() {
  return (
    <ButtonGroup aria-label="Editing">
      <ButtonGroup aria-label="History">
        <Button variant="outline" size="icon" aria-label="Undo">
          <UndoIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Redo">
          <RedoIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Move the picture">
        <Button variant="outline" size="icon" aria-label="Move left">
          <AlignLeftIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Move to the center">
          <AlignCenterIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Move right">
          <AlignRightIcon />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  );
}
