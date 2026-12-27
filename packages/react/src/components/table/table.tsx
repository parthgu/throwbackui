"use client";

import * as React from "react";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/** Scrolls sideways inside its frame when it is too wide. */
function Table({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"table"> & {
  /** Default has a border and a background. Plain has neither, for a table inside a Card or a Window. */
  variant?: "default" | "plain";
}) {
  const [scrolls, setScrolls] = React.useState(false);
  const [caption, setCaption] = React.useState<string>();
  const container = React.useCallback((element: HTMLDivElement | null) => {
    if (!element) return;
    const observer = new ResizeObserver(() => {
      setScrolls(element.scrollWidth > element.clientWidth);
      setCaption(element.querySelector("caption")?.textContent);
    });
    observer.observe(element);
    observer.observe(element.firstElementChild!);
    return () => observer.disconnect();
  }, []);

  const { "aria-label": label = caption, "aria-labelledby": labelledBy } = props;
  return (
    <div
      ref={container}
      data-slot="table-container"
      data-variant={variant}
      // Not every browser lets the keyboard scroll something that can't have focus.
      {...(scrolls && {
        tabIndex: 0,
        ...((label || labelledBy) && { role: "region", "aria-label": label, "aria-labelledby": labelledBy }),
      })}
      className="relative w-full overflow-x-auto overscroll-x-contain [--table-inset:--spacing(5)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-tb-ring data-[variant=default]:rounded-(--tb-radius-tile) data-[variant=default]:border data-[variant=default]:border-tb-line data-[variant=default]:bg-tb-surface data-[variant=plain]:[--table-inset:var(--card-spacing,var(--window-spacing,--spacing(5)))]"
    >
      <table
        data-slot="table"
        className={cn(
          "w-full caption-bottom text-[0.9375rem] tracking-(--tb-tracking) text-tb-ink",
          className,
        )}
        {...props}
      />
    </div>
  );
}

// Browsers paint the background of a row once per cell. When the edges of the columns fall between
// two pixels, thin lines show. This paints it again in one piece, below the line above the row.
const onePiece =
  "relative isolate before:absolute before:inset-0 before:top-px before:-z-1 before:bg-inherit before:content-['']";

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b [&_tr]:hover:bg-transparent", className)}
      {...props}
    />
  );
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}

/** A row for totals. */
function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        onePiece,
        "border-t border-tb-line bg-tb-canvas font-medium [&_tr]:hover:bg-transparent [&>tr]:last:border-b-0",
        className,
      )}
      {...props}
    />
  );
}

/** Set `data-state="selected"` on a selected row. */
function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        onePiece,
        "border-b border-tb-line transition-[background-color] duration-120 hover:bg-tb-track has-aria-expanded:bg-tb-track data-[state=selected]:bg-tb-soft motion-reduce:transition-none forced-colors:data-[state=selected]:outline-2 forced-colors:data-[state=selected]:-outline-offset-2 forced-colors:data-[state=selected]:outline-[Highlight]",
        className,
      )}
      {...props}
    />
  );
}

/** The heading of a column. */
function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-11 px-3 text-start align-middle text-sm font-medium whitespace-nowrap text-tb-ink-muted first:ps-(--table-inset) last:pe-(--table-inset) [&:has([role=checkbox])]:w-px [&:has([role=checkbox])]:pe-1",
        className,
      )}
      {...props}
    />
  );
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "h-12 px-3 py-2 align-middle whitespace-nowrap first:ps-(--table-inset) last:pe-(--table-inset) [&:has([role=checkbox])]:w-px [&:has([role=checkbox])]:pe-1",
        className,
      )}
      {...props}
    />
  );
}

/** Names the table. It is shown below the rows. */
function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("border-t border-tb-line px-(--table-inset) py-3 text-start text-sm text-tb-ink-muted", className)}
      {...props}
    />
  );
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
};
