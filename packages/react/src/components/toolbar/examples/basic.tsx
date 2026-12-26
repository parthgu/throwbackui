"use client";

import { ToggleGroup, ToggleGroupItem } from "@throwbackui/react/toggle-group";
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@throwbackui/react/toolbar";
import { BoldIcon, ItalicIcon, LinkIcon, Redo2Icon, UnderlineIcon, Undo2Icon } from "lucide-react";

export default function ToolbarBasic() {
  return (
    <Toolbar aria-label="Text formatting">
      <ToggleGroup multiple size="sm" spacing={1} defaultValue={["bold"]} aria-label="Text style">
        <ToggleGroupItem value="bold" aria-label="Bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <ItalicIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Underline">
          <UnderlineIcon />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToolbarSeparator />
      <ToolbarButton size="icon-sm" aria-label="Add a link">
        <LinkIcon />
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton size="icon-sm" aria-label="Undo">
        <Undo2Icon />
      </ToolbarButton>
      <ToolbarButton size="icon-sm" aria-label="Redo" disabled>
        <Redo2Icon />
      </ToolbarButton>
    </Toolbar>
  );
}
