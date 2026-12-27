"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { cn } from "cn";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/registry/throwbackui/ui/dialog";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/throwbackui/ui/input-group";
import { useEarlyText } from "@/registry/throwbackui/hooks/use-early-text";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

type Filter = (value: string, search: string, keywords?: string[]) => number;

const CommandContext = React.createContext<{
  label?: string;
  search: string;
  setSearch: (search: string) => void;
  onSearch: React.RefObject<((search: string) => void) | undefined>;
  matches: (value: string, keywords?: string[]) => boolean;
  /** Counts an item while it is shown. */
  count: () => () => void;
  isEmpty: boolean;
  status: HTMLElement | null;
  setStatus: (element: HTMLElement | null) => void;
} | null>(null);

function useCommand() {
  const context = React.use(CommandContext);
  if (!context) throw new Error("Not in a Command");
  return context;
}

// Base UI keeps naming the last highlighted item after the list is empty.
const noHighlight = { "aria-activedescendant": undefined };

/** Contains the input and the list, and filters the items. */
function Command({
  className,
  label,
  loop = false,
  shouldFilter = true,
  filter,
  onValueChange,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** The accessible name of the input. */
  label?: string;
  /** Goes from the last item to the first with the arrow keys, and back. */
  loop?: boolean;
  /** Set it to `false` to filter the items yourself. */
  shouldFilter?: boolean;
  /** Decides whether an item matches. Return 0 to hide it. */
  filter?: Filter;
  /** Called with the value of the highlighted item when it changes. */
  onValueChange?: (value: string) => void;
}) {
  const [search, setSearch] = React.useState("");
  const [shown, setShown] = React.useState(0);
  const [ready, setReady] = React.useState(false);
  const [status, setStatus] = React.useState<HTMLElement | null>(null);
  const onSearch = React.useRef<(search: string) => void>(undefined);
  const { contains } = Autocomplete.useFilter({ sensitivity: "base" });
  React.useEffect(() => setReady(true), []);

  const count = React.useCallback(() => {
    setShown((last) => last + 1);
    return () => setShown((last) => last - 1);
  }, []);

  const context = React.useMemo(() => {
    const query = search.trim();
    return {
      label,
      search,
      setSearch,
      onSearch,
      matches: (value: string, keywords: string[] = []) => {
        if (!shouldFilter || !query) return true;
        if (filter) return filter(value, query, keywords) > 0;
        const text = [value, ...keywords].join(" ");
        return query.split(/\s+/).every((word) => contains(text, word));
      },
      count,
      isEmpty: ready && shown === 0,
      status,
      setStatus,
    };
  }, [label, search, shouldFilter, filter, contains, count, ready, shown, status]);

  return (
    <CommandContext value={context}>
      <Autocomplete.Root
        inline
        open
        autoHighlight="always"
        keepHighlight
        loopFocus={loop}
        filter={null}
        value={search}
        onValueChange={(next) => {
          setSearch(next);
          onSearch.current?.(next);
        }}
        onItemHighlighted={(value) => {
          if (value !== undefined) onValueChange?.(value as string);
        }}
      >
        <div
          data-slot="command"
          className={cn(
            "flex max-h-full min-h-0 w-full flex-col overflow-hidden rounded-(--tb-radius-tile) border border-tb-edge bg-tb-surface text-base tracking-(--tb-tracking) text-tb-ink",
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </Autocomplete.Root>
    </CommandContext>
  );
}

/** A Command in a Dialog. Open it with state, from a button or a shortcut. */
function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = false,
  closeLabel,
  ...props
}: Omit<React.ComponentProps<typeof Dialog>, "children"> & {
  /** Names the dialog for screen readers. */
  title?: string;
  /** Describes the dialog for screen readers. */
  description?: string;
  className?: string;
  /** Shows a close button in the top corner. */
  showCloseButton?: boolean;
  /** The name of the close button for screen readers. */
  closeLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog {...props}>
      <DialogContent
        {...{ showCloseButton, closeLabel }}
        className={cn(
          // It keeps its place while the list gets shorter.
          "mt-[12cqh] max-h-[calc(100%-12cqh)] max-w-lg gap-0 self-start overflow-hidden rounded-(--tb-radius-tile) p-0 *:border-0",
          className,
        )}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">{description}</DialogDescription>
        {children}
      </DialogContent>
    </Dialog>
  );
}

/** The search field. It keeps focus while the arrow keys move through the items. */
function CommandInput({
  className,
  value,
  onValueChange,
  onKeyDown,
  ref,
  ...props
}: Omit<Autocomplete.Input.Props, "className" | "value"> & {
  className?: string;
  /** The controlled search text. */
  value?: string;
  /** Called when the search text changes. */
  onValueChange?: (search: string) => void;
}) {
  const { label, setSearch, onSearch, isEmpty } = useCommand();
  const early = useEarlyText();
  React.useImperativeHandle(ref, () => early.current!);
  React.useLayoutEffect(() => {
    onSearch.current = onValueChange;
    if (value !== undefined) setSearch(value);
  });

  return (
    <div data-slot="command-input-wrapper" className="shrink-0 p-[5px] pb-0">
      <InputGroup className="rounded-[calc(var(--tb-radius-tile)-6px)]">
        <InputGroupAddon>
          <Icon d="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10Zm3.6-1.4L14 14" />
        </InputGroupAddon>
        <Autocomplete.Input
          ref={early}
          aria-label={label}
          {...(isEmpty && noHighlight)}
          render={<InputGroupInput className={className} />}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            // Base UI would run the highlighted item.
            if (event.key === " ") event.preventBaseUIHandler();
          }}
          {...props}
        />
      </InputGroup>
    </div>
  );
}

