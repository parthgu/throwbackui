"use client";

import * as React from "react";
import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { cn } from "cn";
import { Button } from "@/registry/throwbackui/ui/button";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

const createToastManager = ToastPrimitive.createToastManager;
const useToastManager = ToastPrimitive.useToastManager;

/** Shows a toast from anywhere, including code outside React. It needs one Toaster on the page. */
const toast = createToastManager();

function ToastProvider(props: ToastPrimitive.Provider.Props) {
  return <ToastPrimitive.Provider {...props} />;
}

function ToastPortal(props: ToastPrimitive.Portal.Props) {
  return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />;
}

/** What had focus before the toasts. */
const CameFromContext = React.createContext<React.RefObject<EventTarget | null> | null>(null);

/** Where the toasts appear: along the top on a phone, in the bottom corner on wider screens. */
function ToastViewport({
  className,
  onKeyDown,
  onFocus,
  ...props
}: Omit<ToastPrimitive.Viewport.Props, "className"> & { className?: string }) {
  const cameFrom = React.useRef<EventTarget>(null);
  return (
    <CameFromContext value={cameFrom}>
      <ToastPrimitive.Viewport
        data-slot="toast-viewport"
        className={cn(
          "group/toasts pointer-events-none fixed inset-x-4 top-[max(1rem,env(safe-area-inset-top))] z-60 outline-none [--side:1] sm:start-auto sm:end-6 sm:top-auto sm:bottom-6 sm:w-92 sm:[--side:-1]",
          className,
        )}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          // Escape is for the toast. A dialog under it would hear it too, and close.
          if (event.key === "Escape") event.stopPropagation();
        }}
        onFocus={(event) => {
          onFocus?.(event);
          const { currentTarget, relatedTarget } = event;
          if (!currentTarget.contains(relatedTarget)) cameFrom.current = relatedTarget;
        }}
        {...props}
      />
    </CameFromContext>
  );
}

function Toast({
  className,
  swipeDirection = ["up", "down", "left", "right"],
  ref,
  ...props
}: Omit<ToastPrimitive.Root.Props, "className"> & { className?: string }) {
  const root = React.useRef<HTMLDivElement>(null);
  const cameFrom = React.use(CameFromContext);
  React.useImperativeHandle(ref, () => root.current!);

  // Focus moves to the next toast, or back with F6. Someone who came with Tab would lose it.
  React.useLayoutEffect(
    () => () => {
      if (root.current?.contains(document.activeElement)) (cameFrom?.current as HTMLElement | null)?.focus();
    },
    [cameFrom],
  );

  return (
    <ToastPrimitive.Root
      ref={root}
      data-slot="toast"
      swipeDirection={swipeDirection}
      className={cn(
        "tb-popup pointer-events-auto absolute inset-x-0 top-0 z-[calc(100-var(--toast-index))] rounded-(--tb-radius-tile) text-base tracking-(--tb-tracking) select-none sm:top-auto sm:bottom-0",
        // Behind the first one, each toast is a little smaller and its edge sticks out by 10 px.
        "[--gap:0.75rem] [--shrink:calc(var(--toast-index)*0.05)] [--x:var(--toast-swipe-movement-x)] [--y:var(--toast-swipe-movement-y)]",
        "h-(--toast-frontmost-height,var(--toast-height)) origin-top [transform:translate(var(--x),calc(var(--y)+var(--side)*(var(--toast-index)*0.625rem+var(--shrink)*var(--toast-frontmost-height,0px))))_scale(calc(1-var(--shrink)))] sm:origin-bottom",
        "data-expanded:h-(--toast-height) data-expanded:[transform:translate(var(--x),calc(var(--y)+var(--side)*(var(--toast-offset-y)+var(--toast-index)*var(--gap))))]",
        // Fills the gap to the next toast, so moving the mouse across it doesn't close the stack.
        "after:absolute after:inset-x-0 after:bottom-full after:h-(--gap) sm:after:top-full sm:after:bottom-auto",
        "[transition:transform_200ms_ease-out,opacity_200ms_ease-out,height_150ms_ease-out] motion-reduce:[transition:none]",
        "data-limited:opacity-0 data-starting-style:[transform:translateY(calc(var(--side)*-1rem))]",
        "data-ending-style:data-[swipe-direction=down]:[--y:8rem] data-ending-style:data-[swipe-direction=left]:[--x:-100%] data-ending-style:data-[swipe-direction=right]:[--x:100%] data-ending-style:data-[swipe-direction=up]:[--y:-8rem]",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring group-focus-visible/toasts:outline-2 group-focus-visible/toasts:outline-offset-3 group-focus-visible/toasts:outline-tb-ring",
        className,
      )}
      {...props}
    />
  );
}

function ToastContent({
  className,
  ...props
}: Omit<ToastPrimitive.Content.Props, "className"> & { className?: string }) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn(
        "flex min-h-12 flex-wrap items-center gap-x-2.5 overflow-hidden py-[7px] ps-4 pe-[7px] transition-opacity duration-150 data-behind:opacity-0 data-expanded:opacity-100 motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

function ToastTitle({
  className,
  ...props
}: Omit<ToastPrimitive.Title.Props, "className"> & { className?: string }) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn("font-medium wrap-break-word", className)}
      {...props}
    />
  );
}

