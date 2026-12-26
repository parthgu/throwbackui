import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/** The line is a border, so change its color with a border class. */
function Separator({
  className,
  orientation = "horizontal",
  ...props
}: Omit<SeparatorPrimitive.Props, "className"> & { className?: string }) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 border-tb-line data-[orientation=horizontal]:w-full data-[orientation=horizontal]:border-t data-[orientation=vertical]:self-stretch data-[orientation=vertical]:border-s",
        className,
      )}
      {...props}
    />
  );
}

export { Separator };