/** Contains the items and scrolls. */
function CommandList({
  className,
  ...props
}: Omit<Autocomplete.List.Props, "className" | "children"> & {
  className?: string;
  children?: React.ReactNode;
}) {
  const { isEmpty, setStatus } = useCommand();
  return (
    <>
      <Autocomplete.List
        data-slot="command-list"
        aria-label="Suggestions"
        {...(isEmpty && noHighlight)}
        className={cn(
          "max-h-80 min-h-0 scroll-py-[5px] overflow-y-auto p-[5px] outline-none",
          isEmpty && "p-0",
          className,
        )}
        {...props}
      />
      {/* A listbox can only contain options, so the message goes here. */}
      <div ref={setStatus} role="status" />
    </>
  );
}

/** The message when nothing matches. Screen readers announce it. */
function CommandEmpty({ className, ...props }: React.ComponentProps<"div">) {
  const { isEmpty, status } = useCommand();
  if (!isEmpty || !status) return null;
  return createPortal(
    <div
      data-slot="command-empty"
      className={cn("px-4 py-6 text-center text-tb-ink-muted", className)}
      {...props}
    />,
    status,
  );
}

/** Groups related items. It is hidden while none of its items match. */
function CommandGroup({
  className,
  heading,
  children,
  ...props
}: Omit<Autocomplete.Group.Props, "className"> & {
  className?: string;
  /** Names the group. */
  heading?: React.ReactNode;
}) {
  return (
    <Autocomplete.Group
      data-slot="command-group"
      className={cn("not-has-[[role=option]]:hidden", className)}
      {...props}
    >
      {heading ? (
        <Autocomplete.GroupLabel
          data-slot="command-group-heading"
          className="px-3 pt-2 pb-1 text-sm text-tb-ink-muted"
        >
          {heading}
        </Autocomplete.GroupLabel>
      ) : null}
      {children}
    </Autocomplete.Group>
  );
}

/** A thin line between groups. It is hidden while the user searches. */
function CommandSeparator({
  className,
  alwaysRender = false,
  ...props
}: Omit<Autocomplete.Separator.Props, "className"> & {
  className?: string;
  /** Keeps the line while the user searches. */
  alwaysRender?: boolean;
}) {
  const { search } = useCommand();
  if (search && !alwaysRender) return null;
  return (
    <Autocomplete.Separator
      data-slot="command-separator"
      className={cn("mx-3 my-[5px] border-t border-tb-line", className)}
      {...props}
    />
  );
}

/** One command. */
function CommandItem({
  className,
  children,
  value,
  keywords,
  onSelect,
  onClick,
  forceMount = false,
  ref,
  ...props
}: Omit<Autocomplete.Item.Props, "className" | "onSelect" | "value"> & {
  className?: string;
  /** Identifies the item and is what the search looks at. It is the text of the item by default. */
  value?: string;
  /** Other words that find the item. */
  keywords?: string[];
  /** Called with the value when the item is clicked or chosen with Enter. */
  onSelect?: (value: string) => void;
  /** Keeps the item in the list, whatever the user searches for. */
  forceMount?: boolean;
  /** Shows a check mark at the end. */
  "data-checked"?: boolean | "true" | "false";
}) {
  const { matches, count } = useCommand();
  const element = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => element.current!);
  const [text, setText] = React.useState("");
  const own = value ?? text;
  // The text is only known once the item has been on the page.
  const isShown = forceMount || !own || matches(own, keywords);

  React.useLayoutEffect(() => {
    if (element.current) setText(textOf(element.current));
  });
  React.useLayoutEffect(() => (isShown ? count() : undefined), [isShown, count]);

  if (!isShown) return null;
  return (
    <Autocomplete.Item
      ref={element}
      data-slot="command-item"
      aria-checked={props["data-checked"]}
      value={own}
      onClick={(event) => {
        onClick?.(event);
        onSelect?.(own);
      }}
      className={cn(
        "tb-row group/row flex min-h-10 cursor-default items-center gap-2.5 rounded-[calc(var(--tb-radius-tile)-6px)] px-[11px] py-1.5 wrap-anywhere outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:tb-satin data-highlighted:tb-row-on [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
      <Icon d="m3 8.5 3.5 3.5L13 4.5" className="ms-auto hidden group-data-[checked=true]/row:block" />
    </Autocomplete.Item>
  );
}

/** Displays a keyboard shortcut. It doesn't handle the key press. */
function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ms-auto shrink-0 ps-4 text-sm text-tb-ink-muted forced-colors:text-inherit",
        className,
      )}
      {...props}
    />
  );
}

/** The text of an item, without its shortcut. */
function textOf(element: HTMLElement) {
  const copy = element.cloneNode(true) as HTMLElement;
  copy.querySelector("[data-slot=command-shortcut]")?.remove();
  return copy.textContent.trim();
}

function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={d} />
    </svg>
  );
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
};
