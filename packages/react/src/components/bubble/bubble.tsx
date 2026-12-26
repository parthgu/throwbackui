import type * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/** Groups consecutive messages from the same person. */
function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bubble-group"
      className={cn("flex min-w-0 flex-col gap-1.5", className)}
      {...props}
    />
  );
}

const bubbleVariants = cva(
  "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full",
  {
    variants: {
      /** Use `default` for the current user, `secondary` for replies and `destructive` for a message that failed. */
      variant: {
        default: "*:data-[slot=bubble-content]:tb-gel",
        secondary: "*:data-[slot=bubble-content]:tb-glass",
        muted:
          "*:data-[slot=bubble-content]:bg-tb-sunken [&>[data-slot=bubble-content]:is(button,a):hover]:bg-tb-line",
        tinted:
          "*:data-[slot=bubble-content]:bg-tb-soft [&>[data-slot=bubble-content]:is(button,a):hover]:bg-tb-soft-hover",
        outline:
          "*:data-[slot=bubble-content]:border-tb-edge *:data-[slot=bubble-content]:bg-tb-surface [&>[data-slot=bubble-content]:is(button,a):hover]:bg-tb-sunken",
        ghost:
          "*:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:border-0 *:data-[slot=bubble-content]:p-0 [&>[data-slot=bubble-content]:is(button,a):hover]:underline",
        destructive:
          "*:data-[slot=bubble-content]:tb-gel *:data-[slot=bubble-content]:tb-gel-red",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

/** One message. It is as wide as its text, up to 80% of the space. */
function Bubble({
  variant = "default",
  align = "start",
  className,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bubbleVariants> & {
    /** The side it sits on. Use `end` for the current user. */
    align?: "start" | "end";
  }) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-align={align}
      className={cn(bubbleVariants({ variant }), className)}
      {...props}
    />
  );
}

/** The message itself. Pass `render={<button />}` or `render={<a />}` to make the whole bubble clickable. */
function BubbleContent({ className, render, ...props }: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          // The tighter corner points at whoever is speaking.
          "relative isolate min-h-10 w-fit max-w-full min-w-10 rounded-(--tb-radius-bubble) rounded-es-(--tb-radius-bubble-tight) border border-transparent px-4 py-2 text-base leading-snug tracking-(--tb-tracking) text-tb-ink wrap-break-word group-data-[align=end]/bubble:self-end group-data-[align=end]/bubble:rounded-es-(--tb-radius-bubble) group-data-[align=end]/bubble:rounded-ee-(--tb-radius-bubble-tight) [button,a]:cursor-pointer [button,a]:transition-[background-color,filter] [button,a]:duration-120 motion-reduce:[button,a]:transition-none [button]:text-start [button,a]:focus-visible:outline-2 [button,a]:focus-visible:outline-offset-2 [button,a]:focus-visible:outline-tb-ring",
          // Links written in the text, unless they have classes of their own.
          "[&_a:not([class])]:rounded-[2px] [&_a:not([class])]:underline [&_a:not([class])]:underline-offset-3 [&_a:not([class])]:focus-visible:outline-2 [&_a:not([class])]:focus-visible:outline-offset-2 [&_a:not([class])]:focus-visible:outline-tb-ring",
          className,
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "bubble-content",
    },
  });
}

const bubbleReactionsVariants = cva(
  "absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full border border-tb-line bg-tb-surface px-1.5 py-0.5 text-sm text-tb-ink has-[button]:p-0",
  {
    variants: {
      side: {
        top: "top-0 -translate-y-3/4",
        bottom: "bottom-0 translate-y-3/4",
      },
      align: {
        start: "start-3",
        end: "end-3",
      },
    },
    defaultVariants: {
      side: "bottom",
      align: "end",
    },
  },
);

/** A row of reactions on the edge of the bubble. It overlaps the content below, so leave some space. */
function BubbleReactions({
  side = "bottom",
  align = "end",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  /** The corner it sits in. */
  align?: "start" | "end";
  /** The edge it sits on. */
  side?: "top" | "bottom";
}) {
  return (
    <div
      data-slot="bubble-reactions"
      data-align={align}
      data-side={side}
      className={cn(bubbleReactionsVariants({ side, align }), className)}
      {...props}
    />
  );
}

export { BubbleGroup, Bubble, BubbleContent, BubbleReactions };
