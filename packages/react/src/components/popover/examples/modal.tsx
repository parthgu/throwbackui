"use client";

import { Button } from "@throwbackui/react/button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@throwbackui/react/popover";

export default function PopoverModal() {
  return (
    <Popover modal>
      <PopoverTrigger render={<Button variant="secondary" />}>Share</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Share this album</PopoverTitle>
          <PopoverDescription>Anyone with the link can see the 48 photos.</PopoverDescription>
        </PopoverHeader>
        <div className="flex flex-wrap justify-end gap-2">
          <PopoverClose render={<Button variant="secondary" size="sm" />}>Cancel</PopoverClose>
          <PopoverClose render={<Button size="sm" />}>Create link</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  );
}
