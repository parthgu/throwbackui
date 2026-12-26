import { Toggle } from "@throwbackui/react/toggle";
import { BellIcon, StarIcon } from "lucide-react";

export default function ToggleOutline() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline">
        <StarIcon />
        Favorite
      </Toggle>
      <Toggle variant="outline" defaultPressed>
        <BellIcon />
        Notify me
      </Toggle>
    </div>
  );
}
