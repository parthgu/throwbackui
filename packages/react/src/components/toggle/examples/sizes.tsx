import { Toggle } from "@throwbackui/react/toggle";
import { PinIcon } from "lucide-react";

const sizes = ["sm", "default", "lg"] as const;

export default function ToggleSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {sizes.map((size) => (
        <Toggle key={size} size={size} variant="outline" defaultPressed aria-label={`Pin, ${size}`}>
          <PinIcon />
        </Toggle>
      ))}
      {sizes.map((size) => (
        <Toggle key={size} size={size} variant="outline">
          Pin
        </Toggle>
      ))}
    </div>
  );
}
