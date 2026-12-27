"use client";

import type * as React from "react";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { cn } from "cn";
import { Button } from "@/registry/throwbackui/ui/button";
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/registry/throwbackui/ui/dialog";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

function AlertDialog(props: AlertDialogPrimitive.Root.Props) {
  return <AlertDialogPrimitive.Root {...props} />;
}

function AlertDialogTrigger(props: AlertDialogPrimitive.Trigger.Props) {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

function AlertDialogPortal(props: React.ComponentProps<typeof DialogPortal>) {
  return <DialogPortal data-slot="alert-dialog-portal" {...props} />;
}

/** The dark overlay over the page. AlertDialogContent already includes one. */
function AlertDialogOverlay(props: React.ComponentProps<typeof DialogOverlay>) {
  return <DialogOverlay data-slot="alert-dialog-overlay" {...props} />;
}

/** The panel. It includes the portal and the overlay. */
function AlertDialogContent({
  className,
  size = "default",
  ...props
}: Omit<React.ComponentProps<typeof DialogContent>, "showCloseButton" | "closeLabel"> & {
  /** `sm` is narrow, with centered text and buttons of the same width. */
  size?: "default" | "sm";
}) {
  return (
    <DialogContent
      data-slot="alert-dialog-content"
      data-size={size}
      showCloseButton={false}
      className={cn("data-[size=sm]:max-w-xs", className)}
      {...props}
    />
  );
}

/** Contains the icon, the title and the description. It scrolls when there is no room for all of it. */
function AlertDialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <DialogHeader
      data-slot="alert-dialog-header"
      className={cn(
        "relative top-0 group-data-[size=sm]/dialog:items-center group-data-[size=sm]/dialog:text-center group-data-[size=default]/dialog:has-data-[slot=alert-dialog-media]:grid group-data-[size=default]/dialog:has-data-[slot=alert-dialog-media]:grid-cols-[auto_minmax(0,1fr)] group-data-[size=default]/dialog:has-data-[slot=alert-dialog-media]:gap-x-4",
        className,
      )}
      {...props}
    />
  );
}

/** Contains the buttons. Put the one that changes nothing first, because it gets focus. */
function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <DialogFooter
      data-slot="alert-dialog-footer"
      className={cn("group-data-[size=sm]/dialog:*:flex-1", className)}
      {...props}
    />
  );
}

/** A round background for an icon, beside the text or above it. */
function AlertDialogMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={cn(
        "row-span-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-tb-sunken text-tb-ink group-data-[size=sm]/dialog:mb-1.5 forced-colors:border *:[svg:not([class*='size-'])]:size-5.5",
        className,
      )}
      {...props}
    />
  );
}

/** Names the dialog for screen readers, so every alert dialog needs one. */
function AlertDialogTitle(props: React.ComponentProps<typeof DialogTitle>) {
  return <DialogTitle data-slot="alert-dialog-title" {...props} />;
}

function AlertDialogDescription(props: React.ComponentProps<typeof DialogDescription>) {
  return <DialogDescription data-slot="alert-dialog-description" {...props} />;
}

/** A Button for the main action. It doesn't close the dialog, so close it when the action is done. */
function AlertDialogAction(props: React.ComponentProps<typeof Button>) {
  return <Button data-slot="alert-dialog-action" {...props} />;
}

/** Closes the dialog without doing anything. */
function AlertDialogCancel({
  className,
  variant = "secondary",
  size = "default",
  ...props
}: Omit<AlertDialogPrimitive.Close.Props, "className"> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size"> & { className?: string }) {
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
      render={<Button variant={variant} size={size} />}
      className={className}
      {...props}
    />
  );
}

export {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
};
