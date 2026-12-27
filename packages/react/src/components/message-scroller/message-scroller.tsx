"use client";

import * as React from "react";
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { cn } from "cn";
import { Button } from "@/registry/throwbackui/ui/button";
import { ScrollBar } from "@/registry/throwbackui/ui/scroll-area";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

type MessageScrollerDefaultScrollPosition = "start" | "end" | "last-anchor";

type Options = {
  /** Keeps the newest text in view while a response streams in, as long as the user is at the end. */
  autoScroll?: boolean;
  /** Where a conversation opens. `last-anchor` is the last row with `scrollAnchor`. */
  defaultScrollPosition?: MessageScrollerDefaultScrollPosition;
  /** How close to the start or the end still counts as being there, in pixels. */
  scrollEdgeThreshold?: number;
  /** How much of the row before a new `scrollAnchor` row stays visible, in pixels. */
  scrollPreviousItemPeek?: number;
  /** The space above a row that is scrolled to, in pixels. */
  scrollMargin?: number;
};

type MessageScrollerScrollAlign = "start" | "center" | "end" | "nearest";
/** `align` and `scrollMargin` are for `scrollToMessage`. The other two commands ignore them. */
type MessageScrollerScrollOptions = {
  align?: MessageScrollerScrollAlign;
  behavior?: ScrollBehavior;
  scrollMargin?: number;
};
type MessageScrollerScrollable = { start: boolean; end: boolean };
type MessageScrollerVisibilityState = { currentAnchorId: string | null; visibleMessageIds: string[] };

/** A value that components can subscribe to. It only changes when its content does. */
function createValue<T>(value: T) {
  const listeners = new Set<() => void>();
  return {
    listeners,
    get: () => value,
    set(next: T) {
      if (JSON.stringify(next) === JSON.stringify(value)) return;
      value = next;
      // React would also render the new text of the app right now. During the ResizeObserver, that
      // changes the size it has just reported, and the browser logs an error.
      requestAnimationFrame(() => listeners.forEach((listener) => listener()));
    },
  };
}

