import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Spinner } from "@/registry/throwbackui/ui/spinner";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

// On a round button the highlight follows the curve. The one of a wide button would be a dot.
const cap =
  "before:inset-x-[18%] before:top-[4%] before:h-[27%] before:rounded-[50%/100%_100%_34%_34%]";

const buttonVariants = cva(
  "relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center rounded-(--tb-radius-control) font-medium tracking-(--tb-tracking) whitespace-nowrap no-underline select-none transition-[scale,background-color,filter,opacity] duration-120 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring active:scale-[0.98] data-disabled:cursor-default data-disabled:active:scale-100 data-disabled:not-data-loading:pointer-events-none data-disabled:not-data-loading:opacity-50 data-loading:cursor-progress disabled:cursor-default disabled:not-data-loading:pointer-events-none disabled:not-data-loading:opacity-50 aria-invalid:border-tb-danger aria-invalid:[--tb-elevation:0_0_0_1px_var(--tb-danger)] motion-reduce:transition-none motion-reduce:active:scale-100 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      /** Blue is for the main action, red is for deleting. Outline, ghost and link are flat. */
      variant: {
        default: "tb-gel",
        secondary: "tb-gel tb-gel-silver aria-expanded:brightness-95",
        outline: "border border-(--tb-silver-edge) text-tb-ink hover:bg-tb-track active:bg-tb-line aria-expanded:bg-tb-track",
        ghost: "border border-transparent text-tb-ink hover:border-tb-edge hover:bg-tb-track active:border-tb-edge active:bg-tb-line aria-expanded:border-tb-edge aria-expanded:bg-tb-track",
        destructive: "tb-gel tb-gel-red",
        link: "border border-transparent text-tb-link underline-offset-4 hover:underline",
      },
      /** The height. The icon sizes are round. */
      size: {
        default: "h-10 gap-2 px-4.5 text-[1.0625rem]",
        xs: "h-7 gap-1 px-3 text-[0.8125rem] [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-3.5 text-[0.9375rem] [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2.5 px-6 text-xl [&_svg:not([class*='size-'])]:size-5",
        icon: cn(cap, "size-10 text-[1.0625rem]"),
        "icon-xs": cn(cap, "size-7 text-[0.8125rem] [&_svg:not([class*='size-'])]:size-3"),
        "icon-sm": cn(cap, "size-8 text-[0.9375rem] [&_svg:not([class*='size-'])]:size-3.5"),
        "icon-lg": cn(cap, "size-12 text-xl [&_svg:not([class*='size-'])]:size-5"),
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  loading = false,
  disabled,
  focusableWhenDisabled,
  ...props
}: Omit<ButtonPrimitive.Props, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
    /** Shows a spinner in place of any icon and ignores clicks. Focus stays on the button. */
    loading?: boolean;
  }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      focusableWhenDisabled={focusableWhenDisabled ?? loading}
      className={cn(
        buttonVariants({ variant, size }),
        loading && "[&>svg:not([data-slot=button-spinner])]:hidden",
        className,
      )}
      {...props}
      // Only set when loading. Otherwise `render={<Button />}` in a server component would pass on
      // empty children, which replace the label of the part it is rendered by.
      {...(loading && {
        children: (
          <>
            <Spinner data-slot="button-spinner" aria-hidden="true" />
            {props.children}
          </>
        ),
      })}
    />
  );
}

export { Button, buttonVariants };
