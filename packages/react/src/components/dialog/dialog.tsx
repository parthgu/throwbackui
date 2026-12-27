"use client";

import * as React from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";
import { Button } from "@/registry/throwbackui/ui/button";
import { useDialogViewport } from "@/registry/throwbackui/hooks/use-dialog-viewport";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

type Modal = DialogPrimitive.Root.Props["modal"];
/** The `modal` of the Dialog, and of the one around it. */
const ModalContext = React.createContext<{ modal: Modal; outer: Modal }>({ modal: true, outer: true });

function Dialog({ modal = true, ...props }: DialogPrimitive.Root.Props) {
  const { modal: outer } = React.use(ModalContext);
  const context = React.useMemo(() => ({ modal, outer }), [modal, outer]);
  return (
    <ModalContext value={context}>
      <DialogPrimitive.Root modal={modal} {...props} />
    </ModalContext>
  );
}

function DialogTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal(props: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose(props: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

/** The dark overlay over the page. DialogContent already includes one. */
function DialogOverlay({
  className,
  ...props
}: Omit<DialogPrimitive.Backdrop.Props, "className"> & { className?: string }) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-tb-overlay transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

/** The panel. It includes the portal, and the overlay unless `modal` is off. */
function DialogContent({
  className,
  children,
  showCloseButton = true,
  closeLabel = "Close",
  ...props
}: Omit<DialogPrimitive.Popup.Props, "className"> & {
  className?: string;
  /** Shows a close button in the top corner. */
  showCloseButton?: boolean;
  /** The name of that button for screen readers. */
  closeLabel?: string;
}) {
  const viewport = useDialogViewport();
  const context = React.use(ModalContext);
  // Alert Dialog is always modal, and has no context of its own.
  const isAlert = (props as { "data-slot"?: string })["data-slot"] === "alert-dialog-content";
  const name = isAlert ? "alert-dialog" : "dialog";
  const { modal, outer } = isAlert ? { modal: true, outer: context.modal } : context;

  return (
    <DialogPortal data-slot={`${name}-portal`}>
      {modal === true ? (
        // Inside another dialog, Base UI leaves the overlay to that one. It may not have any.
        <DialogOverlay data-slot={`${name}-overlay`} forceRender={outer !== true} />
      ) : null}
      <DialogPrimitive.Viewport
        ref={viewport.ref}
        data-slot="dialog-viewport"
        className="pointer-events-none fixed inset-x-0 top-(--tb-visible-top,0px) z-50 flex h-(--tb-visible-height,100dvh) items-center justify-center px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] [container-type:size]"
      >
        <DialogPrimitive.Popup
          data-slot="dialog-content"
          data-dismissible={showCloseButton ? "" : undefined}
          initialFocus={viewport.initialFocus}
          className={cn(
            "group/dialog tb-popup relative top-auto! [--inset:24px] flex max-h-full w-full max-w-md flex-col gap-4 overflow-y-auto overscroll-contain rounded-(--tb-radius-tile-lg) p-(--inset) text-base tracking-(--tb-tracking) outline-none data-open:pointer-events-auto motion-reduce:transition-none",
            // Keeps a field that gets focus clear of the title and the buttons.
            "[&_:is(a,button,input,select,textarea)]:scroll-my-24",
            className,
          )}
          {...props}
        >
          {children}
          {showCloseButton ? (
            // First on screen but last for the keyboard, so focus starts in the content.
            <div className="sticky top-0 z-20 order-first -mb-4 h-0 [@container(height<27rem)]:relative">
              <DialogPrimitive.Close
                data-slot="dialog-close"
                aria-label={closeLabel}
                render={<Button variant="ghost" size="icon" />}
                className="absolute -end-[6px] -top-[6px] scroll-my-0!"
              >
                <CloseIcon />
              </DialogPrimitive.Close>
            </div>
          ) : null}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Viewport>
    </DialogPortal>
  );
}

/** Contains the title and description. It stays in place while the content scrolls. */
function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn(
        "sticky -top-(--inset) z-10 -mx-(--inset) -mt-(--inset) flex shrink-0 flex-col gap-1.5 bg-tb-surface px-(--inset) pt-(--inset) group-data-dismissible/dialog:pe-[calc(var(--inset)+2.5rem)] after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-4 after:bg-linear-to-b after:from-tb-surface after:to-transparent forced-colors:after:hidden [@container(height<27rem)]:static [&_*]:scroll-my-0!",
        className,
      )}
      {...props}
    />
  );
}

/** Contains the buttons, with the main one last. It stays in place while the content scrolls. */
function DialogFooter({
  className,
  showCloseButton = false,
  closeLabel = "Close",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Adds a Close button after the others. */
  showCloseButton?: boolean;
  /** The text of that button. */
  closeLabel?: string;
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "sticky -bottom-(--inset) z-10 -mx-(--inset) -mb-(--inset) flex shrink-0 flex-wrap justify-end gap-2 bg-tb-surface px-(--inset) pt-2 pb-(--inset) before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-4 before:bg-linear-to-t before:from-tb-surface before:to-transparent forced-colors:before:hidden max-sm:*:flex-1 [@container(height<27rem)]:static [&_*]:scroll-my-0!",
        className,
      )}
      {...props}
    >
      {children}
      {showCloseButton ? (
        <DialogPrimitive.Close render={<Button variant="secondary" />}>{closeLabel}</DialogPrimitive.Close>
      ) : null}
    </div>
  );
}

/** Names the dialog for screen readers, so every dialog needs one. */
function DialogTitle({
  className,
  ...props
}: Omit<DialogPrimitive.Title.Props, "className"> & { className?: string }) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-xl font-medium", className)}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: Omit<DialogPrimitive.Description.Props, "className"> & { className?: string }) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-tb-ink-muted *:[a]:underline *:[a]:underline-offset-3", className)}
      {...props}
    />
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="m4 4 8 8M12 4l-8 8" />
    </svg>
  );
}

export {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
};
