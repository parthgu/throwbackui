"use client";

import { useSyncExternalStore } from "react";
import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";
import { chooseInstall, currentInstall, onInstallChange, type Install } from "./install-choice";

/** Also switches the import path in every code sample on the site. */
export function InstallSwitch() {
  const choice = useSyncExternalStore(onInstallChange, currentInstall, () => "shadcn" as Install);
  return (
    <SegmentedControl aria-label="Install with" value={choice} onValueChange={chooseInstall} className="w-56">
      <SegmentedControlItem value="shadcn">shadcn</SegmentedControlItem>
      <SegmentedControlItem value="npm">npm</SegmentedControlItem>
    </SegmentedControl>
  );
}
