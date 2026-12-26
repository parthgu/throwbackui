"use client";

import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@throwbackui/react/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@throwbackui/react/select";
import { Toggle } from "@throwbackui/react/toggle";
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@throwbackui/react/toolbar";
import { ChevronDownIcon, PinIcon } from "lucide-react";

const styles = [
  { value: "body", label: "Body" },
  { value: "heading", label: "Heading" },
  { value: "quote", label: "Quote" },
];

export default function ToolbarMenu() {
  const [added, setAdded] = useState("");

  return (
    <div className="flex flex-col items-start gap-3">
      <Toolbar aria-label="Note">
        <Select items={styles} defaultValue="body">
          <ToolbarButton
            render={<SelectTrigger size="sm" className="w-28 rounded-[16px]" />}
            aria-label="Paragraph style"
          >
            <SelectValue />
          </ToolbarButton>
          <SelectContent>
            {styles.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <DropdownMenu>
          <DropdownMenuTrigger render={<ToolbarButton />}>
            Insert
            <ChevronDownIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {["Table", "Picture", "Divider"].map((name) => (
              <DropdownMenuItem key={name} onClick={() => setAdded(name)}>
                {name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <ToolbarSeparator />
        <ToolbarButton render={<Toggle size="sm" />} aria-label="Pin the note">
          <PinIcon />
        </ToolbarButton>
      </Toolbar>
      <p role="status" className="min-h-5 px-3 text-sm text-tb-ink-muted">
        {added && `Added: ${added}`}
      </p>
    </div>
  );
}
