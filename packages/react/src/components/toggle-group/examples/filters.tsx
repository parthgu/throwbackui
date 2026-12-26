"use client";

import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@throwbackui/react/toggle-group";

const places = [
  { name: "Corner Cafe", has: ["wifi", "outside"] },
  { name: "Mill Bakery", has: ["outside", "dogs"] },
  { name: "Station Books", has: ["wifi", "quiet"] },
  { name: "Park Kiosk", has: ["outside", "dogs"] },
];

export default function ToggleGroupFilters() {
  const [wanted, setWanted] = useState(["outside"]);
  const found = places.filter(({ has }) => wanted.every((one) => has.includes(one)));

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <ToggleGroup
        multiple
        variant="outline"
        size="sm"
        value={wanted}
        onValueChange={setWanted}
        aria-label="Show places with"
      >
        <ToggleGroupItem value="outside">Outside seats</ToggleGroupItem>
        <ToggleGroupItem value="wifi">Wi-Fi</ToggleGroupItem>
        <ToggleGroupItem value="dogs">Dogs welcome</ToggleGroupItem>
        <ToggleGroupItem value="quiet">Quiet room</ToggleGroupItem>
      </ToggleGroup>
      <p role="status" className="text-sm text-tb-ink-muted">
        {found.length ? found.map(({ name }) => name).join(", ") : "No places have all of these."}
      </p>
    </div>
  );
}
