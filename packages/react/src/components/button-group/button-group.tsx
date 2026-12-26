import type * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { Separator } from "@base-ui/react/separator";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

// A piece is a link or anything with a data-slot, except another group. Base UI can put hidden
// elements next to a trigger, and those must not count as the first or last piece.
const buttonGroupVariants = cva(
  [
    "isolate flex w-fit max-w-full items-stretch rounded-(--tb-group-radius) [--tb-group-radius:var(--tb-radius-control)]",
    // With a field in it, the whole group takes the corners of a field.
    "has-[>:is(input,[data-slot=input-group],[data-slot=select-trigger])]:[--tb-group-radius:var(--tb-radius-field)] [&>:is(input,[data-slot=input-group])]:flex-1 [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit",
    // One shadow for the group, because the shadow of one piece would fall on the next.
    "has-[>.tb-gel:not([data-disabled])]:not-has-[>:is(input,[data-slot=input-group],[data-slot=select-trigger])]:shadow-(--tb-shadow-low) [&>.tb-gel]:[--tb-elevation:0_0_transparent]",
    // A round button has a highlight of its own. In a group it takes the same one as the others.
    "[&>.tb-gel::before]:inset-x-[0.62em] [&>.tb-gel::before]:top-[0.14em] [&>.tb-gel::before]:h-[0.78em] [&>.tb-gel::before]:rounded-full",
    // A piece that shrinks when it is pressed would open a gap.
    "[&>:is(a,[data-slot]:not([data-slot=button-group]))]:relative [&>:is(a,[data-slot]:not([data-slot=button-group]))]:rounded-(--tb-group-radius) [&>:is(a,[data-slot]:not([data-slot=button-group]))]:active:scale-100",
    // Neighbors overlap by one line. Blue, red and invalid pieces keep their own edge on top, and the focused one is above all.
    "[&>.tb-gel:not(.tb-gel-silver)]:z-1 [&>[aria-invalid=true]]:z-2 [&>:focus-visible]:z-10!",
    "has-[>[data-slot=button-group]]:gap-2",
  ],
  {
    variants: {
      /** Side by side, or stacked. */
      orientation: {
        horizontal: [
          "[&>:is(a,[data-slot]:not([data-slot=button-group]))~:is(a,[data-slot]:not([data-slot=button-group]))]:-ms-px [&>:is(a,[data-slot]:not([data-slot=button-group]))~:is(a,[data-slot]:not([data-slot=button-group]))]:rounded-s-none",
          "[&>:is(a,[data-slot]:not([data-slot=button-group])):has(~:is(a,[data-slot]:not([data-slot=button-group])))]:rounded-e-none",
          // The highlight runs on through the joins.
          "[&>:is(a,[data-slot])~.tb-gel::before]:start-0 [&>:is(a,[data-slot])~.tb-gel::before]:rounded-s-none [&>.tb-gel:has(~:is(a,[data-slot]))::before]:end-0 [&>.tb-gel:has(~:is(a,[data-slot]))::before]:rounded-e-none",
          "[&>[data-disabled]+[data-disabled]]:ms-0 [&>[data-disabled]+[data-disabled]]:border-s-0",
        ],
        vertical: [
          "flex-col [--tb-group-radius:var(--tb-radius-tile)]",
          "[&>:is(a,[data-slot]:not([data-slot=button-group]))~:is(a,[data-slot]:not([data-slot=button-group]))]:-mt-px [&>:is(a,[data-slot]:not([data-slot=button-group]))~:is(a,[data-slot]:not([data-slot=button-group]))]:rounded-t-none",
          "[&>:is(a,[data-slot]:not([data-slot=button-group])):has(~:is(a,[data-slot]:not([data-slot=button-group])))]:rounded-b-none",
          "[&>:is(a,[data-slot])~.tb-gel::before]:inset-x-0 [&>:is(a,[data-slot])~.tb-gel::before]:top-0 [&>:is(a,[data-slot])~.tb-gel::before]:rounded-none",
          "[&>[data-disabled]+[data-disabled]]:mt-0 [&>[data-disabled]+[data-disabled]]:border-t-0",
        ],
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  },
);

/** Give it an `aria-label` that says what the buttons have in common. */
function ButtonGroup({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  );
}

/** Text that belongs to the control next to it, such as a unit or a web address. */
function ButtonGroupText({ className, render, ...props }: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex shrink-0 items-center gap-2 border border-tb-edge-strong bg-tb-sunken px-3.5 text-base tracking-(--tb-tracking) whitespace-nowrap text-tb-ink-muted [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: "button-group-text" },
  });
}

/** Only for ghost buttons. Every other button already has an edge that divides them. */
function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: Omit<Separator.Props, "className"> & { className?: string }) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn(
        "shrink-0 self-stretch border-0 border-tb-edge data-[orientation=horizontal]:border-t data-[orientation=vertical]:border-s",
        className,
      )}
      {...props}
    />
  );
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants };
