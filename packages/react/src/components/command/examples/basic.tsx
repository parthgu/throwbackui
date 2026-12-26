"use client";

import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@throwbackui/react/command";
import { CalendarPlusIcon, FilePlusIcon, SettingsIcon, UserIcon, UsersIcon } from "lucide-react";

export default function CommandBasic() {
  const [last, setLast] = useState("");

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Command label="Commands">
        <CommandInput placeholder="Search for a command" />
        <CommandList>
          <CommandGroup heading="Create">
            <CommandItem onSelect={setLast}>
              <FilePlusIcon />
              New document
              <CommandShortcut>⌘N</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={setLast} keywords={["meeting", "calendar"]}>
              <CalendarPlusIcon />
              New event
              <CommandShortcut>⌘E</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Go to">
            <CommandItem onSelect={setLast}>
              <UserIcon />
              Profile
            </CommandItem>
            <CommandItem onSelect={setLast} keywords={["members", "people"]}>
              <UsersIcon />
              Team
            </CommandItem>
            <CommandItem onSelect={setLast} keywords={["preferences"]}>
              <SettingsIcon />
              Settings
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandEmpty>No commands found.</CommandEmpty>
      </Command>
      <p role="status" className="min-h-5 text-sm text-tb-ink-muted">
        {last ? `You chose ${last}.` : null}
      </p>
    </div>
  );
}
