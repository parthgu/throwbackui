"use client";

import { Button } from "@throwbackui/react/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@throwbackui/react/tooltip";
import { ArchiveIcon } from "lucide-react";

export default function TooltipBasic() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label="Archive" />}>
          <ArchiveIcon />
        </TooltipTrigger>
        <TooltipContent>Archive</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
