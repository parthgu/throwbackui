"use client";

import * as React from "react";
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { cn } from "cn";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/throwbackui/ui/input-group";
import { useEarlyText } from "@/registry/throwbackui/hooks/use-early-text";
import { useFormReset } from "@/registry/throwbackui/hooks/use-form-reset";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/**
 * Manages the value and the search, and renders no element. Pass the options as `items`, so it can
 * filter them.
 */
function Combobox<Value, Multiple extends boolean | undefined = false, Item = Value>({
  inputRef,
  ...props
}: ComboboxPrimitive.Root.Props<Value, Multiple, Item>) {
  const [key, resetRef] = useFormReset(inputRef);
  return <ComboboxPrimitive.Root key={key} inputRef={resetRef} {...props} />;
}

/** The label of the selected option. With a function as its child, it receives the value. */
function ComboboxValue(props: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value {...props} />;
}

// The field already shows that it is open or wrong, so the arrow in it stays the same.
const arrow =
  "aria-expanded:not-hover:border-transparent aria-expanded:not-hover:bg-transparent aria-invalid:border-transparent aria-invalid:[--tb-elevation:0_0_transparent]";

const field =
  "flex h-10 w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-(--tb-radius-field) border border-tb-edge-strong bg-tb-surface ps-3.5 pe-3 text-start text-base tracking-(--tb-tracking) text-tb-ink transition-[border-color] duration-120 select-none focus-visible:border-tb-ring focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-tb-ring data-placeholder:text-tb-ink-muted data-disabled:cursor-not-allowed data-disabled:bg-tb-disabled data-disabled:text-tb-ink-muted aria-invalid:border-tb-danger aria-invalid:ring-1 aria-invalid:ring-tb-danger aria-invalid:focus-visible:outline-tb-danger motion-reduce:transition-none";

/**
 * A button that opens the list, for a ComboboxInput inside the ComboboxContent. It looks like a
 * Select. With `render`, it takes the look of that element.
 */
function ComboboxTrigger({
  className,
  children,
  ...props
}: Omit<ComboboxPrimitive.Trigger.Props, "className"> & { className?: string }) {
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      className={cn(!props.render && field, className)}
      {...props}
    >
      {props.render ? children : <span className="min-w-0 flex-1 truncate">{children}</span>}
      <Icon d="m4 6 4 4 4-4" className="size-4 shrink-0 text-tb-ink-muted" />
    </ComboboxPrimitive.Trigger>
  );
}

/** The input, with a button that opens the list. */
function ComboboxInput({
  className,
  children,
  disabled,
  showTrigger = true,
  showClear = false,
  triggerLabel = "Show options",
  clearLabel = "Clear",
  ref,
  ...props
}: Omit<ComboboxPrimitive.Input.Props, "className"> & {
  className?: string;
  /** Shows the button that opens the list. */
  showTrigger?: boolean;
  /** Shows a button that clears the value, once there is one. */
  showClear?: boolean;
  /** The name of the button that opens the list, for screen readers. */
  triggerLabel?: string;
  /** The name of the button that clears the value, for screen readers. */
  clearLabel?: string;
}) {
  const early = useEarlyText();
  React.useImperativeHandle(ref, () => early.current!);

  return (
    <ComboboxPrimitive.InputGroup render={<InputGroup className={className} />}>
      <ComboboxPrimitive.Input
        ref={early}
        disabled={disabled}
        render={<InputGroupInput />}
        {...props}
      />
      {showTrigger || showClear ? (
        <InputGroupAddon align="inline-end" className="gap-0">
          {showClear ? (
            <ComboboxPrimitive.Clear
              data-slot="combobox-clear"
              aria-label={clearLabel}
              disabled={disabled}
              render={<InputGroupButton size="icon-xs" />}
            >
              <Icon d="m4 4 8 8M12 4l-8 8" />
            </ComboboxPrimitive.Clear>
          ) : null}
          {showTrigger ? (
            <ComboboxPrimitive.Trigger
              data-slot="combobox-trigger"
              aria-label={triggerLabel}
              // In a Field it would have the name of the input.
              aria-labelledby={undefined}
              disabled={disabled}
              render={<InputGroupButton size="icon-xs" className={arrow} />}
            >
              <Icon d="m4 6 4 4 4-4" className="size-4" />
            </ComboboxPrimitive.Trigger>
          ) : null}
        </InputGroupAddon>
      ) : null}
      {children}
    </ComboboxPrimitive.InputGroup>
  );
}

/** The popup. It is as wide as the input. */
function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: Omit<ComboboxPrimitive.Popup.Props, "className"> &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "align" | "alignOffset" | "anchor" | "side" | "sideOffset"
  > & { className?: string }) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={8}
        className="isolate z-50"
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          className={cn(
            "tb-popup flex max-h-[min(20rem,var(--available-height))] w-(--anchor-width) max-w-(--available-width) min-w-36 flex-col overflow-hidden rounded-(--tb-radius-tile) text-base tracking-(--tb-tracking) outline-none motion-reduce:transition-none",
            // An input in here follows the corner of the popup.
            "*:data-[slot=input-group]:m-[5px] *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:w-auto *:data-[slot=input-group]:shrink-0 *:data-[slot=input-group]:rounded-[calc(var(--tb-radius-tile)-6px)]",
            className,
          )}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

/** Contains the options. With a function as its child, it calls it for every item that matches. */
function ComboboxList({
  className,
  ...props
}: Omit<ComboboxPrimitive.List.Props, "className"> & { className?: string }) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn(
        "min-h-0 flex-1 scroll-py-[5px] overflow-y-auto overscroll-contain p-[5px] outline-none data-empty:p-0",
        className,
      )}
      {...props}
    />
  );
}

