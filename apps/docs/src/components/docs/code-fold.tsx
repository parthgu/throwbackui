"use client";

import { useId, useState, type ReactNode } from "react";
import { Button } from "@throwbackui/react/button";

/** Shows the first lines of a long sample, with a button for the rest. */
export function CodeFold({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="relative">
      <div id={id} inert={!open} className={open ? undefined : "max-h-52 overflow-hidden"}>
        {children}
      </div>
      <div
        className={
          open
            ? "flex justify-center pb-4"
            : "absolute inset-x-0 bottom-0 flex justify-center bg-linear-to-t from-tb-surface from-35% to-transparent pt-16 pb-4"
        }
      >
        <Button
          variant="secondary"
          size="sm"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {open ? "Show less" : "Show all the code"}
        </Button>
      </div>
    </div>
  );
}