/** Moves the viewport outside of React, so that scrolling and streaming don't render the rows again. */
function createScroller(options: React.RefObject<Required<Options>>) {
  let viewport: HTMLElement | undefined;
  let content: HTMLElement | undefined;
  let opened = false;
  // True at the newest message, until the user scrolls up.
  let following = true;
  // What the last look at the page found, to compare the next one with.
  let top = 0;
  let end = 0;
  let height = 0;
  let last: Element | null = null;
  let held: HTMLElement | undefined;
  let heldAt = 0;
  // The row that has to fit at the top, even if there is little below it.
  let room: { row: HTMLElement; margin: number } | undefined;
  let queued: [string, MessageScrollerScrollOptions?] | undefined;

  const preserve = { current: true };
  const scrollable = createValue<MessageScrollerScrollable>({ start: false, end: false });
  const visibility = createValue<MessageScrollerVisibilityState>({ currentAnchorId: null, visibleMessageIds: [] });

  const rows = () => (content ? ([...content.children] as HTMLElement[]) : []);
  const isAnchor = (row: HTMLElement) => row.dataset.scrollAnchor === "true";
  const lastAnchor = () => rows().filter(isAnchor).at(-1);
  const box = (element: Element) => element.getBoundingClientRect();
  const maximum = () => viewport!.scrollHeight - viewport!.clientHeight;

  function go(next: number, behavior: ScrollBehavior = "auto") {
    const still = behavior === "smooth" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    viewport!.scrollTo({ top: next, behavior: still ? "auto" : behavior });
  }

  function makeRoom() {
    if (!room?.row.isConnected) room = undefined;
    const needed = room
      ? parseFloat(getComputedStyle(content!).paddingTop) + box(room.row).top - box(rows()[0]!).top - room.margin + viewport!.clientHeight
      : 0;
    // A minimum height would hide from the ResizeObserver that something in the list has changed.
    content!.style.marginBottom = `${Math.max(0, needed - box(content!).height)}px`;
  }

  function place(row: HTMLElement, align: MessageScrollerScrollAlign | undefined, margin: number, behavior?: ScrollBehavior) {
    if (align === "start") {
      room = { row, margin };
      makeRoom();
    }
    const now = viewport!.scrollTop;
    const start = now + box(row).top - box(viewport!).top - margin;
    const bottom = now + box(row).bottom - box(viewport!).bottom + margin;
    const next =
      align === "center" ? (start + bottom) / 2
      : align === "end" ? bottom
      : align === "nearest" ? Math.min(start, Math.max(now, bottom))
      : start;
    following = next >= maximum() - 1;
    go(next, behavior);
  }

  /** Remembers the first message in view, and tells everyone who listens what is in view. */
  function look() {
    const view = box(viewport!);
    const all = rows();
    top = viewport!.scrollTop;
    end = maximum();
    height = viewport!.clientHeight;
    last = all.at(-1) ?? null;

    let from = 0;
    for (let to = all.length; from < to; ) {
      const middle = (from + to) >> 1;
      if (box(all[middle]!).bottom <= view.top) from = middle + 1;
      else to = middle;
    }
    // A "Load earlier" row stays at the top, so it can't show where the user was.
    held = all.slice(from).find((row) => row.dataset.messageId) ?? all[from];
    heldAt = held ? box(held).top - view.top : 0;

    const { scrollEdgeThreshold, scrollMargin, scrollPreviousItemPeek } = options.current;
    scrollable.set({
      start: top > scrollEdgeThreshold,
      end: !!last && box(last).bottom - view.bottom > scrollEdgeThreshold,
    });
    const edges = Object.entries(scrollable.get()).flatMap(([edge, more]) => (more ? edge : []));
    for (const element of [viewport!, viewport!.closest("[data-slot=message-scroller]")]) {
      if (edges.length) element?.setAttribute("data-scrollable", edges.join(" "));
      else element?.removeAttribute("data-scrollable");
    }

    if (!visibility.listeners.size) return;
    const line = view.top + scrollMargin + scrollPreviousItemPeek;
    const messages = all.filter((row) => row.dataset.messageId);
    visibility.set({
      currentAnchorId:
        messages.filter((row) => isAnchor(row) && box(row).top <= line + 1).at(-1)?.dataset.messageId ?? null,
      visibleMessageIds: messages
        .filter((row) => box(row).bottom > line && box(row).top < view.bottom)
        .map((row) => row.dataset.messageId!),
    });
  }

  function open() {
    if (rows().length) {
      opened = true;
      const { defaultScrollPosition: position, scrollMargin, scrollPreviousItemPeek } = options.current;
      if (!queued || !scrollToMessage(...queued)) {
        const anchor = position === "last-anchor" && lastAnchor();
        if (anchor) go(box(anchor).top - box(viewport!).top - scrollMargin - scrollPreviousItemPeek);
        else if (position !== "start") go(maximum());
      }
      queued = undefined;
      following = viewport!.scrollTop >= maximum() - 1;
    }
    viewport!.removeAttribute("data-pending-scroll");
    look();
  }

  /** Runs before the browser paints a new row, or a row or a viewport of another size. */
  function update(added: Node[] = []) {
    if (!opened) return open();
    makeRoom();
    const { autoScroll, scrollMargin, scrollPreviousItemPeek } = options.current;
    const anchor = lastAnchor();
    const isNew =
      anchor &&
      added.includes(anchor) &&
      // Older messages that were loaded above the conversation don't start a new turn.
      !(last?.isConnected && last.compareDocumentPosition(anchor) & Node.DOCUMENT_POSITION_PRECEDING);

    if (isNew) {
      place(anchor, "start", scrollMargin + scrollPreviousItemPeek, "smooth");
    } else if (following && (autoScroll || viewport!.clientHeight !== height)) {
      if (maximum() !== end) go(maximum());
    } else if (preserve.current && held?.isConnected) {
      const moved = box(held).top - box(viewport!).top - heldAt;
      if (Math.abs(moved) >= 1) go(viewport!.scrollTop + moved);
    }
    look();
  }

  /** New text would cancel the scrolling before it starts, so the wish to go up is enough. */
  function onUp(event: Event) {
    const { deltaY, key, shiftKey } = event as WheelEvent & KeyboardEvent;
    if (top > 0 && (deltaY < 0 || /Up$|Home/.test(key) || (shiftKey && key === " "))) following = false;
  }

  function onScroll() {
    const now = viewport!.scrollTop;
    const most = maximum();
    // A list that got shorter also moves up, but the user didn't.
    if (now < top && most >= end) following = false;
    else if (most - now <= 1 || (now > top && most - now <= options.current.scrollEdgeThreshold)) following = true;
    if (most === end) return look();
    // Text came in since the last look, and the ResizeObserver only runs after this event.
    heldAt -= now - top;
    update();
  }

  function scrollToMessage(
    id: string,
    { align = "start", behavior, scrollMargin = options.current.scrollMargin }: MessageScrollerScrollOptions = {},
  ) {
    const row = rows().find((other) => other.dataset.messageId === id);
    if (row && opened) place(row, align, scrollMargin, behavior);
    else if (!opened) queued = [id, { align, behavior, scrollMargin }];
    return !!row || !opened;
  }

  return {
    preserve,
    scrollable,
    visibility,
    look: () => viewport && look(),
    focus: () => viewport?.focus({ preventScroll: true }),
    connect(element: HTMLElement) {
      content = element;
      viewport = element.closest<HTMLElement>("[data-slot=message-scroller-viewport]")!;
      const sizes = new ResizeObserver(() => update());
      sizes.observe(content);
      sizes.observe(viewport);
      const children = new MutationObserver((records) =>
        update(records.flatMap((record) => [...record.addedNodes])),
      );
      children.observe(content, { childList: true });
      const listeners = new AbortController();
      const passive = { passive: true, signal: listeners.signal };
      viewport.addEventListener("scroll", onScroll, passive);
      viewport.addEventListener("wheel", onUp, passive);
      viewport.addEventListener("keydown", onUp, passive);
      update();
      return () => {
        sizes.disconnect();
        children.disconnect();
        listeners.abort();
        viewport = content = room = undefined;
        opened = false;
      };
    },
    commands: {
      /** Scrolls to a row by its `messageId`. Returns false if there is no such row. */
      scrollToMessage,
      /** Scrolls to the newest message, and follows it again with `autoScroll`. */
      scrollToEnd({ behavior }: MessageScrollerScrollOptions = {}) {
        if (!viewport) return false;
        following = true;
        go(maximum(), behavior);
        return true;
      },
      /** Scrolls to the first message. */
      scrollToStart({ behavior }: MessageScrollerScrollOptions = {}) {
        if (!viewport) return false;
        go(0, behavior);
        return true;
      },
    },
  };
}

