import type * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-(--tb-radius-field) border border-tb-edge-strong bg-tb-surface px-3.5 text-base tracking-(--tb-tracking) text-tb-ink transition-[border-color] duration-120 placeholder:text-tb-ink-muted placeholder:opacity-100 focus-visible:border-tb-ring focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-tb-ring file:h-full file:border-0 file:bg-transparent file:pe-2 file:font-medium disabled:cursor-not-allowed disabled:bg-tb-disabled disabled:text-tb-ink-muted aria-invalid:border-tb-danger aria-invalid:ring-1 aria-invalid:ring-tb-danger aria-invalid:focus-visible:outline-tb-danger motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
