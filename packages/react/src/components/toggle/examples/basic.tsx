import { Toggle } from "@throwbackui/react/toggle";
import { BoldIcon } from "lucide-react";

export default function ToggleBasic() {
  return (
    <Toggle defaultPressed aria-label="Bold">
      <BoldIcon />
    </Toggle>
  );
}