const ScrollerContext = React.createContext<ReturnType<typeof createScroller> | null>(null);

function useScroller() {
  const scroller = React.use(ScrollerContext);
  if (!scroller) throw new Error("The parts of MessageScroller have to be inside <MessageScrollerProvider>.");
  return scroller;
}

/** Holds the scroll behavior. The hooks work anywhere inside it. */
function MessageScrollerProvider({
  children,
  autoScroll = false,
  defaultScrollPosition = "end",
  scrollEdgeThreshold = 8,
  scrollPreviousItemPeek = 64,
  scrollMargin = 0,
}: Options & { children?: React.ReactNode }) {
  const next = { autoScroll, defaultScrollPosition, scrollEdgeThreshold, scrollPreviousItemPeek, scrollMargin };
  const options = React.useRef(next);
  const [scroller] = React.useState(() => createScroller(options));
  React.useInsertionEffect(() => {
    options.current = next;
  });
  return (
    <ScrollerContext value={scroller}>
      <PositionContext value={defaultScrollPosition}>{children}</PositionContext>
    </ScrollerContext>
  );
}

const PositionContext = React.createContext<MessageScrollerDefaultScrollPosition>("end");

/** The frame. It fills its parent, so give the parent a height. It includes the scroll bar. */
function MessageScroller({
  className,
  children,
  ...props
}: Omit<ScrollAreaPrimitive.Root.Props, "className"> & { className?: string }) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="message-scroller"
      className={cn(
        "group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden",
        className,
      )}
      {...props}
    >
      {children}
      <ScrollBar />
    </ScrollAreaPrimitive.Root>
  );
}

/** The part that scrolls. */
function MessageScrollerViewport({
  className,
  preserveScrollOnPrepend = true,
  ...props
}: Omit<ScrollAreaPrimitive.Viewport.Props, "className"> & {
  className?: string;
  /** Keeps the text in place when older messages load above it, or when a picture above it loads. */
  preserveScrollOnPrepend?: boolean;
}) {
  const { preserve } = useScroller();
  const position = React.use(PositionContext);
  React.useInsertionEffect(() => {
    preserve.current = preserveScrollOnPrepend;
  });
  return (
    <ScrollAreaPrimitive.Viewport
      data-slot="message-scroller-viewport"
      data-pending-scroll={position === "start" ? undefined : ""}
      role="region"
      aria-label="Messages"
      className={cn(
        "min-h-0 w-full flex-1 rounded-[inherit] [overflow-anchor:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-tb-ring data-pending-scroll:invisible",
        className,
      )}
      {...props}
    />
  );
}

