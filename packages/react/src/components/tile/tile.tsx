import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const tileVariants = cva(
  "relative isolate flex w-full min-w-0 font-medium tracking-(--tb-tracking) wrap-anywhere no-underline [button,a]:cursor-pointer [button,a]:select-none [--tb-elevation:var(--tb-shadow-high)] transition-[scale,background-color,filter] duration-120 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tb-ring [button,a]:active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&[inert]]:opacity-50 motion-reduce:transition-none motion-reduce:[button,a]:active:scale-100 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      /** Default is glass. Primary is blue, for the main action in a group. */
      variant: {
        default: "tb-glass text-tb-ink",
        // The highlight of a button is made for a pill, and would stick out of these corners.
        primary:
          "tb-gel before:inset-0 before:h-auto before:rounded-[inherit] before:bg-[linear-gradient(var(--tb-gel-gloss),transparent_min(46%,18px))]",
      },
      /** The shape. Pill is one line, default is a centered label, tall has room for `TileMedia`. */
      size: {
        pill: "min-h-13 items-center gap-2.5 rounded-(--tb-radius-tile) px-4 text-start text-base",
        default:
          "min-h-20 items-center justify-center gap-2.5 rounded-(--tb-radius-tile) px-3 text-center text-base",
        tall: "min-h-42 flex-col items-start justify-between gap-3 rounded-(--tb-radius-tile-lg) p-4 text-start text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type TileProps = useRender.ComponentProps<"button"> & VariantProps<typeof tileVariants>;

/**
 * A button by default. For a link, pass `render={<a href="..." />}`. HTML has no disabled
 * link, so `disabled` makes one inert: it can't be pressed, focused or read out.
 */
function Tile({
  className,
  variant = "default",
  size = "default",
  render,
  disabled,
  ...props
}: TileProps) {
  const isButton = !render || (React.isValidElement(render) && render.type === "button");

  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        className: cn(tileVariants({ variant, size }), className),
        ...(isButton ? { type: "button", disabled } : { inert: disabled }),
      },
      props,
    ),
    render,
    state: { slot: "tile", variant, size, disabled: Boolean(disabled) },
  });
}

/** Media for a tall tile, such as an image, an illustration or a small preview. */
function TileMedia({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="tile-media"
      className={cn(
        "flex w-full flex-1 items-center justify-center overflow-hidden rounded-[calc(var(--tb-radius-tile-lg)-1rem)]",
        className,
      )}
      {...props}
    />
  );
}

/** The title of the tile. Only needed together with a `TileDescription`. */
function TileTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span data-slot="tile-title" className={cn("block leading-tight", className)} {...props} />
  );
}

/** A second line of text under the title. */
function TileDescription({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="tile-description"
      className={cn(
        // Gray is hard to read on the blue one.
        "block text-sm leading-snug font-normal text-tb-ink-muted [[data-slot=tile][data-variant=primary]_&]:text-inherit",
        className,
      )}
      {...props}
    />
  );
}

export { Tile, TileMedia, TileTitle, TileDescription, tileVariants, type TileProps };
