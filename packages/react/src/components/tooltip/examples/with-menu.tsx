"use client";

import { Button } from "@throwbackui/react/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@throwbackui/react/dropdown-menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@throwbackui/react/tooltip";
import { PlusIcon } from "lucide-react";

export default function TooltipWithMenu() {
  return (
    <TooltipProvider>
      <DropdownMenu>
        <Tooltip>
          <TooltipTrigger
            render={
              <DropdownMenuTrigger
                render={<Button variant="secondary" size="icon" aria-label="Add something" />}
              />
            }
          >
            <PlusIcon />
          </TooltipTrigger>
          <TooltipContent>Add something</TooltipContent>
        </Tooltip>
        <DropdownMenuContent>
          <DropdownMenuItem>New page</DropdownMenuItem>
          <DropdownMenuItem>New folder</DropdownMenuItem>
          <DropdownMenuItem>Upload a file</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </TooltipProvider>
  );
}
