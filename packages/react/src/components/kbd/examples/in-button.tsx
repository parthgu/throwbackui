import { Button } from "@throwbackui/react/button";
import { Kbd } from "@throwbackui/react/kbd";

export default function KbdInButton() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>
        Send{" "}
        <Kbd>
          <span aria-hidden="true">↵</span>
          <span className="sr-only">Enter</span>
        </Kbd>
      </Button>
      <Button variant="secondary">
        Cancel <Kbd>Esc</Kbd>
      </Button>
    </div>
  );
}
