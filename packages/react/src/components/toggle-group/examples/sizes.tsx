"use client";

import { ToggleGroup, ToggleGroupItem } from "@throwbackui/react/toggle-group";
import { GridIcon, MapIcon, RulerIcon } from "lucide-react";

export default function ToggleGroupSizes() {
  return (
    <div className="flex flex-col items-center gap-4">
      {(["sm", "default", "lg"] as const).map((size) => (
        <ToggleGroup
          key={size}
          multiple
          size={size}
          variant="outline"
          spacing={0}
          defaultValue={["grid"]}
          aria-label={`Show on the canvas, ${size}`}
        >
          <ToggleGroupItem value="grid" aria-label="Grid">
            <GridIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="rulers" aria-label="Rulers">
            <RulerIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="map" aria-label="Map">
            <MapIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      ))}
    </div>
  );
}
