"use client";

import { useSyncExternalStore } from "react";
import { ToggleGroup, ToggleGroupItem } from "@throwbackui/react/toggle-group";
import { manager } from "./choices";

/** Switches every command on the site. */
export function ManagerSwitch() {
  const choice = useSyncExternalStore(manager.subscribe, manager.current, manager.initial);
  return (
    <ToggleGroup
      aria-label="Package manager"
      size="sm"
      spacing={0.5}
      value={[choice]}
      // One is always chosen, so pressing it again does nothing.
      onValueChange={([next]) => next && manager.choose(next)}
    >
      {manager.options.map((name) => (
        // Gray, because a page can have several of these.
        <ToggleGroupItem
          key={name}
          value={name}
          className="data-pressed:border-tb-edge data-pressed:bg-tb-track data-pressed:text-tb-ink data-pressed:shadow-none data-pressed:hover:bg-tb-track"
        >
          {name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
