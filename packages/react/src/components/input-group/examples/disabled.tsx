import { InputGroup, InputGroupAddon, InputGroupInput } from "@throwbackui/react/input-group";
import { MailIcon } from "lucide-react";

export default function InputGroupDisabled() {
  return (
    <InputGroup className="max-w-xs">
      <InputGroupAddon>
        <MailIcon />
      </InputGroupAddon>
      <InputGroupInput disabled aria-label="Email" defaultValue="ada@example.com" />
    </InputGroup>
  );
}
