"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@throwbackui/react/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@throwbackui/react/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@throwbackui/react/popover";

export default function DialogPopupsInside() {
  const [access, setAccess] = useState("Can view");

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Share</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share this folder</DialogTitle>
        </DialogHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span>Anyone with the link</span>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
              {access}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuRadioGroup value={access} onValueChange={setAccess}>
                <DropdownMenuRadioItem value="Can view">Can view</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="Can comment">Can comment</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="Can edit">Can edit</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Popover>
          <PopoverTrigger render={<Button variant="link" size="sm" className="-ms-3.5 self-start" />}>
            Who can open the link?
          </PopoverTrigger>
          <PopoverContent align="start">
            <PopoverTitle>No account needed</PopoverTitle>
            <PopoverDescription>
              The link works for everyone who has it, until you turn it off.
            </PopoverDescription>
          </PopoverContent>
        </Popover>
        <DialogFooter>
          <DialogClose render={<Button />}>Done</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
