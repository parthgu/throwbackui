import type * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

function Textarea({ className, rows = 3, style, ...props }: React.ComponentProps<"textarea">) {
  return (
    <InputPrimitive
      data-slot="textarea"
      // Base UI types its text control as an input, but it handles a textarea as well.
      {...(props as InputPrimitive.Props)}
      render={<textarea rows={rows} />}
      // A box that grows with its text ignores `rows`, so the smallest height is worked out here.
      style={{ "--rows": rows, ...style } as React.CSSProperties}
      className={cn(
        "field-sizing-content min-h-[calc(var(--rows)*1lh+1rem)] w-full min-w-0 rounded-(--tb-radius-field) border border-tb-edge-strong bg-tb-surface px-3.5 py-[calc(0.5rem-1px)] text-base tracking-(--tb-tracking) text-tb-ink transition-[border-color] duration-120 placeholder:text-tb-ink-muted placeholder:opacity-100 focus-visible:border-tb-ring focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-tb-ring disabled:cursor-not-allowed disabled:bg-tb-disabled disabled:text-tb-ink-muted aria-invalid:border-tb-danger aria-invalid:ring-1 aria-invalid:ring-tb-danger aria-invalid:focus-visible:outline-tb-danger motion-reduce:transition-none",
        className,
      )}
    />
  );
}

export { Textarea };
