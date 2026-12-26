"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Button } from "@/registry/throwbackui/ui/button";
import { Input } from "@/registry/throwbackui/ui/input";
import { Textarea } from "@/registry/throwbackui/ui/textarea";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/** The box around everything. It has the border, the focus ring and the error state of a field. */
function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="input-group"
      className={cn(
        "group/input-group relative flex min-h-10 w-full min-w-0 items-center rounded-(--tb-radius-field) border border-tb-edge-strong bg-tb-surface text-base tracking-(--tb-tracking) text-tb-ink transition-[border-color] duration-120 motion-reduce:transition-none",
        "has-[>[data-align^=block]]:flex-col has-[>[data-align^=block]]:items-stretch has-[>[data-align=inline-end]]:[&>input]:pe-2 has-[>[data-align=inline-start]]:[&>input]:ps-2",
        "has-[[data-slot=input-group-control]:focus-visible]:z-10 has-[[data-slot=input-group-control]:focus-visible]:border-tb-ring has-[[data-slot=input-group-control]:focus-visible]:outline-2 has-[[data-slot=input-group-control]:focus-visible]:outline-offset-1 has-[[data-slot=input-group-control]:focus-visible]:outline-tb-ring",
        "has-[[data-slot=input-group-control][aria-invalid=true]]:border-tb-danger has-[[data-slot=input-group-control][aria-invalid=true]]:ring-1 has-[[data-slot=input-group-control][aria-invalid=true]]:ring-tb-danger has-[[data-slot=input-group-control][aria-invalid=true]:focus-visible]:border-tb-danger has-[[data-slot=input-group-control][aria-invalid=true]:focus-visible]:outline-tb-danger",
        "has-[[data-slot=input-group-control]:disabled]:bg-tb-disabled has-[[data-slot=input-group-control]:disabled]:text-tb-ink-muted",
        className,
      )}
      {...props}
    />
  );
}

const inputGroupAddonVariants = cva(
  "flex cursor-text items-center gap-2 text-tb-ink-muted select-none group-has-[[data-slot=input-group-control]:disabled]/input-group:cursor-not-allowed [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      /** Where it goes: before or after the text, or in a row of its own above or below it. */
      align: {
        "inline-start":
          "order-first shrink-0 ps-3.5 has-[>button:first-child]:ps-[5px] has-[>[data-size$=sm]:first-child]:ps-[3px]",
        "inline-end":
          "order-last shrink-0 pe-3.5 has-[>button:last-child]:pe-[5px] has-[>[data-size$=sm]:last-child]:pe-[3px]",
        "block-start":
          "order-first min-w-0 flex-wrap px-3.5 pt-2.5 has-[>button]:pt-[5px] has-[>button:first-child]:ps-[5px] has-[>button:last-child]:pe-[5px] [.border-b]:border-tb-line [.border-b]:pb-2.5 [.border-b]:has-[>button]:pb-[5px]",
        "block-end":
          "order-last min-w-0 flex-wrap px-3.5 pb-2.5 has-[>button]:pb-[5px] has-[>button:first-child]:ps-[5px] has-[>button:last-child]:pe-[5px] [.border-t]:border-tb-line [.border-t]:pt-2.5 [.border-t]:has-[>button]:pt-[5px]",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  },
);

/** Icons, text or buttons next to the input. Pressing an empty part of it focuses the input. */
function InputGroupAddon({
  className,
  align = "inline-start",
  onClick,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(event) => {
        onClick?.(event);
        const { currentTarget, defaultPrevented } = event;
        const target = event.target as HTMLElement;
        // React also sends clicks in a menu that opened from here.
        if (defaultPrevented || !currentTarget.contains(target)) return;
        if (target.closest("a, button, input, select, textarea, [role]") !== currentTarget) return;
        currentTarget.parentElement
          ?.querySelector<HTMLElement>("[data-slot=input-group-control]")
          ?.focus();
      }}
      {...props}
    />
  );
}

/** A Button in a size that fits inside the box. */
function InputGroupButton({
  className,
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size"> & {
  /** The height is 28 px for `xs` and 32 px for `sm`. The icon sizes are square. */
  size?: "xs" | "sm" | "icon-xs" | "icon-sm";
}) {
  return (
    <Button
      data-size={size}
      variant={variant}
      size={size}
      className={cn(
        // The corners share a center with the ones of the box, and the highlight follows them.
        "rounded-[calc(var(--tb-radius-field)-5px)] [--tb-elevation:0_0_transparent] before:inset-x-[3px] before:top-[2px] before:h-[0.78em] before:rounded-[calc(var(--tb-radius-field)-8px)]",
        className,
      )}
      {...props}
    />
  );
}

/** Text next to the input, such as a unit, a web address or a counter. */
function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="input-group-text"
      className={cn(
        "flex items-center gap-2 whitespace-nowrap [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

const control =
  "flex-1 rounded-none border-0 bg-transparent focus-visible:outline-none disabled:bg-transparent aria-invalid:ring-0";

function InputGroupInput({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <Input data-slot="input-group-control" className={cn(control, "h-9.5", className)} {...props} />
  );
}

/** Grows with its text. Put addons above or below it. */
function InputGroupTextarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(control, "resize-none", className)}
      {...props}
    />
  );
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
};
