"use client";

import * as React from "react";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: Omit<TabsPrimitive.Root.Props, "className"> & { className?: string }) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      orientation={orientation}
      className={cn("flex min-w-0 gap-4 data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  );
}

const tabsListVariants = cva(
  // It scrolls inside its own edges, so the focus ring of a tab has to fit in the padding.
  "group/tabs-list relative isolate flex max-w-full shrink-0 font-medium tracking-(--tb-tracking) outline-none data-[orientation=horizontal]:scroll-px-10 data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:overflow-y-hidden data-[orientation=horizontal]:overscroll-x-contain data-[orientation=vertical]:flex-col data-[orientation=vertical]:self-start [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
  {
    variants: {
      /** Default is a groove with a white thumb. Line is flat, for pages with a lot of content. */
      variant: {
        default:
          "tb-track w-fit rounded-(--tb-radius-control) p-[3px] text-sm data-[orientation=horizontal]:h-10 data-[orientation=vertical]:rounded-(--tb-radius-tile)",
        line: "gap-2 text-base data-[orientation=horizontal]:w-full data-[orientation=horizontal]:px-0.5 data-[orientation=horizontal]:pt-0.5 data-[orientation=horizontal]:pb-1.5 data-[orientation=horizontal]:shadow-[inset_0_-1px_0_var(--tb-line)] data-[orientation=vertical]:border-s data-[orientation=vertical]:border-tb-line data-[orientation=vertical]:ps-2",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

/** Holds the tabs. Give it an `aria-label`. When the tabs don't fit, it scrolls sideways. */
function TabsList({
  className,
  variant = "default",
  children,
  ...props
}: Omit<TabsPrimitive.List.Props, "className"> &
  VariantProps<typeof tabsListVariants> & { className?: string }) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      // Firefox makes anything that scrolls a stop for the Tab key. The tabs are enough.
      tabIndex={-1}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    >
      <TabsPrimitive.Indicator
        data-slot="tabs-indicator"
        render={(indicator, { activeTabPosition }) => (
          <Indicator {...indicator} left={activeTabPosition?.left} />
        )}
        className={cn(
          "absolute top-0 left-0 -z-10 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) translate-y-(--active-tab-top) transition-[translate,width,height] duration-200 ease-out motion-reduce:transition-none forced-colors:bg-[Highlight]",
          variant === "line"
            ? "bg-tb-ink data-[orientation=horizontal]:top-auto data-[orientation=horizontal]:bottom-0 data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:translate-y-0 data-[orientation=vertical]:start-0 data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:translate-x-0"
            : "tb-raised rounded-(--tb-radius-control)",
        )}
      />
      {children}
    </TabsPrimitive.List>
  );
}

/** Draws the mark, and scrolls the list when the chosen tab is out of view. */
function Indicator({ left, ...props }: React.ComponentProps<"span"> & { left?: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const last = React.useRef("");

  // Base UI renders this again when the chosen tab or the width of the list changes. Any other
  // time, the list stays where the person has scrolled it.
  React.useLayoutEffect(() => {
    const list = ref.current?.parentElement;
    const tab = list?.querySelector("[role=tab][data-active]");
    if (!list || !tab || left === undefined) return;
    const now = `${left} ${list.clientWidth}`;
    const first = !last.current;
    if (now === last.current) return;
    last.current = now;
    if (list.scrollWidth <= list.clientWidth) return;

    const [box, at] = [list.getBoundingClientRect(), tab.getBoundingClientRect()];
    // Leaves some of the next tab showing.
    const peek = Math.min(40, Math.max(0, (box.width - at.width) / 2));
    const before = at.left - peek - box.left;
    const after = at.right + peek - box.right;
    if (before >= 0 && after <= 0) return;
    const still = first || matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Not scrollIntoView, which would move the page too.
    list.scrollBy({ left: before < 0 ? before : after, behavior: still ? "instant" : "smooth" });
  });

  return <span {...props} ref={ref} />;
}

function TabsTrigger({
  className,
  ...props
}: Omit<TabsPrimitive.Tab.Props, "className"> & { className?: string }) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative flex flex-[1_0_auto] cursor-pointer items-center justify-center gap-1.5 border border-transparent whitespace-nowrap text-tb-ink-muted select-none transition-[color] duration-120 hover:text-tb-ink focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-tb-ring data-active:text-tb-ink data-disabled:pointer-events-none data-disabled:cursor-default data-disabled:opacity-50 motion-reduce:transition-none data-[orientation=vertical]:min-h-10 data-[orientation=vertical]:flex-none data-[orientation=vertical]:justify-start [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=default]/tabs-list:rounded-(--tb-radius-control) group-data-[variant=default]/tabs-list:px-4 forced-colors:group-data-[variant=default]/tabs-list:data-active:text-[HighlightText] forced-colors:group-data-[variant=default]/tabs-list:data-active:forced-color-adjust-none",
        "group-data-[variant=line]/tabs-list:flex-none group-data-[variant=line]/tabs-list:rounded-[8px] forced-colors:group-data-[variant=line]/tabs-list:border-[Canvas] group-data-[variant=line]/tabs-list:px-[9px] group-data-[variant=line]/tabs-list:data-[orientation=horizontal]:h-9",
        // Before the mark has been measured, and on the server, the chosen tab draws its own.
        "not-group-has-[>[data-slot=tabs-indicator]:not([hidden])]/tabs-list:data-active:group-data-[variant=default]/tabs-list:tb-raised",
        "after:absolute after:hidden after:bg-tb-ink data-[orientation=horizontal]:after:inset-x-[-1px] data-[orientation=horizontal]:after:-bottom-[7px] data-[orientation=horizontal]:after:h-0.5 data-[orientation=vertical]:after:inset-y-[-1px] data-[orientation=vertical]:after:-start-[9px] data-[orientation=vertical]:after:w-0.5 not-group-has-[>[data-slot=tabs-indicator]:not([hidden])]/tabs-list:data-active:group-data-[variant=line]/tabs-list:after:block",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({
  className,
  ...props
}: Omit<TabsPrimitive.Panel.Props, "className"> & { className?: string }) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(
        "min-w-0 flex-1 rounded-[8px] text-base tracking-(--tb-tracking) text-tb-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring",
        className,
      )}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