/** Text under the title. Without a title, it is shown in its place. */
function ToastDescription({
  className,
  ...props
}: Omit<ToastPrimitive.Description.Props, "className"> & { className?: string }) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn(
        "text-sm text-tb-ink-muted wrap-break-word first:text-base first:font-medium first:text-tb-ink",
        className,
      )}
      {...props}
    />
  );
}

/** An action button. It is only shown when the toast has `actionProps`. */
function ToastAction({
  className,
  render = <Button variant="secondary" size="sm" />,
  ...props
}: Omit<ToastPrimitive.Action.Props, "className"> & { className?: string }) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      render={render}
      className={cn("after:absolute after:-inset-1", className)}
      {...props}
    />
  );
}

function ToastClose({
  className,
  children,
  render = <Button variant="ghost" size="icon-sm" />,
  ...props
}: Omit<ToastPrimitive.Close.Props, "className"> & { className?: string }) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close toast"
      render={render}
      className={cn("after:absolute after:-inset-1", className)}
      {...props}
    >
      {children ?? <Icon path="m4 4 8 8M12 4l-8 8" />}
    </ToastPrimitive.Close>
  );
}

const icons: Record<string, string> = {
  success: "m5.25 8.25 2 2 3.5-4",
  info: "M8 7.5v3.25M8 5.25v.01",
  warning: "M8 4.75v3.5M8 10.75v.01",
  error: "m6 6 4 4M10 6l-4 4",
};

function ToastIcon({ type = "" }: { type?: string }) {
  if (type === "loading") {
    return (
      <Icon
        path="M14.25 8A6.25 6.25 0 0 0 8 1.75"
        className="animate-spin motion-reduce:animate-[spin_3s_linear_infinite]"
      >
        <circle cx="8" cy="8" r="6.25" opacity="0.25" />
      </Icon>
    );
  }
  if (!icons[type]) return null;
  return (
    <Icon path={icons[type]} className={type === "error" ? "text-tb-danger" : undefined}>
      <circle cx="8" cy="8" r="6.25" />
    </Icon>
  );
}

function ToastList({ closeLabel }: { closeLabel?: string }) {
  return useToastManager().toasts.map((item) => (
    <Toast
      key={item.id}
      toast={item}
      // The title names it. `toast.promise` only sets a description.
      aria-label={!item.title && typeof item.description === "string" ? item.description : undefined}
    >
      <ToastContent>
        <ToastIcon type={item.type} />
        {/* As narrow as its longest word. With larger text, the buttons go below it. */}
        <div className="max-w-[calc(100%-2rem)] min-w-min flex-1 py-1">
          <ToastTitle />
          <ToastDescription />
        </div>
        <div className="ms-auto flex shrink-0 items-center gap-1">
          <ToastAction />
          <ToastClose aria-label={closeLabel} />
        </div>
      </ToastContent>
    </Toast>
  ));
}

/**
 * Shows every toast. Put one in the root layout, next to your page.
 *
 * With `children` it is also a provider, so you can use `useToastManager` inside it.
 */
function Toaster({
  children,
  toastManager = toast,
  label = "Notifications",
  closeLabel = "Close toast",
  ...props
}: ToastPrimitive.Provider.Props & {
  /** The name of the region with the toasts, for screen readers. */
  label?: string;
  /** The name of the close buttons for screen readers. */
  closeLabel?: string;
}) {
  const first = useFirstToaster(toastManager, Boolean(children));
  // A second one without children would only show every toast twice.
  if (!first && !children) return null;
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}
      {first ? (
        <ToastPortal>
          <ToastViewport aria-label={label}>
            <ToastList closeLabel={closeLabel} />
          </ToastViewport>
        </ToastPortal>
      ) : null}
    </ToastProvider>
  );
}

const toasters = new WeakMap<object, ((first: boolean) => void)[]>();

/** Whether this Toaster shows the toasts of its manager. One with children goes before the others. */
function useFirstToaster(manager: object, hasChildren: boolean) {
  const [first, setFirst] = React.useState(true);
  React.useLayoutEffect(() => {
    const list = toasters.get(manager) ?? [];
    const update = () => list.forEach((set) => set(set === list[0]));
    toasters.set(manager, list);
    if (hasChildren) list.unshift(setFirst);
    else list.push(setFirst);
    update();
    return () => {
      list.splice(list.indexOf(setFirst), 1);
      update();
    };
  }, [manager, hasChildren]);
  return first;
}

function Icon({
  path,
  className,
  children,
}: {
  path: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      data-slot={children ? "toast-icon" : undefined}
      className={cn(children ? "size-4.5 shrink-0" : "size-4", className)}
    >
      {children}
      <path d={path} />
    </svg>
  );
}

export {
  Toaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
};
