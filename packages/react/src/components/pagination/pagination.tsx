import type * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { buttonVariants } from "@/registry/throwbackui/ui/button";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/** The landmark around the links. Its accessible name is "pagination". */
function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}

function PaginationContent({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex flex-wrap items-center justify-center gap-1.5", className)}
      {...props}
    />
  );
}

function PaginationItem(props: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = useRender.ComponentProps<"a"> &
  Pick<VariantProps<typeof buttonVariants>, "size"> & {
    /** Marks the page that is open. It is blue. */
    isActive?: boolean;
  };

/** The number of a page. Without an `href` it is a disabled link. */
function PaginationLink({
  className,
  isActive = false,
  size = "icon",
  render,
  ...props
}: PaginationLinkProps) {
  const disabled = !props.href && !render;

  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        "aria-current": isActive ? "page" : undefined,
        className: cn(
          buttonVariants({ variant: isActive ? "default" : "ghost", size }),
          // A long number makes the circle wider.
          size === "icon" && "w-auto min-w-10 px-2 tabular-nums",
          isActive &&
            "forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:text-shadow-none forced-colors:forced-color-adjust-none forced-colors:bg-none forced-colors:shadow-none forced-colors:before:hidden",
          disabled && "pointer-events-none",
          disabled && !isActive && "opacity-50",
          className,
        ),
        // It can still have focus, so the keyboard keeps its place after the last page is reached.
        ...(disabled && { role: "link", "aria-disabled": true, tabIndex: 0 }),
      },
      props,
    ),
    render,
    state: { slot: "pagination-link", active: isActive },
  });
}

/** Only shows its arrow on phones. */
function PaginationPrevious({
  className,
  text = "Previous",
  ...props
}: PaginationLinkProps & {
  /** The visible label. Translate `aria-label` too. */
  text?: string;
}) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn("max-sm:w-10 max-sm:px-0 sm:ps-3", className)}
      {...props}
    >
      <Arrow d="M10 3.5 5.5 8l4.5 4.5" />
      <span className="max-sm:hidden">{text}</span>
    </PaginationLink>
  );
}

/** Only shows its arrow on phones. */
function PaginationNext({
  className,
  text = "Next",
  ...props
}: PaginationLinkProps & {
  /** The visible label. Translate `aria-label` too. */
  text?: string;
}) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn("max-sm:w-10 max-sm:px-0 sm:pe-3", className)}
      {...props}
    >
      <span className="max-sm:hidden">{text}</span>
      <Arrow d="m6 3.5 4.5 4.5L6 12.5" />
    </PaginationLink>
  );
}

/** Stands for the pages that are left out. */
function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="pagination-ellipsis"
      className={cn(
        "flex size-10 items-center justify-center text-tb-ink-muted [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <svg viewBox="0 0 16 16" fill="currentColor">
        <path d="M3 6.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Zm5 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Zm5 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
      </svg>
    </span>
  );
}

function Arrow({ d }: { d: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="rtl:rotate-180"
    >
      <path d={d} />
    </svg>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};
