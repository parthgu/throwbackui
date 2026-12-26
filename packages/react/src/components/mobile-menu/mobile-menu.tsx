"use client";

import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { cn } from "cn";
import { Tile } from "@/registry/throwbackui/ui/tile";

const CloseContext = React.createContext<() => void>(() => {});

/** Contains the menu and manages its open state. */
function MobileMenu({ actionsRef, ...props }: Dialog.Root.Props) {
  const ownRef = React.useRef<Dialog.Root.Actions | null>(null);
  const actions = actionsRef ?? ownRef;
  const close = React.useCallback(() => actions.current?.close(), [actions]);

  return (
    <CloseContext value={close}>
      <Dialog.Root actionsRef={actions} {...props} />
    </CloseContext>
  );
}

/** The button that opens the menu. It has no style of its own, so pass `render={<Button />}`. */
function MobileMenuTrigger(props: Dialog.Trigger.Props) {
  return <Dialog.Trigger data-slot="mobile-menu-trigger" {...props} />;
}

/** The full-screen panel. */
function MobileMenuContent({
  className,
  children,
  ...props
}: Omit<Dialog.Popup.Props, "className"> & { className?: string }) {
  return (
    <Dialog.Portal>
      {/* The shadow covers a hairline that Firefox can leave when the page is scrolled by part of a pixel. */}
      <Dialog.Popup
        data-slot="mobile-menu-content"
        className={cn(
          "group/mobile-menu tb-dots fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-tb-canvas text-tb-ink shadow-[0_0_0_4px_var(--tb-canvas)] outline-none transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
          className,
        )}
        {...props}
      >
        <div className="mx-auto flex min-h-full max-w-md flex-col gap-1.5 px-5 pt-[env(safe-area-inset-top)] pb-[max(1.75rem,env(safe-area-inset-bottom))]">
          {children}
        </div>
      </Dialog.Popup>
    </Dialog.Portal>
  );
}

/** Contains the title and the close button. It is as tall as a 64 px site header. */
function MobileMenuHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="mobile-menu-header"
      className={cn("mb-1.5 flex h-16 shrink-0 items-center justify-between gap-4", className)}
      {...props}
    />
  );
}

/** Names the menu for screen readers, so every menu needs one. */
function MobileMenuTitle({
  className,
  ...props
}: Omit<Dialog.Title.Props, "className"> & { className?: string }) {
  return (
    <Dialog.Title
      data-slot="mobile-menu-title"
      className={cn("text-lg font-medium tracking-(--tb-tracking)", className)}
      {...props}
    />
  );
}

/**
 * Closes the menu. Every menu needs one, because a phone has no Escape key. It has no style of
 * its own, so pass `render={<Button />}`.
 */
function MobileMenuClose(props: Dialog.Close.Props) {
  return <Dialog.Close data-slot="mobile-menu-close" {...props} />;
}

/** A row of tiles. Rows animate in one after another when the menu opens. */
function MobileMenuRow({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="mobile-menu-row"
      className={cn(
        "grid auto-cols-fr grid-flow-col gap-1.5 transition-[opacity,translate] duration-350 ease-[cubic-bezier(0.2,0.9,0.3,1)] nth-2:delay-40 nth-3:delay-80 nth-4:delay-120 nth-5:delay-160 nth-6:delay-200 nth-7:delay-240 group-data-starting-style/mobile-menu:translate-y-4 group-data-starting-style/mobile-menu:opacity-0 group-data-ending-style/mobile-menu:transition-none motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

/** A Tile that closes the menu when clicked. Use a plain `Tile` for one that shouldn't. */
function MobileMenuTile({ onClick, ...props }: React.ComponentProps<typeof Tile>) {
  const close = React.use(CloseContext);
  return (
    <Tile
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) close();
      }}
      {...props}
    />
  );
}

export {
  MobileMenu,
  MobileMenuTrigger,
  MobileMenuContent,
  MobileMenuHeader,
  MobileMenuTitle,
  MobileMenuClose,
  MobileMenuRow,
  MobileMenuTile,
};
