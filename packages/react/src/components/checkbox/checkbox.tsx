"use client";

import * as React from "react";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group";
import { cn } from "cn";
import { useFormReset } from "@/registry/throwbackui/hooks/use-form-reset";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/** What the group is described by, so that its checkboxes don't repeat it. */
const GroupDescription = React.createContext<string | undefined>(undefined);

function Checkbox({
  className,
  ref,
  ...props
}: Omit<CheckboxPrimitive.Root.Props, "className"> & { className?: string }) {
  const group = React.use(GroupDescription)?.split(" ");
  const [key, resetRef] = useFormReset(ref);

  return (
    <CheckboxPrimitive.Root
      key={key}
      ref={resetRef}
      data-slot="checkbox"
      render={({ "aria-describedby": ids, ...root }) => (
        <span
          {...root}
          aria-describedby={ids?.split(" ").filter((id) => !group?.includes(id)).join(" ") || undefined}
        />
      )}
      className={cn(
        "group/checkbox peer relative isolate flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-[calc(var(--tb-radius-field)/2)] border border-tb-edge-strong bg-tb-surface text-tb-ink transition-[scale,filter,background-color] duration-120 [--tb-elevation:0_1px_2px_var(--tb-shade)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring data-readonly:cursor-default data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none",
        // The target is 40 by 32 px. It grows while pressed, to make up for the button shrinking.
        "after:absolute after:-inset-x-[11px] after:-inset-y-[7px] active:after:-inset-x-[13px] active:after:-inset-y-[9px]",
        "not-data-disabled:not-data-readonly:active:scale-94 not-data-disabled:not-data-readonly:hover:data-unchecked:bg-tb-sunken motion-reduce:active:scale-100",
        "data-checked:tb-gel data-indeterminate:tb-gel data-unchecked:aria-invalid:border-tb-danger data-unchecked:aria-invalid:ring-1 data-unchecked:aria-invalid:ring-tb-danger",
        // The highlight is a wide cap here, because the one of a button would be a dot at this size.
        "data-checked:before:inset-x-[7%] data-checked:before:top-[6%] data-checked:before:h-[40%] data-checked:before:rounded-[calc(var(--tb-radius-field)/3)] data-indeterminate:before:inset-x-[7%] data-indeterminate:before:top-[6%] data-indeterminate:before:h-[40%] data-indeterminate:before:rounded-[calc(var(--tb-radius-field)/3)] not-data-disabled:not-data-unchecked:hover:brightness-103 not-data-disabled:not-data-unchecked:hover:saturate-108 not-data-disabled:not-data-unchecked:active:brightness-97 not-data-disabled:not-data-unchecked:active:saturate-135",
        "forced-colors:data-checked:bg-[Highlight] forced-colors:data-indeterminate:bg-[Highlight]",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid transition-[opacity,scale] duration-120 data-starting-style:scale-60 data-starting-style:opacity-0 motion-reduce:transition-none forced-colors:text-[HighlightText] forced-colors:forced-color-adjust-none"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.125"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <path d="M3.5 8.5 6.6 11.6 12.5 4.9" className="group-data-indeterminate/checkbox:hidden" />
          <path d="M4 8h8" className="not-group-data-indeterminate/checkbox:hidden" />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

/** A group of checkboxes that share one value, which is a list of the checked items. */
function CheckboxGroup({
  className,
  ref,
  ...props
}: Omit<CheckboxGroupPrimitive.Props, "className"> & { className?: string }) {
  const [key, resetRef] = useFormReset(ref);

  return (
    <CheckboxGroupPrimitive
      key={key}
      ref={resetRef}
      data-slot="checkbox-group"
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

export { Checkbox, CheckboxGroup };
