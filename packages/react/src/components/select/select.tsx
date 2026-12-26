"use client";

import type * as React from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { cn } from "cn";
import { useFormReset } from "@/registry/throwbackui/hooks/use-form-reset";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/**
 * Holds the value and draws nothing itself. Pass `items`, so the button shows the label of the
 * chosen option, on the server too. Without it, the button shows the raw value.
 */
function Select<Value, Multiple extends boolean | undefined = false>({
  inputRef,
  ...props
}: SelectPrimitive.Root.Props<Value, Multiple>) {
  const [key, resetRef] = useFormReset(inputRef);
  return <SelectPrimitive.Root key={key} inputRef={resetRef} {...props} />;
}

/** The button that opens the list. It looks like an Input. */
function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: Omit<SelectPrimitive.Trigger.Props, "className"> & {
  className?: string;
  /** The height: 40 px like an Input, or 32 px for crowded places. */
  size?: "sm" | "default";
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "flex w-fit max-w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-(--tb-radius-field) border border-tb-edge-strong bg-tb-surface text-start tracking-(--tb-tracking) whitespace-nowrap text-tb-ink transition-[border-color] duration-120 select-none data-[size=default]:h-10 data-[size=default]:ps-3.5 data-[size=default]:pe-3 data-[size=default]:text-base data-[size=sm]:h-8 data-[size=sm]:ps-3 data-[size=sm]:pe-2.5 data-[size=sm]:text-[0.9375rem]",
        "focus-visible:border-tb-ring focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-tb-ring data-placeholder:text-tb-ink-muted",
        "data-disabled:cursor-not-allowed data-disabled:bg-tb-sunken data-disabled:text-tb-ink-muted data-readonly:cursor-default",
        "aria-invalid:border-tb-danger aria-invalid:ring-1 aria-invalid:ring-tb-danger aria-invalid:focus-visible:outline-tb-danger motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={<Chevron className="size-4 shrink-0 text-tb-ink-muted" />}
      />
    </SelectPrimitive.Trigger>
  );
}

/** The label of the chosen option, or `placeholder` when there is none. */
function SelectValue({
  className,
  ...props
}: Omit<SelectPrimitive.Value.Props, "className"> & { className?: string }) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("min-w-0 flex-1", oneLine, className)}
      {...props}
    />
  );
}

/** The list. It opens over the button with the chosen option in the same place, if there is room. */
function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: Omit<SelectPrimitive.Popup.Props, "className"> &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  > & { className?: string }) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        collisionPadding={8}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          className={cn(
            "tb-popup relative max-w-[min(var(--available-width),24rem)] min-w-[max(var(--anchor-width),9rem)] overflow-hidden rounded-(--tb-radius-tile) text-base tracking-(--tb-tracking) outline-none motion-reduce:transition-none",
            // Opening over the button, it only fades, so the chosen option stays exactly in place.
            "data-[side=none]:min-w-[max(var(--anchor-width)+6px,9rem)] data-[side=none]:scale-100",
            className,
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List className="relative max-h-(--available-height) scroll-py-7 overflow-y-auto overscroll-contain p-[5px]">
            {children}
          </SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

/** Options that belong together. Start it with a SelectLabel. */
function SelectGroup({
  className,
  ...props
}: Omit<SelectPrimitive.Group.Props, "className"> & { className?: string }) {
  return <SelectPrimitive.Group data-slot="select-group" className={className} {...props} />;
}

/** The heading of a SelectGroup. */
function SelectLabel({
  className,
  ...props
}: Omit<SelectPrimitive.GroupLabel.Props, "className"> & { className?: string }) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn("px-3 pt-2 pb-1 text-sm text-tb-ink-muted", className)}
      {...props}
    />
  );
}

/** One option. A check mark shows that it is chosen. */
function SelectItem({
  className,
  children,
  ...props
}: Omit<SelectPrimitive.Item.Props, "className"> & { className?: string }) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "flex min-h-10 cursor-default items-center gap-2 rounded-[calc(var(--tb-radius-tile)-6px)] px-3 text-base outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-tb-track forced-colors:data-highlighted:bg-[Highlight] forced-colors:data-highlighted:text-[HighlightText] forced-colors:data-highlighted:forced-color-adjust-none",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className={cn("min-w-0 flex-1", oneLine)}>
        {children}
      </SelectPrimitive.ItemText>
      {/* Takes up its space on every row, so choosing one doesn't move the text. */}
      <span className="flex size-4 shrink-0 items-center justify-center">
        <SelectPrimitive.ItemIndicator
          render={
            <Icon className="size-4">
              <path d="m3.5 8.5 3 3 6-7" />
            </Icon>
          }
        />
      </span>
    </SelectPrimitive.Item>
  );
}

/** A thin line between groups. */
function SelectSeparator({
  className,
  ...props
}: Omit<SelectPrimitive.Separator.Props, "className"> & { className?: string }) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none mx-3 my-[5px] border-t border-tb-line", className)}
      {...props}
    />
  );
}

/** Shown at the top of a long list. SelectContent already has it. */
function SelectScrollUpButton({
  className,
  ...props
}: Omit<SelectPrimitive.ScrollUpArrow.Props, "className"> & { className?: string }) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn("top-0", scrollButton, className)}
      {...props}
    >
      <Chevron className="size-4 rotate-180" />
    </SelectPrimitive.ScrollUpArrow>
  );
}

/** Shown at the bottom of a long list. SelectContent already has it. */
function SelectScrollDownButton({
  className,
  ...props
}: Omit<SelectPrimitive.ScrollDownArrow.Props, "className"> & { className?: string }) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn("bottom-0", scrollButton, className)}
      {...props}
    >
      <Chevron className="size-4" />
    </SelectPrimitive.ScrollDownArrow>
  );
}

const scrollButton =
  "z-10 flex h-7 w-full cursor-default items-center justify-center bg-tb-surface text-tb-ink-muted";

/** Long text ends in an ellipsis. An icon in front of it stays on the same line. */
const oneLine = "truncate [&_svg]:me-2 [&_svg]:inline-block [&_svg]:size-4 [&_svg]:align-[-0.15em]";

function Chevron(props: React.ComponentProps<"svg">) {
  return (
    <Icon {...props}>
      <path d="m4 6 4 4 4-4" />
    </Icon>
  );
}

function Icon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    />
  );
}

export {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
};
