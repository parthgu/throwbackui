"use client";

import * as React from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { toggleVariants } from "@/registry/throwbackui/ui/toggle";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

type ToggleGroupStyle = VariantProps<typeof toggleVariants> & { spacing?: number };

const ToggleGroupContext = React.createContext<ToggleGroupStyle>({ spacing: 2 });

/** Give it an `aria-label` that says what the items change. */
function ToggleGroup<Value extends string = string>({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  style,
  children,
  ...props
}: Omit<ToggleGroupPrimitive.Props<Value>, "className" | "defaultValue"> &
  VariantProps<typeof toggleVariants> & {
    className?: string;
    /** The items that are on at first, when uncontrolled. */
    defaultValue?: readonly NoInfer<Value>[];
    /** The gap between items, in steps of 4 px. 0 joins them together. */
    spacing?: number;
  }) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      orientation={orientation}
      style={(state) => ({
        "--tb-gap": spacing,
        ...(typeof style === "function" ? style(state) : style),
      })}
      className={cn(
        "group/toggle-group isolate flex w-fit max-w-full items-center gap-[calc(var(--spacing)*var(--tb-gap))] data-disabled:opacity-50 data-[orientation=horizontal]:not-data-[spacing=0]:flex-wrap data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className,
      )}
      {...props}
    >
      <ToggleGroupContext value={{ variant, size, spacing }}>{children}</ToggleGroupContext>
    </ToggleGroupPrimitive>
  );
}

function ToggleGroupItem<Value extends string>({
  className,
  variant = "default",
  size = "default",
  ...props
}: Omit<TogglePrimitive.Props<Value>, "className"> &
  VariantProps<typeof toggleVariants> & { className?: string }) {
  const group = React.use(ToggleGroupContext);

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={group.variant || variant}
      data-size={group.size || size}
      data-spacing={group.spacing}
      className={cn(
        toggleVariants({ variant: group.variant || variant, size: group.size || size }),
        "group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:not-first:-ms-px group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:not-first:rounded-s-none group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:not-last:rounded-e-none",
        "group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:rounded-(--tb-radius-tile) group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:not-first:-mt-px group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:not-first:rounded-t-none group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:not-last:rounded-b-none",
        className,
      )}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
