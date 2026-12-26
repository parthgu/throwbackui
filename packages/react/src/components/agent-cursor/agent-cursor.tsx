import * as React from "react";
import { cn } from "cn";

/** A percentage of the container, as a unit that `translate` can use. */
const length = (value: number | string, unit: "cqw" | "cqh") =>
  typeof value === "number" ? `${value}px` : value.replace(/%/g, unit);

/** A pointer for an AI agent. The element around it needs `relative`. Clicks go through it. */
function AgentCursor({
  className,
  x,
  y,
  pressed = false,
  variant = "default",
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** The distance from the left edge of the container, in pixels or as a percentage such as `"40%"`. */
  x: number | string;
  /** The distance from the top edge of the container, in pixels or as a percentage. */
  y: number | string;
  /** Shows a ring around the tip, for a click. */
  pressed?: boolean;
  /** Blue, silver for a second agent, or flat blue without gloss. */
  variant?: "default" | "secondary" | "flat";
}) {
  const id = React.useId();
  return (
    <div
      data-slot="agent-cursor"
      data-variant={variant}
      data-pressed={pressed ? "" : undefined}
      aria-hidden="true"
      className={cn(
        "group/agent-cursor pointer-events-none absolute inset-0 z-10 [contain:layout] [container-type:size]",
        className,
      )}
      style={{ "--x": length(x, "cqw"), "--y": length(y, "cqh"), ...style } as React.CSSProperties}
      {...props}
    >
      <div
        className={cn(
          "absolute top-0 left-0 [translate:var(--x)_var(--y)] transition-[translate] duration-500 ease-in-out motion-reduce:transition-none",
          variant === "secondary" && "tb-gel-silver",
        )}
      >
        <span className="absolute -top-[16px] -left-[16px] size-[32px] scale-50 rounded-full border-2 border-tb-ring opacity-0 transition-[scale,opacity] duration-150 group-data-pressed/agent-cursor:scale-100 group-data-pressed/agent-cursor:opacity-100 motion-reduce:transition-none" />
        {children}
        <svg
          viewBox="0 0 24 24"
          className="absolute -top-[2px] -left-[2px] size-[24px] overflow-visible drop-shadow-sm transition-[scale] duration-150 [transform-origin:2px_2px] group-data-pressed/agent-cursor:scale-90 motion-reduce:transition-none"
        >
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="var(--tb-gel-top)" />
              <stop offset="0.4" stopColor="var(--tb-gel-mid)" />
              <stop offset="0.8" stopColor="var(--tb-gel-low)" />
              <stop offset="1" stopColor="var(--tb-gel-end)" />
            </linearGradient>
          </defs>
          <path
            d="M2.2 3.9 8 19.9c.5 1.3 2.3 1.3 2.8 0l2.3-6.1c.1-.4.4-.7.8-.8l6-2.2c1.3-.5 1.3-2.3 0-2.8L3.9 2.2C2.8 1.8 1.8 2.8 2.2 3.9Z"
            fill={variant === "flat" ? "var(--tb-link)" : `url(#${id})`}
            stroke={variant === "flat" ? "var(--tb-surface)" : "var(--tb-gel-edge)"}
            strokeWidth="1.25"
            strokeLinejoin="round"
            className="forced-colors:fill-[CanvasText] forced-colors:stroke-[Canvas]"
          />
          {variant === "flat" ? null : (
            <path
              d="M4.1 4.1 16.6 8.6"
              stroke="var(--tb-gel-gloss)"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="forced-colors:hidden"
            />
          )}
        </svg>
      </div>
    </div>
  );
}

/** The name of the agent or what it is doing. It stays inside the container near the right and bottom edges. */
function AgentCursorLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="agent-cursor-label"
      className={cn(
        "absolute top-[16px] left-[16px] isolate w-max max-w-[80cqw] truncate rounded-[14px] rounded-ss-[5px] px-3 py-1.5 text-sm leading-tight font-medium tracking-(--tb-tracking) transition-[translate] duration-500 ease-in-out [translate:min(0px,100cqw_-_var(--x)_-_100%_-_20px)_min(0px,100cqh_-_var(--y)_-_100%_-_20px)] motion-reduce:transition-none",
        "group-not-data-[variant=flat]/agent-cursor:tb-gel group-data-[variant=flat]/agent-cursor:border group-data-[variant=flat]/agent-cursor:border-tb-surface group-data-[variant=flat]/agent-cursor:bg-tb-link group-data-[variant=flat]/agent-cursor:text-tb-surface",
        className,
      )}
      {...props}
    />
  );
}

export { AgentCursor, AgentCursorLabel };
