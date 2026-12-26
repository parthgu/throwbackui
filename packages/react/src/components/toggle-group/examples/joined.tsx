"use client";

import { ToggleGroup, ToggleGroupItem } from "@throwbackui/react/toggle-group";

export default function ToggleGroupJoined() {
  return (
    <ToggleGroup
      multiple
      variant="outline"
      spacing={0}
      defaultValue={["tue", "wed", "fri"]}
      aria-label="Repeat on"
    >
      <ToggleGroupItem value="mon">Mon</ToggleGroupItem>
      <ToggleGroupItem value="tue">Tue</ToggleGroupItem>
      <ToggleGroupItem value="wed">Wed</ToggleGroupItem>
      <ToggleGroupItem value="thu">Thu</ToggleGroupItem>
      <ToggleGroupItem value="fri">Fri</ToggleGroupItem>
    </ToggleGroup>
  );
}
