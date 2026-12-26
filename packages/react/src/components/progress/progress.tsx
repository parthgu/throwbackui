import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/** Includes the track and the bar. Put a label and a value inside it, above them. */
function Progress({
  className,
  children,
  variant = "default",
  ...props
}: Omit<ProgressPrimitive.Root.Props, "className"> & {
  className?: string;
  /** Default is a glossy bar in a groove. Flat is a thin line, for tables and other dense screens. */
  variant?: "default" | "flat";
}) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      data-variant={variant}
      className={cn(
        "group/progress flex w-full flex-wrap items-baseline gap-x-3 gap-y-2 text-base tracking-(--tb-tracking)",
        className,
      )}
      {...props}
    >
      {children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  );
}

/** The groove. Progress already includes one. */
function ProgressTrack({
  className,
  ...props
}: Omit<ProgressPrimitive.Track.Props, "className"> & { className?: string }) {
  return (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      className={cn(
        "relative isolate h-3.5 w-full overflow-hidden rounded-(--tb-radius-control) group-data-[variant=default]/progress:tb-track group-data-[variant=default]/progress:[--tb-edge:var(--tb-edge-strong)] group-data-[variant=flat]/progress:h-1.5 group-data-[variant=flat]/progress:bg-tb-line forced-colors:border",
        className,
      )}
      {...props}
    />
  );
}

/** The bar. ProgressTrack doesn't include one, but Progress does. */
function ProgressIndicator({
  className,
  ...props
}: Omit<ProgressPrimitive.Indicator.Props, "className"> & { className?: string }) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "relative isolate h-full! rounded-(--tb-radius-control) transition-[width] duration-200 ease-out motion-reduce:transition-none forced-colors:bg-[Highlight]!",
        "group-data-[variant=default]/progress:tb-gel [--tb-elevation:0_0_transparent] group-data-[variant=default]/progress:before:inset-x-1.5 group-data-[variant=default]/progress:before:top-px group-data-[variant=default]/progress:before:h-[5px] group-data-[variant=flat]/progress:bg-tb-link",
        // Without a value, a piece slides through the track. It fades instead with reduced motion.
        "data-indeterminate:w-2/5 data-indeterminate:animate-[tb-slide_1.4s_ease-in-out_infinite] motion-reduce:data-indeterminate:w-full motion-reduce:data-indeterminate:animate-pulse",
        className,
      )}
      {...props}
    />
  );
}

/** Names the bar for screen readers. */
function ProgressLabel({
  className,
  ...props
}: Omit<ProgressPrimitive.Label.Props, "className"> & { className?: string }) {
  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      className={cn("font-medium", className)}
      {...props}
    />
  );
}

/** The value as text, such as 60%. */
function ProgressValue({
  className,
  ...props
}: Omit<ProgressPrimitive.Value.Props, "className"> & { className?: string }) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn("ms-auto text-sm text-tb-ink-muted tabular-nums", className)}
      {...props}
    />
  );
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue };
