"use client";

import { Button } from "@throwbackui/react/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@throwbackui/react/tooltip";
import { BoldIcon, ItalicIcon, LinkIcon, ListIcon } from "lucide-react";

const actions = [
  { label: "Bold", keys: "Ctrl B", icon: BoldIcon },
  { label: "Italic", keys: "Ctrl I", icon: ItalicIcon },
  { label: "Add a link", keys: "Ctrl K", icon: LinkIcon },
  { label: "Start a list", keys: "Ctrl L", icon: ListIcon },
];

export default function TooltipToolbar() {
  return (
    <TooltipProvider>
      <div className="flex gap-1">
        {actions.map(({ label, keys, icon: Icon }) => (
          <Tooltip key={label}>
            <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label={label} />}>
              <Icon />
            </TooltipTrigger>
            <TooltipContent>
              {label}
              <kbd className="font-sans text-tb-ink-muted">{keys}</kbd>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
