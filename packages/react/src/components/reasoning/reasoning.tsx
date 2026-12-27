"use client";

import * as React from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import { cn } from "cn";
import { Spinner } from "@/registry/throwbackui/ui/spinner";

type ReasoningContextValue = {
  /** Whether the model is still thinking. */
  isStreaming: boolean;
  isOpen: boolean;
  /** How long it took, in seconds. Undefined until it is known. */
  duration: number | undefined;
};

const ReasoningContext = React.createContext<ReasoningContextValue | null>(null);

/** The state of the Reasoning around a component, for a trigger of your own. */
function useReasoning() {
  const context = React.use(ReasoningContext);
  if (!context) throw new Error("The parts of Reasoning have to be inside <Reasoning>.");
  return context;
}

/** Opens while the model thinks and closes when it is done, unless the user opens or closes it. */
function Reasoning({
  className,
  isStreaming = false,
  open,
  defaultOpen,
  onOpenChange,
  duration,
  ref,
  ...props
}: Omit<Collapsible.Root.Props, "className"> & {
  className?: string;
  /** Whether the model is still thinking. */
  isStreaming?: boolean;
  /** Sets whether it is open at first, and stops it from opening and closing by itself. */
  defaultOpen?: boolean;
  /** How long it took, in seconds. It is measured if the component was there from the start. */
  duration?: number;
}) {
  const [choice, setChoice] = React.useState(defaultOpen);
  const [measured, setMeasured] = React.useState<number>();
  const isOpen = open ?? choice ?? isStreaming;
  const root = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => root.current!);

  // It can close while a link in the text has focus, and focus would be lost.
  React.useLayoutEffect(() => {
    const find = (part: string) => root.current!.querySelector<HTMLElement>(`[data-slot=reasoning-${part}]`);
    if (!isOpen && find("content")?.contains(document.activeElement)) find("trigger")?.focus({ preventScroll: true });
  }, [isOpen]);

  React.useEffect(() => {
    if (!isStreaming) return;
    const start = performance.now();
    return () => setMeasured(Math.max(1, Math.round((performance.now() - start) / 1000)));
  }, [isStreaming]);

  const context = { isStreaming, isOpen, duration: duration ?? measured };
  return (
    <ReasoningContext value={context}>
      <Collapsible.Root
        ref={root}
        data-slot="reasoning"
        data-streaming={isStreaming ? "" : undefined}
        open={isOpen}
        onOpenChange={(next, details) => {
          onOpenChange?.(next, details);
          if (!details.isCanceled) setChoice(next);
        }}
        className={cn("w-full min-w-0 text-base tracking-(--tb-tracking) text-tb-ink", className)}
        {...props}
      />
    </ReasoningContext>
  );
}

function message(isStreaming: boolean, duration?: number) {
  if (isStreaming) return "Thinking…";
  if (duration === undefined) return "Thought";
  return `Thought for ${duration} ${duration === 1 ? "second" : "seconds"}`;
}

/** The button that opens the text. It says "Thinking…", and then how long it took. */
function ReasoningTrigger({
  className,
  children,
  getThinkingMessage = message,
  ...props
}: Omit<Collapsible.Trigger.Props, "className"> & {
  className?: string;
  /** Returns the text of the button. Use it to translate it. */
  getThinkingMessage?: (isStreaming: boolean, duration?: number) => React.ReactNode;
}) {
  const { isStreaming, duration } = useReasoning();
  return (
    <Collapsible.Trigger
      data-slot="reasoning-trigger"
      className={cn(
        "tb-glass relative isolate flex min-h-9 w-fit max-w-full cursor-pointer items-center gap-2 rounded-[18px] py-1 ps-2 pe-3 text-start text-[0.9375rem] font-medium [--tb-elevation:0_1px_2px_var(--tb-shade-soft)] transition-[background-color] duration-120 before:rounded-[17px] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring data-disabled:cursor-default motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <span
            aria-hidden="true"
            className={cn(
              "tb-gel relative isolate flex size-5 shrink-0 items-center justify-center rounded-full [--tb-elevation:0_0_transparent] before:inset-x-[18%]! before:top-[4%]! before:h-[36%]!",
              !isStreaming && "tb-gel-silver",
            )}
          >
            {isStreaming ? (
              <Spinner className="size-3" />
            ) : (
              <Icon className="size-3.5" d="M6 11.25h4M6.75 13.5h2.5M5.9 9C4.9 8.3 4.25 7.4 4.25 6a3.75 3.75 0 0 1 7.5 0c0 1.4-.65 2.3-1.65 3" />
            )}
          </span>
          <span className="min-w-0 tabular-nums">{getThinkingMessage(isStreaming, duration)}</span>
          <Icon
            className="size-4 transition-[rotate] duration-200 in-data-disabled:hidden in-data-panel-open:rotate-180 motion-reduce:transition-none"
            d="m4 6.5 4 4 4-4"
          />
        </>
      )}
    </Collapsible.Trigger>
  );
}

function Icon({ className, d }: { className: string; d: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("shrink-0", className)}
    >
      <path d={d} />
    </svg>
  );
}

/** The text of the model. It keeps line breaks. Pass elements if you render Markdown. */
function ReasoningContent({
  className,
  children,
  ...props
}: Omit<Collapsible.Panel.Props, "className"> & { className?: string }) {
  return (
    <Collapsible.Panel
      data-slot="reasoning-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <div
        className={cn(
          "ms-[17px] mt-2 border-s-2 border-tb-line py-0.5 ps-4 text-[0.9375rem] leading-relaxed wrap-anywhere text-tb-ink-muted",
          typeof children === "string" && "whitespace-pre-wrap",
          className,
        )}
      >
        {children}
      </div>
    </Collapsible.Panel>
  );
}

export { Reasoning, ReasoningTrigger, ReasoningContent, useReasoning };
