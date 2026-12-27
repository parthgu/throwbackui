import type * as React from "react";
import { cn } from "cn";

/** A panel with a title bar. */
function Window({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & {
  /** Default has a glossy title bar and a shadow. Flat has neither, for dense screens. */
  variant?: "default" | "flat";
}) {
  return (
    <div
      data-slot="window"
      data-variant={variant}
      className={cn(
        "group/window flex min-w-0 flex-col overflow-hidden rounded-(--tb-radius-tile) border border-tb-edge bg-tb-surface text-base tracking-(--tb-tracking) wrap-break-word text-tb-ink shadow-(--tb-shadow-high) [--window-spacing:--spacing(6)] data-[variant=flat]:border-tb-line data-[variant=flat]:shadow-none",
        className,
      )}
      {...props}
    />
  );
}

/** The bar at the top. The title stays in the middle, with controls before it and an action after it. */
function WindowTitleBar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="window-title-bar"
      className={cn(
        "grid min-h-[45px] shrink-0 grid-cols-[minmax(max-content,1fr)_minmax(0,auto)_minmax(max-content,1fr)] items-center gap-2 border-b border-tb-edge bg-(--tb-glass-mid) bg-[linear-gradient(var(--tb-glass-top),var(--tb-glass-mid)_42%,var(--tb-glass-end))] px-2.5 py-1.5 shadow-[inset_0_1px_0_var(--tb-gloss),inset_0_-1px_0_var(--tb-lip)] group-data-[variant=flat]/window:border-tb-line group-data-[variant=flat]/window:bg-transparent group-data-[variant=flat]/window:bg-none group-data-[variant=flat]/window:shadow-none",
        className,
      )}
      {...props}
    />
  );
}

const dots = {
  close: {
    color: "[--dot:var(--tb-window-red)] [--dot-edge:var(--tb-window-red-edge)]",
    icon: "m4.5 4.5 7 7m0-7-7 7",
  },
  minimize: {
    color: "[--dot:var(--tb-window-yellow)] [--dot-edge:var(--tb-window-yellow-edge)]",
    icon: "M3.5 8h9",
  },
  zoom: {
    color: "[--dot:var(--tb-window-green)] [--dot-edge:var(--tb-window-green-edge)]",
    icon: "M3.5 8h9M8 3.5v9",
  },
};

/**
 * The red, yellow and green dots. They are only decoration, and hidden from screen readers. A dot
 * with a handler is a button with an icon.
 */
function WindowControls({
  className,
  onClose,
  onMinimize,
  onZoom,
  closeLabel = "Close",
  minimizeLabel = "Minimize",
  zoomLabel = "Zoom",
  ...props
}: React.ComponentProps<"div"> & {
  /** Makes the red dot a button. */
  onClose?: () => void;
  /** Makes the yellow dot a button. */
  onMinimize?: () => void;
  /** Makes the green dot a button. */
  onZoom?: () => void;
  /** The name of the red button for screen readers. */
  closeLabel?: string;
  /** The name of the yellow button for screen readers. */
  minimizeLabel?: string;
  /** The name of the green button for screen readers. */
  zoomLabel?: string;
}) {
  return (
    <div
      data-slot="window-controls"
      className={cn("col-start-1 flex items-center justify-self-start", className)}
      {...props}
    >
      <Dot kind="close" label={closeLabel} onPress={onClose} />
      <Dot kind="minimize" label={minimizeLabel} onPress={onMinimize} />
      <Dot kind="zoom" label={zoomLabel} onPress={onZoom} />
    </div>
  );
}

function Dot({ kind, label, onPress }: { kind: keyof typeof dots; label: string; onPress?: () => void }) {
  const dot = (
    <span
      className={cn(
        "relative isolate flex size-3.5 items-center justify-center rounded-full border border-(--dot-edge) bg-(--dot) text-(--tb-gel-ink) shadow-[inset_0_-1px_1px_var(--tb-gel-lip)] before:absolute before:inset-x-[14%] before:top-[4%] before:-z-10 before:h-[42%] before:rounded-full before:bg-linear-to-b before:from-(--tb-gel-gloss) before:to-transparent group-data-[variant=flat]/window:shadow-none group-data-[variant=flat]/window:before:hidden",
        dots[kind].color,
      )}
    >
      {onPress ? (
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="size-2.5"
        >
          <path d={dots[kind].icon} />
        </svg>
      ) : null}
    </span>
  );
  // Both are 24 px wide, the smallest size that is easy to press.
  const box = "flex size-6 items-center justify-center rounded-full";

  return onPress ? (
    <button
      type="button"
      data-slot={`window-${kind}`}
      aria-label={label}
      onClick={() => onPress()}
      className={cn(
        box,
        "cursor-pointer hover:brightness-105 focus-visible:outline-2 focus-visible:outline-tb-ring active:brightness-90",
      )}
    >
      {dot}
    </button>
  ) : (
    <span data-slot={`window-${kind}`} aria-hidden="true" className={box}>
      {dot}
    </span>
  );
}

/** A long title ends in an ellipsis. */
function WindowTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="window-title"
      className={cn("col-start-2 truncate *:truncate text-[0.9375rem] leading-6 font-medium", className)}
      {...props}
    />
  );
}

/** A button, menu or badge at the end of the title bar. */
function WindowAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="window-action"
      className={cn("col-start-3 flex items-center gap-1 justify-self-end", className)}
      {...props}
    />
  );
}

/** The padded area. Leave it out for a picture that touches the edges. */
function WindowContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="window-content"
      className={cn("min-h-0 flex-1 p-(--window-spacing)", className)}
      {...props}
    />
  );
}

/** A row at the bottom for a status or buttons. */
function WindowFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="window-footer"
      className={cn(
        "flex shrink-0 flex-wrap items-center gap-2 border-t border-tb-line px-(--window-spacing) py-3 text-sm text-tb-ink-muted",
        className,
      )}
      {...props}
    />
  );
}

export {
  Window,
  WindowTitleBar,
  WindowControls,
  WindowTitle,
  WindowAction,
  WindowContent,
  WindowFooter,
};
