"use client";

import * as React from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

// Pressed looks pushed in: a dark edge, shade under the top edge and a pale blue fill. The edge
// and the shade say it without color.
const toggleVariants = cva(
  "relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center rounded-(--tb-radius-control) border font-medium tracking-(--tb-tracking) whitespace-nowrap text-tb-ink-muted select-none transition-opacity duration-120 hover:bg-tb-track hover:text-tb-ink focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring active:bg-tb-line data-disabled:cursor-default data-disabled:pointer-events-none not-group-data-disabled/toggle-group:data-disabled:opacity-50 data-pressed:z-1 data-pressed:border-(--tb-gel-edge) data-pressed:bg-tb-soft data-pressed:text-(--tb-gel-ink) data-pressed:shadow-[inset_0_2px_4px_var(--tb-gel-shade),0_1px_0_var(--tb-lip)] data-pressed:hover:bg-tb-soft-hover data-pressed:focus-visible:z-10 motion-reduce:transition-none forced-colors:data-pressed:border-[CanvasText] forced-colors:data-pressed:bg-[Highlight] forced-colors:data-pressed:text-[HighlightText] forced-colors:data-pressed:forced-color-adjust-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      /** Default has no edge until it is pressed. Outline always has one. */
      variant: {
        default: "border-transparent",
        outline: "border-tb-edge",
      },
      // The icon reaches into the padding, so an item with only an icon is square.
      /** The same heights as Button. An item with only an icon is square. */
      size: {
        default: "h-10 min-w-10 gap-2.5 px-3.5 text-base [&>svg]:-mx-[3px]",
        sm: "h-8 min-w-8 gap-2 px-2.5 text-sm [&>svg]:-mx-0.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 min-w-12 gap-3.5 px-5 text-lg [&>svg]:-mx-[7px] [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ToggleGroupStyle = VariantProps<typeof toggleVariants> & { spacing?: number };

const ToggleGroupContext = React.createContext<ToggleGroupStyle>({ spacing: 2 });

/** Give it an `aria-label` that says what the items change. */
function ToggleGroup<Value extends string>({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  style,
  children,
  ...props
}: Omit<ToggleGroupPrimitive.Props<Value>, "className"> &
  VariantProps<typeof toggleVariants> & {
    className?: string;
    /** The gap between items, in steps of 4 px. With 0 they join into one shape. */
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
