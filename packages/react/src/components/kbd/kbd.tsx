import type * as React from "react";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/** One key. */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5.5 align-[1.5px] w-fit min-w-5.5 shrink-0 items-center justify-center gap-1 rounded-[6px] border border-b-2 border-tb-edge bg-tb-surface px-1.5 [font-family:inherit] text-xs leading-none font-medium tracking-(--tb-tracking) whitespace-nowrap text-tb-ink-muted select-none [&_svg:not([class*='size-'])]:size-3",
        // On a button it takes the color of the label.
        "in-data-[slot=button]:border in-data-[slot=button]:border-current in-data-[slot=button]:bg-transparent in-data-[slot=button]:text-inherit",
        className,
      )}
      {...props}
    />
  );
}

/** Keys that are pressed together or one after the other. */
function KbdGroup({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1 align-[1.5px] [font-family:inherit]", className)}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
