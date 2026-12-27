"use client";

import * as React from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import { cn } from "cn";
import { ScrollArea } from "@/registry/throwbackui/ui/scroll-area";
import { Spinner } from "@/registry/throwbackui/ui/spinner";

type ToolState =
  | "input-streaming"
  | "input-available"
  | "approval-requested"
  | "approval-responded"
  | "output-available"
  | "output-error"
  | "output-denied";

const states: Record<ToolState, { label: string; light: string; icon?: string }> = {
  "input-streaming": { label: "Preparing", light: "tb-gel" },
  "input-available": { label: "Running", light: "tb-gel" },
  "approval-requested": { label: "Needs approval", light: "tb-gel", icon: "M8 4.5v4M8 11.4v.1" },
  "approval-responded": { label: "Answered", light: "tb-gel tb-gel-silver", icon: "M8 4.5V8l2.25 1.5" },
  "output-available": { label: "Done", light: "tb-gel tb-gel-silver", icon: "m4.75 8.25 2.25 2.25 4.25-4.75" },
  "output-error": { label: "Failed", light: "tb-gel tb-gel-red", icon: "m5.5 5.5 5 5m0-5-5 5" },
  "output-denied": { label: "Denied", light: "tb-gel tb-gel-silver", icon: "M5 8h6" },
};

/** One tool call. It is closed at first. Use `disabled` while there is nothing to open. */
function Tool({
  className,
  variant = "default",
  ...props
}: Omit<Collapsible.Root.Props, "className"> & {
  className?: string;
  /** Default has a glossy header. Flat has neither gloss nor shadow, for long lists of calls. */
  variant?: "default" | "flat";
}) {
  return (
    <Collapsible.Root
      data-slot="tool"
      data-variant={variant}
      className={cn(
        "group/tool w-full min-w-0 overflow-hidden rounded-[16px] border border-tb-edge bg-tb-surface text-base tracking-(--tb-tracking) text-tb-ink shadow-(--tb-shadow-low) data-[variant=flat]:border-tb-line data-[variant=flat]:shadow-none",
        className,
      )}
      {...props}
    />
  );
}

/** The button that opens the details. It shows the name of the tool and its state. */
function ToolHeader({
  className,
  title,
  type,
  toolName,
  state,
  stateLabel,
  children,
  ...props
}: Omit<Collapsible.Trigger.Props, "className" | "title" | "type"> & {
  className?: string;
  /** What the tool does, in words the user knows, such as "Search orders". */
  title?: React.ReactNode;
  /** Used without a `title`: `tool-searchOrders` shows as "searchOrders". */
  type?: string;
  /** Used without a `title`, for a tool whose name isn't in the `type`. */
  toolName?: string;
  /** How far the call is. The values are the same as in many AI libraries. */
  state: ToolState;
  /** The text for the state. Use it to translate it, or to add how long the call took. */
  stateLabel?: React.ReactNode;
}) {
  // A library can have a state that isn't in the list yet.
  const { label, light, icon } = (states as Partial<typeof states>)[state] ?? {
    label: state,
    light: "tb-gel tb-gel-silver",
  };
  return (
    <Collapsible.Trigger
      data-slot="tool-header"
      data-state={state}
      className={cn(
        "flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-[15px] bg-(--tb-glass-mid) bg-[linear-gradient(var(--tb-glass-top),transparent_42%,var(--tb-glass-end))] px-3 py-2 text-start shadow-[inset_0_1px_0_var(--tb-gloss),inset_0_-1px_0_var(--tb-lip)] transition-[background-color] duration-120 not-data-disabled:hover:bg-(--tb-glass-hover) not-data-disabled:active:bg-(--tb-glass-press) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-tb-ring data-disabled:cursor-default data-panel-open:rounded-b-none forced-colors:text-[CanvasText] motion-reduce:transition-none",
        "group-data-[variant=flat]/tool:bg-transparent group-data-[variant=flat]/tool:bg-none group-data-[variant=flat]/tool:shadow-none group-data-[variant=flat]/tool:not-data-disabled:hover:bg-tb-track",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative isolate flex size-5 shrink-0 items-center justify-center rounded-full [--tb-elevation:0_0_transparent] before:inset-x-[18%]! before:top-[4%]! before:h-[36%]! forced-colors:border-[CanvasText] forced-colors:text-[CanvasText]",
          light,
        )}
      >
        {icon ? (
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
          >
            <path d={icon} />
          </svg>
        ) : (
          <Spinner className="size-3" />
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3">
        <span className="min-w-0 flex-1 basis-32 font-medium wrap-anywhere">
          {children ?? title ?? toolName ?? type?.replace(/^tool-/, "")}
        </span>
        <span className={cn("text-sm text-tb-ink-muted forced-colors:text-[CanvasText]", state === "output-error" && "text-tb-danger")}>
          {stateLabel ?? label}
        </span>
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4 shrink-0 transition-[rotate] duration-200 in-data-disabled:hidden in-data-panel-open:rotate-180 motion-reduce:transition-none"
      >
        <path d="m4 6.5 4 4 4-4" />
      </svg>
    </Collapsible.Trigger>
  );
}

/** The part that opens. Put ToolInput and ToolOutput in it, or anything else. */
function ToolContent({
  className,
  children,
  ...props
}: Omit<Collapsible.Panel.Props, "className"> & { className?: string }) {
  return (
    <Collapsible.Panel
      data-slot="tool-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <div className={cn("flex flex-col gap-3 border-t border-tb-line p-3", className)}>{children}</div>
    </Collapsible.Panel>
  );
}

// JSON has no BigInt.
const toJson = (value: unknown) =>
  JSON.stringify(value, (_, part) => (typeof part === "bigint" ? `${part}` : part), 2);

function Value({ label, value, error }: { label: React.ReactNode; value: unknown; error?: boolean }) {
  return (
    <>
      <div className="mb-1.5 text-sm font-medium">{label}</div>
      {React.isValidElement(value) ? (
        value
      ) : (
        <ScrollArea
          className={cn(
            "max-h-64 rounded-[8px] bg-tb-sunken forced-colors:border",
            error && "bg-tb-danger-soft text-tb-danger",
          )}
        >
          <pre
            // JSON runs from left to right in every language.
            dir={typeof value === "string" ? "auto" : "ltr"}
            className="px-3 py-2.5 font-mono text-[0.8125rem] leading-normal tracking-normal wrap-anywhere whitespace-pre-wrap"
          >
            {typeof value === "string" ? value : toJson(value)}
          </pre>
        </ScrollArea>
      )}
    </>
  );
}

/** What the tool was called with. An object is shown as JSON. */
function ToolInput({
  input,
  label = "Input",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** Text, an element, or a value to show as JSON. Nothing is shown while it is undefined. */
  input?: unknown;
  /** The heading above it. */
  label?: React.ReactNode;
}) {
  if (input === undefined) return null;
  return (
    <div data-slot="tool-input" {...props}>
      <Value label={label} value={input} />
    </div>
  );
}

/** What came back. Nothing is shown until there is an output or an error. */
function ToolOutput({
  output,
  errorText,
  label = errorText ? "Error" : "Output",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** Text, an element such as a table, or a value to show as JSON. */
  output?: unknown;
  /** Why the call failed. It is shown instead of the output. */
  errorText?: string;
  /** The heading above it. It is "Output", or "Error" with an `errorText`. */
  label?: React.ReactNode;
}) {
  const value = errorText || output;
  if (value === undefined || value === null || value === "") return null;
  return (
    <div data-slot="tool-output" {...props}>
      <Value label={label} value={value} error={!!errorText} />
    </div>
  );
}

export { Tool, ToolHeader, ToolContent, ToolInput, ToolOutput, type ToolState };
