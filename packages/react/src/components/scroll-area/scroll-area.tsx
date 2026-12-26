"use client";

import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/** Give it a height. It includes the vertical scroll bar. */
function ScrollArea({
  className,
  children,
  ...props
}: Omit<ScrollAreaPrimitive.Root.Props, "className"> & { className?: string }) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative flex min-h-0 flex-col", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="min-h-0 w-full flex-1 overscroll-contain rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-tb-ring"
      >
        {/* Base UI makes this as wide as the longest line, and then nothing inside could be cut off. */}
        <ScrollAreaPrimitive.Content data-slot="scroll-area-content" style={{ minWidth: 0 }}>
          {children}
        </ScrollAreaPrimitive.Content>
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

/** ScrollArea already has a vertical one. Add a horizontal one inside it for wide content. */
function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: Omit<ScrollAreaPrimitive.Scrollbar.Props, "className"> & { className?: string }) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        // Keeps the ends clear of the round corners of a card.
        "[--corner:calc(var(--tb-radius-tile)/2)] z-10 flex touch-none p-[3px] select-none data-[orientation=horizontal]:mx-(--corner) data-[orientation=horizontal]:h-3.5 data-[orientation=horizontal]:flex-col data-[orientation=vertical]:my-(--corner) data-[orientation=vertical]:w-3.5",
        className,
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className="relative flex-1 rounded-(--tb-radius-control) border border-(--tb-silver-edge) bg-linear-to-b from-(--tb-silver-top) to-(--tb-silver-low) data-[orientation=vertical]:bg-linear-to-r forced-colors:bg-[ButtonText]"
      />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

export { ScrollArea, ScrollBar };
