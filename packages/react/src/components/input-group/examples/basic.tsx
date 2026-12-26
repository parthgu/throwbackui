import { InputGroup, InputGroupAddon, InputGroupInput } from "@throwbackui/react/input-group";
import { SearchIcon } from "lucide-react";

export default function InputGroupBasic() {
  return (
    <InputGroup className="max-w-xs">
      <InputGroupInput type="search" aria-label="Search orders" placeholder="Search orders" />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">24 orders</InputGroupAddon>
    </InputGroup>
  );
}
