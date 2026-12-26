import type * as React from "react";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

function Card({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & {
  /** The amount of padding. Use `sm` for stats and narrow columns. */
  size?: "default" | "sm";
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card flex min-w-0 flex-col gap-(--card-spacing) overflow-hidden rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface pt-(--card-top) pb-(--card-bottom) text-base tracking-(--tb-tracking) wrap-break-word text-tb-ink [--card-bottom:var(--card-spacing)] [--card-spacing:--spacing(6)] [--card-top:var(--card-spacing)] has-data-[slot=card-footer]:pb-0 has-[>:is(img,svg,picture,video):first-child]:[--card-top:0px] has-[>:is(img,svg,picture,video):last-child]:[--card-bottom:0px] data-[size=sm]:[--card-spacing:--spacing(4)]",
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min grid-cols-[minmax(0,1fr)] items-start gap-1 px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[minmax(min(6rem,50%),1fr)_auto] has-data-[slot=card-action]:gap-x-4 has-data-[slot=card-description]:grid-rows-[auto_auto] *:@max-[14rem]/card-header:col-span-full [.border-b]:border-tb-line [.border-b]:pb-(--card-spacing)",
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "text-lg leading-snug font-medium group-data-[size=sm]/card:text-base",
        className,
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-tb-ink-muted", className)}
      {...props}
    />
  );
}

/** A button, menu or badge at the end of the header. It moves under the title when there isn't enough room. */
function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end @max-[14rem]/card-header:row-span-1 @max-[14rem]/card-header:row-start-auto @max-[14rem]/card-header:mt-2 @max-[14rem]/card-header:justify-self-start",
        className,
      )}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="card-content" className={cn("px-(--card-spacing)", className)} {...props} />
  );
}

/** A row for actions at the bottom, with a divider above it. */
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex flex-wrap items-center border-t border-tb-line px-(--card-spacing) py-4 group-data-[size=sm]/card:py-3",
        className,
      )}
      {...props}
    />
  );
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent };
