import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

const alertVariants = cva(
  "group/alert @container/alert grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-start rounded-(--tb-radius-tile) border px-5 py-4 text-start text-base tracking-(--tb-tracking) wrap-break-word [&>svg]:col-start-1 [&>svg]:row-span-2 [&>svg]:me-3 [&>svg]:mt-0.5 [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-5",
  {
    variants: {
      /** Default is a flat white panel. Destructive is pale red, for errors. */
      variant: {
        default: "border-tb-line bg-tb-surface text-tb-ink",
        destructive: "border-transparent bg-tb-danger-soft text-tb-danger",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

/** An icon as the first child gets its own column. */
function Alert({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

const links =
  "[&_a]:rounded-[4px] [&_a]:underline [&_a]:underline-offset-3 [&_a]:outline-offset-3 [&_a]:outline-tb-ring [&_a]:focus-visible:outline-2";

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("col-start-2 font-medium", links, className)}
      {...props}
    />
  );
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 text-sm text-tb-ink-muted group-data-[variant=destructive]/alert:text-tb-ink [&_p:not(:last-child)]:mb-2",
        links,
        className,
      )}
      {...props}
    />
  );
}

/** A button at the end. It moves under the text when there isn't enough room. */
function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn(
        "col-start-3 row-span-2 row-start-1 ms-4 flex items-center gap-2 self-center @max-[26rem]/alert:col-start-2 @max-[26rem]/alert:row-span-1 @max-[26rem]/alert:row-start-3 @max-[26rem]/alert:ms-0 @max-[26rem]/alert:mt-3 @max-[26rem]/alert:justify-self-start @max-[14rem]/alert:col-span-2 @max-[14rem]/alert:col-start-1",
        className,
      )}
      {...props}
    />
  );
}

export { Alert, AlertTitle, AlertDescription, AlertAction };
