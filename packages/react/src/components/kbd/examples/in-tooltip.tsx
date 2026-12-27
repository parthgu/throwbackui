"use client";

import { Button } from "@throwbackui/react/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@throwbackui/react/input-group";
import { Kbd, KbdGroup } from "@throwbackui/react/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@throwbackui/react/tooltip";
import { PrinterIcon, SearchIcon } from "lucide-react";

export default function KbdInTooltip() {
  return (
    <div className="flex w-full max-w-sm items-center gap-2">
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput type="search" aria-label="Search orders" placeholder="Search orders" />
        <InputGroupAddon align="inline-end">
          <Kbd>/</Kbd>
        </InputGroupAddon>
      </InputGroup>
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label="Print" aria-keyshortcuts="Control+P" />}>
          <PrinterIcon />
        </TooltipTrigger>
        <TooltipContent>
          Print
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>P</Kbd>
          </KbdGroup>
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