/** The list of messages. Every child should be a MessageScrollerItem. */
function MessageScrollerContent({
  className,
  style,
  ...props
}: React.ComponentProps<"div">) {
  const { connect } = useScroller();
  const own = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => connect(own.current!), [connect]);
  return (
    <ScrollAreaPrimitive.Content
      data-slot="message-scroller-content"
      role="log"
      aria-relevant="additions"
      className={cn("flex h-max min-h-full flex-col gap-6 p-4", className)}
      style={{ minWidth: 0, ...style }}
      render={<div ref={own} />}
      {...props}
    />
  );
}

/** One row: a message, a date, a typing indicator or a button that loads older messages. */
function MessageScrollerItem({
  className,
  messageId,
  scrollAnchor = false,
  ...props
}: React.ComponentProps<"div"> & {
  /** A stable id. `scrollToMessage` and `useMessageScrollerVisibility` use it. */
  messageId?: string;
  /** Marks the start of a turn. When the row is added, it scrolls to the top. Usually the user's message. */
  scrollAnchor?: boolean;
}) {
  return (
    <div
      data-slot="message-scroller-item"
      data-message-id={messageId}
      data-scroll-anchor={scrollAnchor}
      className={cn("flex min-w-0 shrink-0 flex-col", className)}
      {...props}
    />
  );
}

/** A button that scrolls to the end or the start. It is hidden when the user is already there. */
function MessageScrollerButton({
  className,
  children,
  direction = "end",
  behavior = "smooth",
  variant = "secondary",
  size = "icon-sm",
  onClick,
  ...props
}: React.ComponentProps<typeof Button> & {
  /** Where it scrolls to. */
  direction?: "start" | "end";
  /** `smooth` animates the scrolling, unless the user prefers reduced motion. */
  behavior?: ScrollBehavior;
}) {
  const { commands, focus } = useScroller();
  const active = useMessageScrollerScrollable()[direction];
  return (
    <Button
      data-slot="message-scroller-button"
      data-direction={direction}
      data-active={active}
      inert={!active}
      variant={variant}
      size={size}
      className={cn(
        "absolute start-1/2 z-10 -translate-x-1/2 transition-[opacity,scale,translate,filter] duration-200 after:absolute after:-inset-1 rtl:translate-x-1/2 data-[active=false]:scale-95 data-[active=false]:opacity-0 data-[direction=end]:bottom-4 data-[direction=start]:top-4 data-[direction=end]:data-[active=false]:translate-y-2 data-[direction=start]:data-[active=false]:-translate-y-2 data-[direction=start]:[&_svg]:rotate-180",
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        // The button is about to disappear, and focus with it.
        if (document.activeElement === event.currentTarget) focus();
        commands[direction === "end" ? "scrollToEnd" : "scrollToStart"]({ behavior });
      }}
      {...props}
    >
      {children ?? (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 3v10M3.75 8.75 8 13l4.25-4.25" />
          </svg>
          <span className="sr-only">{direction === "end" ? "Scroll to end" : "Scroll to start"}</span>
        </>
      )}
    </Button>
  );
}

/** Commands for buttons, search results and links outside the list. */
function useMessageScroller() {
  return useScroller().commands;
}

/** Whether there is more to see before the start or after the end of the viewport. */
function useMessageScrollerScrollable() {
  const { scrollable } = useScroller();
  return useValue(scrollable);
}

/** The turn the user is reading, and the messages in view. */
function useMessageScrollerVisibility() {
  const { visibility, look } = useScroller();
  return useValue(visibility, look);
}

function useValue<T>({ listeners, get }: ReturnType<typeof createValue<T>>, start?: () => void) {
  const subscribe = React.useCallback(
    (listener: () => void) => {
      listeners.add(listener);
      start?.();
      return () => void listeners.delete(listener);
    },
    [listeners, start],
  );
  return React.useSyncExternalStore(subscribe, get, get);
}

export {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
  type MessageScrollerDefaultScrollPosition,
  type MessageScrollerScrollable,
  type MessageScrollerScrollAlign,
  type MessageScrollerScrollOptions,
  type MessageScrollerVisibilityState,
};
