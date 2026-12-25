"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@throwbackui/react/popover";

export default function PopoverBasic() {
  return (
    <Popover>
      <PopoverTrigger>Open</PopoverTrigger>
      <PopoverContent>Hello</PopoverContent>
    </Popover>
  );
}
