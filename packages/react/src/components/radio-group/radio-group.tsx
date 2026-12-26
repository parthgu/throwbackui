"use client";

import * as React from "react";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cn } from "cn";
import { useFormReset } from "@/registry/throwbackui/hooks/use-form-reset";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/** What the group is described by, so that its items don't repeat it. */
const GroupDescription = React.createContext<string | undefined>(undefined);

function RadioGroup({
  className,
  ref,
  ...props
}: Omit<RadioGroupPrimitive.Props, "className"> & { className?: string }) {
  const [key, resetRef] = useFormReset(ref);

  return (
    <RadioGroupPrimitive
      key={key}
      ref={resetRef}
      data-slot="radio-group"
      render={(root) => (
        <GroupDescription value={root["aria-describedby"]}>
          <div {...root} />
        </GroupDescription>
      )}
      className={cn("grid w-full gap-3", className)}
      {...props}
    />
  );
}

function RadioGroupItem({
  className,
  ...props
}: Omit<RadioPrimitive.Root.Props, "className"> & { className?: string }) {
  const group = React.use(GroupDescription)?.split(" ");

  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      render={({ "aria-describedby": ids, ...root }) => (
        <span
          {...root}
          aria-describedby={ids?.split(" ").filter((id) => !group?.includes(id)).join(" ") || undefined}
        />
      )}
      className={cn(
        "peer relative isolate flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full border border-tb-edge-strong bg-tb-surface text-tb-ink transition-[scale,filter,background-color] duration-120 [--tb-elevation:0_1px_2px_var(--tb-shade)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring data-readonly:cursor-default data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none",
        // The target is 40 by 32 px. It grows while pressed, to make up for the button shrinking.
        "after:absolute after:-inset-x-[11px] after:-inset-y-[7px] active:after:-inset-x-[13px] active:after:-inset-y-[9px]",
        "not-data-disabled:not-data-readonly:active:scale-94 not-data-disabled:not-data-readonly:hover:data-unchecked:bg-tb-sunken motion-reduce:active:scale-100",
        "data-checked:tb-gel data-unchecked:aria-invalid:border-tb-danger data-unchecked:aria-invalid:ring-1 data-unchecked:aria-invalid:ring-tb-danger",
        // The highlight is a wide cap here, because the one of a button would be a dot at this size.
        "data-checked:before:inset-x-[16%] data-checked:before:top-[5%] data-checked:before:h-[38%] data-checked:before:rounded-full not-data-disabled:data-checked:hover:brightness-103 not-data-disabled:data-checked:hover:saturate-108 not-data-disabled:data-checked:active:brightness-97 not-data-disabled:data-checked:active:saturate-135",
        "forced-colors:data-checked:bg-[Highlight]",
        className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="size-2 rounded-full bg-current transition-[opacity,scale] duration-120 data-starting-style:scale-60 data-starting-style:opacity-0 motion-reduce:transition-none forced-colors:bg-[HighlightText] forced-colors:forced-color-adjust-none"
      />
    </RadioPrimitive.Root>
  );
}

export { RadioGroup, RadioGroupItem };