/** One option. It has a check mark when selected. */
function ComboboxItem({
  className,
  children,
  ...props
}: Omit<ComboboxPrimitive.Item.Props, "className"> & { className?: string }) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "tb-row relative flex min-h-10 cursor-default items-center gap-2.5 rounded-[calc(var(--tb-radius-tile)-6px)] py-1.5 ps-[11px] pe-10 text-base wrap-anywhere outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:tb-satin data-highlighted:tb-row-on [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator className="absolute end-3">
        <Icon d="m3 8.5 3.5 3.5L13 4.5" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

/** Groups related options. Start it with a ComboboxLabel. */
function ComboboxGroup({
  className,
  ...props
}: Omit<ComboboxPrimitive.Group.Props, "className"> & { className?: string }) {
  return <ComboboxPrimitive.Group data-slot="combobox-group" className={className} {...props} />;
}

/** The heading of a ComboboxGroup. */
function ComboboxLabel({
  className,
  ...props
}: Omit<ComboboxPrimitive.GroupLabel.Props, "className"> & { className?: string }) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn("px-3 pt-2 pb-1 text-sm text-tb-ink-muted", className)}
      {...props}
    />
  );
}

/** Calls its child for every item of the group that matches. */
function ComboboxCollection(props: ComboboxPrimitive.Collection.Props) {
  return <ComboboxPrimitive.Collection {...props} />;
}

/** The message when nothing matches. Put it next to the list, not inside it. */
function ComboboxEmpty({
  className,
  ...props
}: Omit<ComboboxPrimitive.Empty.Props, "className"> & { className?: string }) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn("text-center text-tb-ink-muted not-empty:px-4 not-empty:py-3", className)}
      {...props}
    />
  );
}

/** A thin line between groups. */
function ComboboxSeparator({
  className,
  ...props
}: Omit<ComboboxPrimitive.Separator.Props, "className"> & { className?: string }) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn("mx-3 my-[5px] border-t border-tb-line", className)}
      {...props}
    />
  );
}

/** The box around the chips and the input, for a Combobox with `multiple`. */
function ComboboxChips({
  className,
  ...props
}: Omit<ComboboxPrimitive.Chips.Props, "className"> &
  Pick<React.ComponentProps<"div">, "ref"> & { className?: string }) {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      className={cn(
        "flex min-h-10 w-full min-w-0 cursor-text flex-wrap items-center gap-1 rounded-(--tb-radius-field) border border-tb-edge-strong bg-tb-surface p-[5px] text-base tracking-(--tb-tracking) text-tb-ink transition-[border-color] duration-120 motion-reduce:transition-none",
        "has-[input:focus-visible]:border-tb-ring has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-1 has-[input:focus-visible]:outline-tb-ring",
        "has-[input:disabled]:cursor-not-allowed has-[input:disabled]:bg-tb-disabled has-[input:disabled]:text-tb-ink-muted",
        "has-[input[aria-invalid=true]]:border-tb-danger has-[input[aria-invalid=true]]:ring-1 has-[input[aria-invalid=true]]:ring-tb-danger has-[input[aria-invalid=true]:focus-visible]:outline-tb-danger",
        className,
      )}
      {...props}
    />
  );
}

/** One selected option. */
function ComboboxChip({
  className,
  children,
  showRemove = true,
  removeLabel = "Remove",
  ...props
}: Omit<ComboboxPrimitive.Chip.Props, "className"> & {
  className?: string;
  /** Shows the button that removes it. */
  showRemove?: boolean;
  /** The name of that button for screen readers, such as "Remove Baking". */
  removeLabel?: string;
}) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      role="group"
      className={cn(
        "tb-satin flex min-h-7 max-w-full min-w-0 cursor-default items-center rounded-[calc(var(--tb-radius-field)-5px)] border bg-tb-sunken ps-[7px] text-[0.9375rem] wrap-anywhere text-tb-ink not-has-[button]:pe-[7px] focus-visible:outline-2 focus-visible:outline-tb-ring data-disabled:bg-tb-surface data-disabled:bg-none data-disabled:text-tb-ink-muted",
        className,
      )}
      {...props}
    >
      {children}
      {showRemove ? (
        <ComboboxPrimitive.ChipRemove
          data-slot="combobox-chip-remove"
          aria-label={removeLabel}
          className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[inherit] text-tb-ink-muted hover:text-tb-ink data-disabled:cursor-not-allowed data-disabled:opacity-50"
        >
          <Icon d="m4.5 4.5 7 7M11.5 4.5l-7 7" className="size-3.5" />
        </ComboboxPrimitive.ChipRemove>
      ) : null}
    </ComboboxPrimitive.Chip>
  );
}

/** The input after the chips. */
function ComboboxChipsInput({
  className,
  ref,
  ...props
}: Omit<ComboboxPrimitive.Input.Props, "className"> & { className?: string }) {
  const early = useEarlyText();
  React.useImperativeHandle(ref, () => early.current!);

  return (
    <ComboboxPrimitive.Input
      ref={early}
      data-slot="combobox-chip-input"
      className={cn(
        "h-7 min-w-16 flex-1 bg-transparent px-2 text-base outline-none placeholder:text-tb-ink-muted placeholder:opacity-100 disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

/** A ref for ComboboxChips, to pass to ComboboxContent as `anchor`. */
function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null);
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
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
};
