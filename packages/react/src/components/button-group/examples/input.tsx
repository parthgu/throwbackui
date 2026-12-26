import { Button } from "@throwbackui/react/button";
import { ButtonGroup, ButtonGroupText } from "@throwbackui/react/button-group";
import { Input } from "@throwbackui/react/input";
import { CopyIcon } from "lucide-react";

export default function ButtonGroupInput() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <ButtonGroup aria-label="Newsletter" className="w-full">
        <Input type="email" aria-label="Email" placeholder="you@example.com" />
        <Button>Subscribe</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Your page" className="w-full">
        <ButtonGroupText>https://</ButtonGroupText>
        <Input aria-label="Web address" defaultValue="example.com/ada" />
        <Button variant="secondary" size="icon" aria-label="Copy the address">
          <CopyIcon />
        </Button>
      </ButtonGroup>
    </div>
  );
}
