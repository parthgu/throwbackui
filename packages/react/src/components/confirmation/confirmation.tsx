"use client";

import * as React from "react";
import { cn } from "cn";
import { Button } from "@/registry/throwbackui/ui/button";

type Answer = "requested" | "accepted" | "rejected";

const icons: Record<Answer, string> = {
  requested: "M6 6.4a2 2 0 1 1 2.9 1.8c-.6.3-.9.7-.9 1.2M8 11.6v.1",
  accepted: "m4.75 8.25 2.25 2.25 4.25-4.75",
  rejected: "M5 8h6",
};

const glass =
  "bg-(--tb-glass-mid) bg-[linear-gradient(var(--tb-glass-top),transparent_42%,var(--tb-glass-end))]";

const ConfirmationContext = React.createContext<{
  answer: Answer;
  titleId: string;
  setTitleId: (id?: string) => void;
  setDescriptionId: (id?: string) => void;
  root: React.RefObject<HTMLDivElement | null>;
} | null>(null);

function useConfirmation() {
  const context = React.use(ConfirmationContext);
  if (!context) throw new Error("The parts of Confirmation have to be inside <Confirmation>.");
  return context;
}

/** Shows nothing until there is an `approval`. */
function Confirmation({
  className,
  approval,
  state,
  ref,
  ...props
}: React.ComponentProps<"div"> & {
  /** The question. Leave out `approved` while it is open, and set it to the answer after that. */
  approval?: { id?: string; approved?: boolean; reason?: string };
  /** The state of the tool call, if you have one. The values are the same as in many AI libraries. */
  state?:
    | "input-streaming"
    | "input-available"
    | "approval-requested"
    | "approval-responded"
    | "output-available"
    | "output-error"
    | "output-denied";
}) {
  const ownId = React.useId();
  const [titleId = ownId, setTitleId] = React.useState<string>();
  const [descriptionId, setDescriptionId] = React.useState<string>();
  const root = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => root.current!);
  if (!approval || state?.startsWith("input")) return null;

  const denied = approval.approved === false || state === "output-denied";
  const answer = denied ? "rejected" : approval.approved ? "accepted" : "requested";
  return (
    <ConfirmationContext value={{ answer, titleId, setTitleId, setDescriptionId, root }}>
      <div
        ref={root}
        data-slot="confirmation"
        data-answer={answer}
        role="group"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className={cn(
          "group/confirmation flex w-full min-w-0 flex-col gap-1 overflow-hidden rounded-(--tb-radius-tile) border border-tb-edge bg-tb-surface px-5 py-4 text-base tracking-(--tb-tracking) wrap-anywhere text-tb-ink shadow-(--tb-shadow-low) focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring",
          answer !== "requested" && `${glass} py-3`,
          className,
        )}
        {...props}
      />
    </ConfirmationContext>
  );
}

/** The question, and later the answer. It names the group for screen readers. */
function ConfirmationTitle({ className, children, id, ...props }: React.ComponentProps<"div">) {
  const { titleId, setTitleId, answer } = useConfirmation();
  React.useLayoutEffect(() => setTitleId(id), [id, setTitleId]);
  return (
    <div
      id={titleId}
      data-slot="confirmation-title"
      className={cn("flex items-start gap-2.5 font-medium", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className="tb-gel tb-gel-silver relative isolate mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full [--tb-elevation:0_0_transparent] before:inset-x-[18%]! before:top-[4%]! before:h-[36%]!"
      >
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <path d={icons[answer]} />
        </svg>
      </span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** What happens after a yes, and whether it can be undone. */
function ConfirmationDescription({ className, id, ...props }: React.ComponentProps<"div">) {
  const { setDescriptionId } = useConfirmation();
  const ownId = React.useId();
  const descriptionId = id ?? ownId;
  React.useLayoutEffect(() => {
    setDescriptionId(descriptionId);
    return () => setDescriptionId(undefined);
  }, [descriptionId, setDescriptionId]);
  return (
    <div
      id={descriptionId}
      data-slot="confirmation-description"
      className={cn("ps-7.5 text-sm text-tb-ink-muted", className)}
      {...props}
    />
  );
}

/** Its content only shows while the question is open. */
function ConfirmationRequest({ children }: { children?: React.ReactNode }) {
  return useConfirmation().answer === "requested" ? children : null;
}

/** Its content only shows after a yes. */
function ConfirmationAccepted({ children }: { children?: React.ReactNode }) {
  return useConfirmation().answer === "accepted" ? children : null;
}

/** Its content only shows after a no. */
function ConfirmationRejected({ children }: { children?: React.ReactNode }) {
  return useConfirmation().answer === "rejected" ? children : null;
}

/** The row of buttons. It disappears after the answer. */
function ConfirmationActions(props: React.ComponentProps<"div">) {
  return useConfirmation().answer === "requested" ? <Actions {...props} /> : null;
}

function Actions({ className, ...props }: React.ComponentProps<"div">) {
  const { root } = useConfirmation();

  // The buttons disappear with the answer, and focus with them. The group then reads out the answer.
  React.useLayoutEffect(
    () => () => {
      if (root.current?.contains(document.activeElement)) root.current.focus({ preventScroll: true });
    },
    [root],
  );

  return (
    <div
      data-slot="confirmation-actions"
      className={cn(
        glass,
        "-mx-5 mt-3 -mb-4 flex flex-wrap justify-end gap-2 border-t border-tb-edge px-[16px] py-3",
        className,
      )}
      {...props}
    />
  );
}

/** A Button. Use `variant="destructive"` for a yes that deletes something. */
function ConfirmationAction({ className, size = "default", ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="confirmation-action"
      size={size}
      // A long label wraps when the text is large and the screen is narrow.
      className={cn(
        size === "default" &&
          "h-auto min-h-10 max-w-full rounded-[min(var(--tb-radius-control),1.25rem)] px-[18px] py-1 leading-tight whitespace-normal",
        className,
      )}
      {...props}
    />
  );
}

export {
  Confirmation,
  ConfirmationTitle,
  ConfirmationDescription,
  ConfirmationRequest,
  ConfirmationAccepted,
  ConfirmationRejected,
  ConfirmationActions,
  ConfirmationAction,
};
