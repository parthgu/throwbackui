import { Button } from "@throwbackui/react/button";
import { ButtonGroup } from "@throwbackui/react/button-group";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

export default function ButtonGroupSizes() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ButtonGroup aria-label="Day">
        <Button variant="secondary" size="icon-sm" aria-label="Previous day">
          <ChevronLeftIcon />
        </Button>
        <Button variant="secondary" size="sm">
          Today
        </Button>
        <Button variant="secondary" size="icon-sm" aria-label="Next day">
          <ChevronRightIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Month">
        <Button variant="secondary" size="icon-lg" aria-label="Previous month">
          <ChevronLeftIcon />
        </Button>
        <Button variant="secondary" size="lg">
          This month
        </Button>
        <Button variant="secondary" size="icon-lg" aria-label="Next month">
          <ChevronRightIcon />
        </Button>
      </ButtonGroup>
    </div>
  );
}
