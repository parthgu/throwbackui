"use client";

import { useEffect, useState } from "react";
import { Button } from "@throwbackui/react/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@throwbackui/react/command";
import { FileTextIcon, MoonIcon, SearchIcon, UserPlusIcon } from "lucide-react";

export default function CommandInDialog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((last) => !last);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        <SearchIcon />
        Search
        <kbd className="[font-family:inherit] text-sm">⌘K</kbd>
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search"
        description="Find a page or run a command."
      >
        <Command label="Search">
          <CommandInput placeholder="Search pages and commands" />
          <CommandList>
            <CommandGroup heading="Pages">
              <CommandItem onSelect={close}>
                <FileTextIcon />
                Getting started
              </CommandItem>
              <CommandItem onSelect={close}>
                <FileTextIcon />
                Billing and invoices
              </CommandItem>
              <CommandItem onSelect={close}>
                <FileTextIcon />
                Keyboard shortcuts
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Commands">
              <CommandItem onSelect={close}>
                <UserPlusIcon />
                Invite someone
              </CommandItem>
              <CommandItem onSelect={close} keywords={["theme", "night"]}>
                <MoonIcon />
                Switch to dark mode
              </CommandItem>
            </CommandGroup>
          </CommandList>
          <CommandEmpty>Nothing found. Try another word.</CommandEmpty>
        </Command>
      </CommandDialog>
    </>
  );
}
