import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

const badgeVariants = cva(
  // Small corners and no shadow, so it never looks like one of the round buttons.
  "group/badge inline-flex min-h-6 w-fit max-w-full min-w-6 shrink-0 items-center justify-center gap-1.5 rounded-[calc(var(--tb-radius-field)/2)] border px-[7px] py-0.5 text-[0.8125rem] leading-tight font-medium tracking-(--tb-tracking) wrap-break-word no-underline transition-[background-color] duration-120 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 motion-reduce:transition-none [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      /** Pale blue, gray, pale red, or no fill at all. */
      variant: {
        default: "tb-satin bg-tb-soft text-tb-link [a]:hover:bg-tb-soft-hover",
        secondary: "tb-satin bg-tb-sunken text-tb-ink [a]:hover:bg-tb-line",
        destructive: "tb-satin bg-tb-danger-soft text-tb-danger [a]:hover:bg-tb-danger-soft-hover",
        outline: "border-tb-edge text-tb-ink [a]:hover:bg-tb-track",
        ghost: "border-transparent text-tb-ink-muted [a]:hover:bg-tb-track [a]:hover:text-tb-ink",
        link: "border-transparent text-tb-link underline-offset-4 [a]:hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">({ className: cn(badgeVariants({ variant }), className) }, props),
    render,
    state: { slot: "badge", variant },
  });
}

export { Badge, badgeVariants };
