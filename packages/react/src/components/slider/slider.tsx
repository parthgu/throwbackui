"use client";

import * as React from "react";
import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cn } from "cn";
import { useFormReset } from "@/registry/throwbackui/hooks/use-form-reset";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

// Replaced by the bundler, as in React itself.
declare const process: { env: { NODE_ENV?: string } };

/**
 * Picks a number, or a range of numbers, by dragging a thumb along a track.
 *
 * Every thumb needs an accessible name. Pass `aria-label`, point `aria-labelledby` at the text next
 * to it, or put it in a Field with a label. For a range, also pass `thumbLabels`.
 */
function Slider<Value extends number | readonly number[]>({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  orientation = "horizontal",
  thumbLabels,
  "aria-label": ariaLabel,
  ref,
  ...props
}: Omit<SliderPrimitive.Root.Props<Value>, "className" | "children"> & {
  className?: string;
  /** The name of each thumb, in order, such as `["Lowest price", "Highest price"]`. */
  thumbLabels?: readonly string[];
}) {
  const current = value ?? defaultValue;
  const count = Array.isArray(current) ? current.length : 1;
  const firstInput = React.useRef<HTMLInputElement>(null);
  const [key, resetRef] = useFormReset(ref);

  React.useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    // A Field connects its label just after the first render, so look a moment later.
    const timer = setTimeout(() => {
      const input = firstInput.current;
      if (!input || input.labels?.length) return;
      if (input.getAttribute("aria-label") || input.getAttribute("aria-labelledby")) return;
      console.error(
        "Slider: the handle has no name, so a screen reader can't say what it changes. Pass aria-label, aria-labelledby or thumbLabels, or put it in a Field with a label.",
      );
    });
    return () => clearTimeout(timer);
  }, []);

  return (
    <SliderPrimitive.Root
      key={key}
      ref={resetRef}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      orientation={orientation}
      thumbAlignment="edge"
      // One handle takes the name itself. Several share it as the name of their group.
      aria-label={count > 1 ? ariaLabel : undefined}
      className={cn("group/slider", orientation === "vertical" ? "h-full" : "w-full", className)}
      {...props}
    >
      <SliderPrimitive.Control
        data-slot="slider-control"
        className="relative flex cursor-pointer touch-none items-center select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[orientation=horizontal]:h-6 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-6 data-[orientation=vertical]:flex-col"
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          // The groove is a ::before, so the filled part can cover its edge.
          className="before:tb-track relative isolate grow before:absolute before:inset-0 before:-z-10 before:rounded-(--tb-radius-control) before:[--tb-edge:var(--tb-edge-strong)] before:[--tb-shade:var(--tb-shade-soft)] group-aria-invalid/slider:before:[--tb-edge:var(--tb-danger)] data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="tb-gel isolate rounded-(--tb-radius-control) [--tb-elevation:0_0_transparent] before:hidden data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full data-[orientation=vertical]:bg-[linear-gradient(to_right,var(--tb-gel-top),var(--tb-gel-mid)_50%,var(--tb-gel-low)_78%,var(--tb-gel-end))] forced-colors:bg-[Highlight]"
          />
        </SliderPrimitive.Track>
        {Array.from({ length: count }, (_, index) => (
          <SliderPrimitive.Thumb
            key={index}
            index={index}
            inputRef={index ? undefined : firstInput}
            aria-label={thumbLabels?.[index] ?? ariaLabel}
            data-slot="slider-thumb"
            className="tb-gel tb-gel-silver isolate size-6 shrink-0 cursor-grab rounded-(--tb-radius-control) transition-[filter] duration-120 select-none before:inset-x-1 before:top-0.5 before:h-2 after:absolute after:-inset-2 hover:brightness-[1.03] active:cursor-grabbing active:brightness-95 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-tb-ring data-disabled:cursor-not-allowed data-disabled:pointer-events-none motion-reduce:transition-none forced-colors:bg-[ButtonText]"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { Slider };
