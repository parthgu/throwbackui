import type * as React from "react";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/** A gray block. Give it the size and the corners of what it stands for. */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        // The border only shows in high contrast mode, where the background is gone.
        "animate-pulse rounded-[8px] border border-transparent bg-tb-line motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
