"use client";

import * as React from "react";
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { cn } from "cn";
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/throwbackui/ui/dialog";
import { useDialogViewport } from "@/registry/throwbackui/hooks/use-dialog-viewport";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

type DrawerProps = DrawerPrimitive.Root.Props & {
  /** Shows a handle on the edge that people swipe. */
  showSwipeHandle?: boolean;
};

const DrawerContext = React.createContext<
  Pick<DrawerProps, "modal" | "showSwipeHandle" | "snapPoints" | "swipeDirection">
>({});

/** Manages the open state. `swipeDirection` is also the side of the screen that it opens from. */
function Drawer({
  modal = true,
  showSwipeHandle = false,
  snapPoints,
  swipeDirection = "down",
  ...props
}: DrawerProps) {
  const context = React.useMemo(
    () => ({ modal, showSwipeHandle, snapPoints, swipeDirection }),
    [modal, showSwipeHandle, snapPoints, swipeDirection],
  );
  return (
    <DrawerContext value={context}>
      <DrawerPrimitive.Root
        modal={modal}
        snapPoints={snapPoints}
        swipeDirection={swipeDirection}
        {...props}
      />
    </DrawerContext>
  );
}

function DrawerTrigger(props: DrawerPrimitive.Trigger.Props) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

function DrawerPortal(props: DrawerPrimitive.Portal.Props) {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />;
}

function DrawerClose(props: DrawerPrimitive.Close.Props) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

// How far away it was let go decides how long the rest of the way takes.
const timing =
  "duration-200 data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*200ms)] data-swiping:not-data-ending-style:duration-0 motion-reduce:transition-none";

/** The dark overlay over the page. DrawerContent already includes one. */
function DrawerOverlay({
  className,
  ...props
}: Omit<DrawerPrimitive.Backdrop.Props, "className"> & { className?: string }) {
  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-tb-overlay opacity-[max(var(--drawer-overlay-min-opacity,0),1-var(--drawer-swipe-progress,0))] transition-opacity data-ending-style:opacity-0 data-snap-points:[--drawer-overlay-min-opacity:0.5] data-starting-style:opacity-0",
        timing,
        className,
      )}
      {...props}
    />
  );
}

/** The handle. DrawerContent includes it when the Drawer has `showSwipeHandle`. */
function DrawerSwipeHandle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="drawer-swipe-handle"
      className={cn(
        "absolute z-20 flex cursor-grab items-center justify-center active:cursor-grabbing",
        "group-data-[swipe-axis=x]/drawer-popup:inset-y-0 group-data-[swipe-axis=x]/drawer-popup:w-5 group-data-[swipe-axis=y]/drawer-popup:inset-x-0 group-data-[swipe-axis=y]/drawer-popup:h-5",
        "group-data-[swipe-direction=down]/drawer-popup:top-0 group-data-[swipe-direction=left]/drawer-popup:right-0 group-data-[swipe-direction=right]/drawer-popup:left-0 group-data-[swipe-direction=up]/drawer-popup:bottom-0",
        "after:rounded-full after:bg-tb-edge-strong group-data-[swipe-axis=x]/drawer-popup:after:h-10 group-data-[swipe-axis=x]/drawer-popup:after:w-1 group-data-[swipe-axis=y]/drawer-popup:after:h-1 group-data-[swipe-axis=y]/drawer-popup:after:w-10 forced-colors:after:bg-[CanvasText]",
        className,
      )}
      {...props}
    />
  );
}

