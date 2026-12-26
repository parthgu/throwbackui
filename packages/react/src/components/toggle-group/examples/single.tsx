"use client";

import { ToggleGroup, ToggleGroupItem } from "@throwbackui/react/toggle-group";
import { ThumbsDownIcon, ThumbsUpIcon } from "lucide-react";

export default function ToggleGroupSingle() {
  return (
    <ToggleGroup variant="outline" aria-label="Was this page helpful?">
      <ToggleGroupItem value="yes">
        <ThumbsUpIcon />
        Helpful
      </ToggleGroupItem>
      <ToggleGroupItem value="no">
        <ThumbsDownIcon />
        Not helpful
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
