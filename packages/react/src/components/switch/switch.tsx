"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "cn";
import { useFormReset } from "@/registry/throwbackui/hooks/use-form-reset";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/**
 * Turns a setting on or off. Name it with a `<label>` around it, a Field, or an `aria-label`.
 */
function Switch({
  className,
  size = "default",
  ref,
  ...props
}: Omit<SwitchPrimitive.Root.Props, "className"> & {
  className?: string;
  /** The height: 28 px, or 20 px for dense layouts. The clickable area is larger than the switch. */
  size?: "sm" | "default";
}) {
  const [key, resetRef] = useFormReset(ref);

  return (
    <SwitchPrimitive.Root
      key={key}
      ref={resetRef}
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative isolate inline-flex shrink-0 cursor-pointer rounded-(--tb-radius-control) p-0.5 transition-[opacity] duration-120 select-none",
        // The groove. Less shade than usual, so its edge is 3:1 on the inside too.
        "data-checked:tb-gel data-unchecked:tb-track [--tb-edge:var(--tb-edge-strong)] [--tb-elevation:0_0_transparent] [--tb-shade:var(--tb-shade-soft)]",
        // The highlight runs the whole length, and the thumb covers its end.
        "data-checked:before:inset-x-1.5 data-checked:before:top-0.5 data-checked:before:h-1/4",
        "data-[size=default]:h-7 data-[size=default]:w-12 data-[size=sm]:h-5 data-[size=sm]:w-9",
        // A larger area to press
        "after:absolute after:-inset-x-2 after:-inset-y-2 data-[size=sm]:after:-inset-y-2.5",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:cursor-default",
        "aria-invalid:border-2! aria-invalid:p-px aria-invalid:[--tb-edge:var(--tb-danger)] aria-invalid:[--tb-gel-edge:var(--tb-danger)] aria-invalid:focus-visible:outline-tb-danger",
        "motion-reduce:transition-none forced-colors:data-checked:bg-[Highlight]",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          // A shorter shadow than usual, so it stays inside the groove
          "tb-raised pointer-events-none h-full rounded-(--tb-radius-control) transition-[translate] duration-150 ease-out [--tb-shadow-low:0_1px_2px_var(--tb-overlay)] [--tb-thumb-edge:var(--tb-edge-strong)] [--tb-thumb-end:var(--tb-knob-end)] [--tb-thumb-top:var(--tb-knob-top)] data-checked:[--tb-thumb-edge:var(--tb-gel-edge)] motion-reduce:transition-none forced-colors:bg-[ButtonText] forced-colors:data-checked:bg-[HighlightText]",
          // As wide as the groove, less the distance it slides
          "group-data-[size=default]/switch:w-[calc(100%-1rem)] group-data-[size=default]/switch:data-checked:translate-x-4 rtl:group-data-[size=default]/switch:data-checked:-translate-x-4",
          "group-data-[size=sm]/switch:w-[calc(100%-0.875rem)] group-data-[size=sm]/switch:data-checked:translate-x-3.5 rtl:group-data-[size=sm]/switch:data-checked:-translate-x-3.5",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
