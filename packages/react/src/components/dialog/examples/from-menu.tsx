"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@throwbackui/react/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@throwbackui/react/dropdown-menu";
import { CopyIcon, InfoIcon } from "lucide-react";

export default function DialogFromMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="secondary" />}>File</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>
            <CopyIcon />
            Make a copy
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setOpen(true)}>
            <InfoIcon />
            Details…
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Next to the menu, not inside it, so it stays when the menu closes. */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Budget 2027</DialogTitle>
            <DialogDescription>
              A spreadsheet of 48 KB. Mira Santos changed it yesterday at 16:20.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter showCloseButton />
        </DialogContent>
      </Dialog>
    </>
  );
}
