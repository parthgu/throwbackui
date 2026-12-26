"use client";

import type * as React from "react";
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Button, buttonVariants } from "@/registry/throwbackui/ui/button";
import { Input } from "@/registry/throwbackui/ui/input";

const toolbarVariants = cva(
  "relative isolate flex w-fit max-w-full flex-wrap items-center gap-1 tracking-(--tb-tracking) [&_:focus-visible]:outline-offset-1 data-[orientation=vertical]:flex-col",
  {
    variants: {
      /** Default is a bar of glass. Flat has no background, for a bar inside a card or a window. */
      variant: {
        // The corners share a center with the round buttons, also when the bar wraps.
        default: "tb-glass rounded-[21px] p-1",
        flat: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

/** Give it an `aria-label` that says what the controls are for. */
function Toolbar({
  className,
  variant = "default",
  ...props
}: Omit<ToolbarPrimitive.Root.Props, "className"> &
  VariantProps<typeof toolbarVariants> & { className?: string }) {
  return (
    <ToolbarPrimitive.Root
      data-slot="toolbar"
      data-variant={variant}
      className={cn(toolbarVariants({ variant }), className)}
      {...props}
    />
  );
}

/** Related controls. It can disable all of them at once. */
function ToolbarGroup({
  className,
  ...props
}: Omit<ToolbarPrimitive.Group.Props, "className"> & { className?: string }) {
  return (
    <ToolbarPrimitive.Group
      data-slot="toolbar-group"
      className={cn(
        "flex min-w-0 flex-wrap items-center gap-1 data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    />
  );
}

/**
 * A small ghost Button. With `render` it becomes another control, such as a Toggle or the trigger
 * of a menu, and takes its look.
 */
function ToolbarButton({
  variant = "ghost",
  size = "sm",
  render,
  ...props
}: Omit<ToolbarPrimitive.Button.Props, "className"> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size"> & { className?: string }) {
  return (
    <ToolbarPrimitive.Button
      render={
        render ?? (
          <Button data-slot="toolbar-button" variant={variant} size={size} focusableWhenDisabled />
        )
      }
      {...props}
    />
  );
}

function ToolbarLink({
  className,
  ...props
}: Omit<ToolbarPrimitive.Link.Props, "className"> & { className?: string }) {
  return (
    <ToolbarPrimitive.Link
      data-slot="toolbar-link"
      className={cn(buttonVariants({ variant: "link", size: "sm" }), className)}
      {...props}
    />
  );
}

/** Use only one, and put it last. The arrow keys also move the cursor in its text. */
function ToolbarInput({
  className,
  ...props
}: Omit<ToolbarPrimitive.Input.Props, "className"> & { className?: string }) {
  return (
    <ToolbarPrimitive.Input
      render={
        <Input
          data-slot="toolbar-input"
          className={cn(
            "h-8 w-44 min-w-0 grow rounded-[16px] px-3 data-disabled:cursor-not-allowed data-disabled:bg-tb-disabled data-disabled:text-tb-ink-muted",
            className,
          )}
        />
      }
      {...props}
    />
  );
}

function ToolbarSeparator({
  className,
  ...props
}: Omit<ToolbarPrimitive.Separator.Props, "className"> & { className?: string }) {
  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      className={cn(
        "shrink-0 self-stretch border-tb-edge data-[orientation=horizontal]:mx-1.5 data-[orientation=horizontal]:my-0.5 data-[orientation=horizontal]:border-t data-[orientation=vertical]:mx-0.5 data-[orientation=vertical]:my-1.5 data-[orientation=vertical]:border-s",
        className,
      )}
      {...props}
    />
  );
}

export {
  Toolbar,
  ToolbarGroup,
  ToolbarButton,
  ToolbarLink,
  ToolbarInput,
  ToolbarSeparator,
  toolbarVariants,
};
