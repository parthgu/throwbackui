"use client";

import { useRef, useState } from "react";
import { Button } from "@throwbackui/react/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@throwbackui/react/context-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@throwbackui/react/dropdown-menu";
import { EllipsisIcon, FileTextIcon, PinIcon, Trash2Icon } from "lucide-react";

export default function ContextMenuList() {
  const [files, setFiles] = useState(["Budget 2027", "Floor plan", "Meeting notes"]);
  const [pinned, setPinned] = useState("Floor plan");
  const list = useRef<HTMLUListElement>(null);

  function remove(file: string) {
    const index = files.indexOf(file);
    setFiles(files.filter((other) => other !== file));
    // The button that opened the menu is gone, so focus moves to the one of the next file.
    setTimeout(() => {
      const buttons = [...list.current!.querySelectorAll("button")];
      (buttons[index] ?? buttons.at(-1) ?? list.current!).focus();
    });
  }

  return (
    <ul
      ref={list}
      tabIndex={-1}
      className="w-full max-w-sm divide-y divide-tb-line overflow-hidden rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface"
    >
      {files.map((file) => {
        // Both menus have the same items.
        const actions = [
          {
            label: pinned === file ? "Unpin" : "Pin",
            icon: <PinIcon />,
            onClick: () => setPinned(pinned === file ? "" : file),
          },
          {
            label: "Delete",
            icon: <Trash2Icon />,
            variant: "destructive" as const,
            onClick: () => remove(file),
          },
        ];
        return (
          <li key={file}>
            <ContextMenu>
              <ContextMenuTrigger className="flex items-center gap-3 py-2 ps-4 pe-2 data-popup-open:bg-tb-track">
                <FileTextIcon className="size-4 shrink-0 text-tb-ink-muted" />
                <span className="min-w-0 flex-1 truncate">{file}</span>
                {pinned === file ? (
                  <PinIcon role="img" aria-label="Pinned" className="size-4 text-tb-ink-muted" />
                ) : null}
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button size="icon-sm" variant="ghost" aria-label={`Actions for ${file}`} />
                    }
                  >
                    <EllipsisIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {actions.map(({ label, icon, ...action }) => (
                      <DropdownMenuItem key={label} {...action}>
                        {icon}
                        {label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </ContextMenuTrigger>
              <ContextMenuContent>
                {actions.map(({ label, icon, ...action }) => (
                  <ContextMenuItem key={label} {...action}>
                    {icon}
                    {label}
                  </ContextMenuItem>
                ))}
              </ContextMenuContent>
            </ContextMenu>
          </li>
        );
      })}
    </ul>
  );
}
