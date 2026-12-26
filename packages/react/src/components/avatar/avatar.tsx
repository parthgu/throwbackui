import type * as React from "react";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

function Avatar({
  className,
  size = "default",
  ...props
}: Omit<AvatarPrimitive.Root.Props, "className"> & {
  className?: string;
  /** 32, 40 or 48 px, the same as a button of that size. */
  size?: "default" | "sm" | "lg";
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        // The hairline sits on top of the picture and only ever darkens it.
        "group/avatar relative isolate flex size-10 shrink-0 rounded-full bg-tb-sunken tracking-(--tb-tracking) select-none after:pointer-events-none after:absolute after:inset-0 after:z-1 after:rounded-full after:border after:border-tb-edge after:mix-blend-darken data-[size=lg]:size-12 data-[size=sm]:size-8",
        className,
      )}
      {...props}
    />
  );
}

/**
 * The image is rendered on top of the fallback from the start, so a cached image shows right away.
 */
function AvatarImage({
  className,
  keepMounted = true,
  ...props
}: Omit<AvatarPrimitive.Image.Props, "className"> & { className?: string }) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      keepMounted={keepMounted}
      className={cn(
        "absolute inset-0 z-1 size-full rounded-full object-cover data-error:invisible",
        className,
      )}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  ...props
}: Omit<AvatarPrimitive.Fallback.Props, "className"> & { className?: string }) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full text-sm font-medium text-tb-ink group-data-[size=lg]/avatar:text-base group-data-[size=sm]/avatar:text-xs [&_svg:not([class*='size-'])]:size-1/2",
        // Next to a picture, the initials wait a moment, so they don't flash before a quick one.
        "transition-opacity duration-150 group-has-[[data-slot=avatar-image]:not([data-error])]/avatar:delay-300 group-has-[[data-slot=avatar-image]:not([data-error])]/avatar:starting:opacity-0 motion-reduce:duration-0",
        className,
      )}
      {...props}
    />
  );
}

/** A small dot or icon on the lower corner, such as "online". */
function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute end-0 bottom-0 z-2 inline-flex size-3 items-center justify-center rounded-full bg-tb-link text-tb-surface ring-2 ring-tb-surface select-none group-data-[size=lg]/avatar:size-3.5 group-data-[size=sm]/avatar:size-2.5 forced-colors:border forced-colors:bg-[Highlight] [&>svg]:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        className,
      )}
      {...props}
    />
  );
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        // A small overlap, so it never covers the initials.
        "group/avatar-group flex -space-x-1 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-tb-surface",
        className,
      )}
      {...props}
    />
  );
}

/** The number of people who aren't shown. Matches the size of the avatars in the group. */
function AvatarGroupCount({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative isolate flex h-10 min-w-10 shrink-0 items-center justify-center rounded-full border border-tb-edge bg-tb-sunken px-1.5 text-sm font-medium tracking-(--tb-tracking) text-tb-ink tabular-nums ring-2 ring-tb-surface group-has-data-[size=lg]/avatar-group:h-12 group-has-data-[size=lg]/avatar-group:min-w-12 group-has-data-[size=lg]/avatar-group:text-base group-has-data-[size=sm]/avatar-group:h-8 group-has-data-[size=sm]/avatar-group:min-w-8 group-has-data-[size=sm]/avatar-group:text-xs [&>svg]:size-4",
        className,
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarBadge };
