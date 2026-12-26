"use client";

import { ToggleGroup, ToggleGroupItem } from "@throwbackui/react/toggle-group";

export default function ToggleGroupDisabled() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <ToggleGroup disabled variant="outline" spacing={0} defaultValue={["email"]} aria-label="Send alerts by">
        <ToggleGroupItem value="email">Email</ToggleGroupItem>
        <ToggleGroupItem value="text">Text</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup multiple variant="outline" defaultValue={["photos"]} aria-label="Back up">
        <ToggleGroupItem value="photos">Photos</ToggleGroupItem>
        <ToggleGroupItem value="videos" disabled>
          Videos
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
