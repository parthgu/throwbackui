"use client";

import { useSyncExternalStore } from "react";
import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";
import { install } from "./choices";

/** Also switches the import path in every code sample on the site. */
export function InstallSwitch() {
  const choice = useSyncExternalStore(install.subscribe, install.current, install.initial);
  return (
    <SegmentedControl aria-label="Install with" value={choice} onValueChange={install.choose} className="w-64">
      <SegmentedControlItem value="shadcn">shadcn</SegmentedControlItem>
      <SegmentedControlItem value="npm">npm package</SegmentedControlItem>
    </SegmentedControl>
  );
}
