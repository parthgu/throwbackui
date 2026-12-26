"use client";

import { ToggleGroup, ToggleGroupItem } from "@throwbackui/react/toggle-group";
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@throwbackui/react/toolbar";
import { CircleIcon, MousePointer2Icon, SquareIcon, ZoomInIcon, ZoomOutIcon } from "lucide-react";

export default function ToolbarVertical() {
  return (
    <Toolbar orientation="vertical" aria-label="Drawing">
      <ToggleGroup
        orientation="vertical"
        size="sm"
        spacing={1}
        defaultValue={["select"]}
        aria-label="Tool"
      >
        <ToggleGroupItem value="select" aria-label="Select">
          <MousePointer2Icon />
        </ToggleGroupItem>
        <ToggleGroupItem value="rectangle" aria-label="Rectangle">
          <SquareIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="ellipse" aria-label="Ellipse">
          <CircleIcon />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToolbarSeparator />
      <ToolbarButton size="icon-sm" aria-label="Zoom in">
        <ZoomInIcon />
      </ToolbarButton>
      <ToolbarButton size="icon-sm" aria-label="Zoom out">
        <ZoomOutIcon />
      </ToolbarButton>
    </Toolbar>
  );
}
