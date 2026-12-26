"use client";

import { Button } from "@throwbackui/react/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@throwbackui/react/tooltip";

const sides = [
  { side: "top", label: "Top" },
  { side: "right", label: "Right" },
  { side: "bottom", label: "Bottom" },
  { side: "left", label: "Left" },
] as const;

export default function TooltipSides() {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap justify-center gap-2">
        {sides.map(({ side, label }) => (
          <Tooltip key={side}>
            <TooltipTrigger render={<Button variant="outline" size="sm" />}>{label}</TooltipTrigger>
            <TooltipContent side={side}>Opens on this side if there is room</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
