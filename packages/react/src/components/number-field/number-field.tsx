"use client";

import * as React from "react";
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import { cn } from "cn";
import { Button } from "@/registry/throwbackui/ui/button";
import { ButtonGroup } from "@/registry/throwbackui/ui/button-group";
import { useEarlyText } from "@/registry/throwbackui/hooks/use-early-text";
import { useFormReset } from "@/registry/throwbackui/hooks/use-form-reset";

/** Manages the value. It fills its container, so set a width for short numbers. */
function NumberField({
  className,
  inputRef,
  ...props
}: Omit<NumberFieldPrimitive.Root.Props, "className"> & { className?: string }) {
  const [key, resetRef] = useFormReset(inputRef);
  return (
    <NumberFieldPrimitive.Root
      key={key}
      inputRef={resetRef}
      data-slot="number-field"
      className={cn("w-full min-w-0 tracking-(--tb-tracking)", className)}
      {...props}
    />
  );
}

/** Joins the input and the buttons, in the order you write them. */
function NumberFieldGroup({
  className,
  ...props
}: Omit<NumberFieldPrimitive.Group.Props, "className"> & { className?: string }) {
  return (
    <NumberFieldPrimitive.Group
      data-slot="number-field-group"
      render={<ButtonGroup className="w-full" />}
      className={className}
      {...props}
    />
  );
}

/** Centered between the buttons, or at the start if it comes first. */
function NumberFieldInput({
  className,
  ref,
  ...props
}: Omit<NumberFieldPrimitive.Input.Props, "className"> & { className?: string }) {
  const early = useEarlyText();
  React.useImperativeHandle(ref, () => early.current!);

  return (
    <NumberFieldPrimitive.Input
      ref={early}
      data-slot="number-field-input"
      className={cn(
        "h-10 w-full min-w-0 rounded-(--tb-radius-field) border border-tb-edge-strong bg-tb-surface px-3.5 text-center text-base text-tb-ink tabular-nums transition-[border-color] duration-120 first:text-start placeholder:text-tb-ink-muted placeholder:opacity-100 focus-visible:border-tb-ring focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-tb-ring disabled:cursor-not-allowed data-disabled:border-s! disabled:bg-tb-disabled disabled:text-tb-ink-muted aria-invalid:border-tb-danger aria-invalid:ring-1 aria-invalid:ring-tb-danger aria-invalid:focus-visible:outline-tb-danger motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

type StepProps = Omit<NumberFieldPrimitive.Increment.Props, "className"> & {
  className?: string;
  /** Use `outline` for a flat button. */
  variant?: "secondary" | "outline";
};

// A button that is disabled at a limit goes flat and keeps its border, so the field stays whole.
const step =
  "data-disabled:border-s! data-disabled:not-data-loading:opacity-100 disabled:not-data-loading:opacity-100 data-disabled:bg-tb-disabled data-disabled:bg-none data-disabled:shadow-none data-disabled:text-tb-ink-muted data-disabled:before:hidden data-disabled:[&_svg]:opacity-50";

/** Subtracts one step. Holding it down repeats. */
function NumberFieldDecrement({ className, variant = "secondary", children, ...props }: StepProps) {
  return (
    <NumberFieldPrimitive.Decrement
      data-slot="number-field-decrement"
      render={<Button variant={variant} size="icon" className={step} />}
      className={className}
      {...props}
    >
      {children ?? <Icon d="M3.5 8h9" />}
    </NumberFieldPrimitive.Decrement>
  );
}

/** Adds one step. Holding it down repeats. */
function NumberFieldIncrement({ className, variant = "secondary", children, ...props }: StepProps) {
  return (
    <NumberFieldPrimitive.Increment
      data-slot="number-field-increment"
      render={<Button variant={variant} size="icon" className={step} />}
      className={className}
      {...props}
    >
      {children ?? <Icon d="M3.5 8h9M8 3.5v9" />}
    </NumberFieldPrimitive.Increment>
  );
}

/** Put a label inside it, and dragging the label sideways changes the number. */
function NumberFieldScrubArea({
  className,
  children,
  ...props
}: Omit<NumberFieldPrimitive.ScrubArea.Props, "className"> & { className?: string }) {
  return (
    <NumberFieldPrimitive.ScrubArea
      data-slot="number-field-scrub-area"
      className={cn(
        "inline-flex w-fit cursor-ew-resize select-none data-disabled:cursor-default data-[direction=vertical]:cursor-ns-resize [&_label]:cursor-[inherit]",
        className,
      )}
      {...props}
    >
      {children}
      {/* The browser hides the real pointer while it is dragged, so it can't leave the screen. */}
      <NumberFieldPrimitive.ScrubAreaCursor className="z-50">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 12"
          strokeWidth="1.25"
          strokeLinejoin="round"
          className="h-3 w-6 fill-tb-ink stroke-tb-surface"
        >
          <path d="M1 6l5.5-5v3.5h11V1L23 6l-5.5 5V7.5h-11V11z" />
        </svg>
      </NumberFieldPrimitive.ScrubAreaCursor>
    </NumberFieldPrimitive.ScrubArea>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    >
      <path d={d} />
    </svg>
  );
}

export {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldScrubArea,
};
