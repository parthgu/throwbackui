"use client";

import { ToggleGroup, ToggleGroupItem } from "@throwbackui/react/toggle-group";
import { BikeIcon, BusIcon, CarIcon } from "lucide-react";

export default function ToggleGroupVertical() {
  return (
    <ToggleGroup
      multiple
      orientation="vertical"
      variant="outline"
      spacing={0}
      defaultValue={["bike"]}
      aria-label="Show on the map"
    >
      <ToggleGroupItem value="car" aria-label="Traffic">
        <CarIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="bus" aria-label="Bus stops">
        <BusIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="bike" aria-label="Bike lanes">
        <BikeIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