/** The panel. It includes the portal and the overlay. */
function DrawerContent({
  className,
  children,
  ...props
}: Omit<DrawerPrimitive.Popup.Props, "className"> & { className?: string }) {
  const { modal, showSwipeHandle, snapPoints, swipeDirection } = React.use(DrawerContext);
  const viewport = useDialogViewport();
  const snaps = snapPoints?.length ? "" : undefined;

  return (
    <DrawerPortal>
      {modal === true ? <DrawerOverlay data-snap-points={snaps} /> : null}
      <DrawerPrimitive.Viewport
        ref={viewport.ref}
        data-slot="drawer-viewport"
        data-modal={modal}
        className="pointer-events-none fixed inset-x-0 top-(--tb-visible-top,0px) z-50 h-(--tb-visible-height,100dvh) [container-type:size] data-[modal=true]:data-open:pointer-events-auto"
      >
        <DrawerPrimitive.Popup
          data-slot="drawer-popup"
          data-swipe-axis={swipeDirection === "left" || swipeDirection === "right" ? "x" : "y"}
          data-snap-points={snaps}
          initialFocus={viewport.initialFocus}
          className={cn(
            "group/drawer-popup pointer-events-auto absolute flex flex-col border border-tb-edge bg-tb-surface text-base tracking-(--tb-tracking) text-tb-ink shadow-(--tb-shadow-high) outline-none [--inset:24px]",
            "transform-[translate(var(--x,0px),var(--y,0px))_scale(var(--stack-scale))] transition-transform ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform",
            timing,
            // Fills the gap that a swipe the wrong way opens at the edge of the screen.
            "after:pointer-events-none after:absolute after:bg-tb-surface",
            "data-[swipe-axis=x]:inset-y-0 data-[swipe-axis=x]:w-[min(24rem,85%)] data-[swipe-axis=x]:after:inset-y-0 data-[swipe-axis=x]:after:w-12",
            "data-[swipe-axis=y]:inset-x-0 data-[swipe-axis=y]:max-h-[calc(100%-3rem)] data-[swipe-axis=y]:data-snap-points:h-full data-[swipe-axis=y]:after:inset-x-0 data-[swipe-axis=y]:after:h-12",
            // A drawer behind another one is a little smaller, and its edge stays in view.
            "[--stack-peek:calc(var(--nested-drawers,0)*1rem)] [--stack-scale:calc(1-var(--nested-drawers,0)*0.05)] data-[swipe-axis=y]:data-nested-drawer-open:h-(--drawer-frontmost-height)",
            "data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:origin-top data-[swipe-direction=down]:rounded-t-(--tb-radius-tile-lg) data-[swipe-direction=down]:border-b-0 data-[swipe-direction=down]:[--closed:100%] data-[swipe-direction=down]:[--y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)-var(--stack-peek))] data-[swipe-direction=down]:after:top-full",
            "data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:origin-bottom data-[swipe-direction=up]:rounded-b-(--tb-radius-tile-lg) data-[swipe-direction=up]:border-t-0 data-[swipe-direction=up]:[--closed:-100%] data-[swipe-direction=up]:[--y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)+var(--stack-peek))] data-[swipe-direction=up]:after:bottom-full",
            "data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:origin-right data-[swipe-direction=left]:rounded-r-(--tb-radius-tile-lg) data-[swipe-direction=left]:border-l-0 data-[swipe-direction=left]:[--closed:-100%] data-[swipe-direction=left]:[--x:calc(var(--drawer-swipe-movement-x,0px)+var(--stack-peek))] data-[swipe-direction=left]:after:right-full",
            "data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:origin-left data-[swipe-direction=right]:rounded-l-(--tb-radius-tile-lg) data-[swipe-direction=right]:border-r-0 data-[swipe-direction=right]:[--closed:100%] data-[swipe-direction=right]:[--x:calc(var(--drawer-swipe-movement-x,0px)-var(--stack-peek))] data-[swipe-direction=right]:after:left-full",
            // At a stop, a part of the panel is below the screen. What is in it ends above that, so
            // it can be scrolled into view.
            "data-[swipe-direction=down]:data-snap-points:pb-[max(0px,var(--y))]",
            "data-[swipe-axis=x]:data-ending-style:[--x:var(--closed)] data-[swipe-axis=x]:data-starting-style:[--x:var(--closed)] data-[swipe-axis=y]:data-ending-style:[--y:var(--closed)] data-[swipe-axis=y]:data-starting-style:[--y:var(--closed)]",
            // The shadow would show along the edge of the screen while it is closed.
            "data-ending-style:shadow-none data-starting-style:shadow-none",
            className,
          )}
          {...props}
        >
          {showSwipeHandle ? <DrawerSwipeHandle /> : null}
          <DrawerPrimitive.Content
            data-slot="drawer-content"
            tabIndex={-1}
            className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain rounded-[inherit] outline-none p-(--inset) pb-[max(var(--inset),env(safe-area-inset-bottom))] transition-opacity duration-150 group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 motion-reduce:transition-none [&_:is(a,button,input,select,textarea)]:scroll-my-24"
          >
            {children}
          </DrawerPrimitive.Content>
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPortal>
  );
}

/** Contains the title and description. It stays in place while the content scrolls. */
function DrawerHeader(props: React.ComponentProps<"div">) {
  return <DialogHeader data-slot="drawer-header" {...props} />;
}

/** Contains the buttons, with the main one last. It stays in place while the content scrolls. */
function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <DialogFooter data-slot="drawer-footer" className={cn("mt-auto", className)} {...props} />;
}

/** Names the drawer for screen readers, so every drawer needs one. */
function DrawerTitle(props: React.ComponentProps<typeof DialogTitle>) {
  return <DialogTitle data-slot="drawer-title" {...props} />;
}

function DrawerDescription(props: React.ComponentProps<typeof DialogDescription>) {
  return <DialogDescription data-slot="drawer-description" {...props} />;
}

export {
  Drawer,
  DrawerTrigger,
  DrawerPortal,
  DrawerOverlay,
  DrawerSwipeHandle,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
};
