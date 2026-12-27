"use client";

import * as React from "react";
import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field";
import { cn } from "cn";
import { useEarlyText } from "@/registry/throwbackui/hooks/use-early-text";
import { useFormReset } from "@/registry/throwbackui/hooks/use-form-reset";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/** What someone sets on the whole input and only a slot can use. */
type ForSlots = Pick<
  React.ComponentProps<"input">,
  "aria-label" | "aria-labelledby" | "aria-invalid" | "autoFocus"
>;
const SlotContext = React.createContext<ForSlots>({});
/** The ids of the help text and the error of a Field. */
const DescriptionContext = React.createContext<string | undefined>(undefined);

/** Contains the slots and manages the code. It accepts digits, unless you set a `pattern`. */
function InputOTP({
  className,
  containerClassName,
  maxLength,
  onChange,
  onComplete,
  pattern,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-invalid": invalid,
  autoFocus,
  ref,
  ...props
}: Omit<
  OTPFieldPrimitive.Root.Props,
  "ref" | "className" | "length" | "onChange" | "onValueChange" | "onValueComplete" | "autoFocus"
> & {
  /** The first slot, for example to focus it. */
  ref?: React.Ref<HTMLInputElement>;
  className?: string;
  /** The same as `className`, for code written for shadcn/ui. */
  containerClassName?: string;
  /** The number of characters. Render the same number of slots. */
  maxLength: number;
  /** Called with the whole code when it changes. */
  onChange?: (value: string) => void;
  /** Called with the code when the last character is filled in. */
  onComplete?: (value: string) => void;
  /** A regular expression that each character has to match, such as `^[a-zA-Z0-9]+$`. */
  pattern?: string;
  /** Focuses the first empty slot when the page loads. */
  autoFocus?: boolean;
}) {
  const root = React.useRef<HTMLDivElement>(null);
  const [key, resetRef] = useFormReset(root);
  React.useImperativeHandle(ref, () => root.current!.querySelector("input")!);
  React.useLayoutEffect(() => {
    // Base UI only checks the length of its own types of code. This is the input that is sent.
    if (pattern) (root.current!.nextElementSibling as HTMLInputElement).pattern = `.{${maxLength}}`;
  }, [key, pattern, maxLength]);
  const slots = React.useMemo(
    () => ({ "aria-label": label, "aria-labelledby": labelledBy, "aria-invalid": invalid, autoFocus }),
    [label, labelledBy, invalid, autoFocus],
  );

  return (
    <SlotContext value={slots}>
      <OTPFieldPrimitive.Root
        key={key}
        ref={resetRef}
        data-slot="input-otp"
        length={maxLength}
        aria-label={label}
        aria-labelledby={labelledBy}
        onValueChange={(value) => onChange?.(value)}
        onValueComplete={(value) => onComplete?.(value)}
        className={cn(
          "flex w-fit max-w-full items-center gap-2 tracking-(--tb-tracking)",
          containerClassName,
          className,
        )}
        // Focus is always in a slot, so the slots are what the help text and the error describe.
        render={({ "aria-describedby": description, ...root }) => (
          <DescriptionContext value={description}>
            <div {...root} />
          </DescriptionContext>
        )}
        {...(pattern && matching(pattern))}
        {...props}
      />
    </SlotContext>
  );
}

/** Leaves out every character that breaks the pattern. */
function matching(pattern: string) {
  const expression = new RegExp(pattern);
  return {
    validationType: "none",
    inputMode: expression.test("a") || expression.test("A") ? "text" : "numeric",
    normalizeValue: (value: string) =>
      [...value].filter((character) => expression.test(character)).join(""),
  } as const;
}

/** Joins the slots inside it. */
function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "isolate flex min-w-0 items-center rounded-(--tb-radius-field) has-aria-invalid:ring-1 has-aria-invalid:ring-tb-danger",
        className,
      )}
      {...props}
    />
  );
}

const isOn = (flag?: React.AriaAttributes["aria-invalid"]) => Boolean(flag) && flag !== "false";

/** One character. */
function InputOTPSlot({
  index: _index,
  className,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  ref,
  ...props
}: Omit<OTPFieldPrimitive.Input.Props, "className"> & {
  className?: string;
  /** Not needed. Slots are numbered in the order they are in. */
  index?: number;
}) {
  const { "aria-label": groupLabel, "aria-labelledby": groupLabelledBy, ...shared } = React.use(SlotContext);
  const description = React.use(DescriptionContext);
  const early = useEarlyText();
  React.useImperativeHandle(ref, () => early.current!);

  return (
    <OTPFieldPrimitive.Input
      ref={early}
      data-slot="input-otp-slot"
      render={(slot, { index, length, valid }) => {
        const invalid = shared["aria-invalid"] ?? slot["aria-invalid"] ?? (valid === false || undefined);
        return (
          <input
            {...slot}
            // The first slot has the label of the whole input, and the others say where they are.
            aria-label={label ?? (index ? `Character ${index + 1} of ${length}` : groupLabel)}
            aria-labelledby={labelledBy ?? (index || label ? undefined : (groupLabelledBy ?? slot["aria-labelledby"]))}
            aria-invalid={invalid}
            aria-describedby={slot["aria-describedby"] ?? (!index || isOn(invalid) ? description : undefined)}
            autoFocus={shared.autoFocus && slot.tabIndex === 0}
          />
        );
      }}
      className={cn(
        "relative size-10 min-w-0 shrink border border-tb-edge-strong bg-tb-surface text-center text-lg font-medium text-tb-ink tabular-nums transition-[border-color] duration-120 not-first:-ms-px first:rounded-s-(--tb-radius-field) last:rounded-e-(--tb-radius-field) focus-visible:z-10 focus-visible:border-tb-ring focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-tb-ring disabled:cursor-not-allowed disabled:bg-tb-disabled disabled:text-tb-ink-muted aria-invalid:border-tb-danger aria-invalid:focus-visible:outline-tb-danger motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

/** A dash between two groups. */
function InputOTPSeparator({
  className,
  children,
  ...props
}: Omit<OTPFieldPrimitive.Separator.Props, "className"> & { className?: string }) {
  return (
    <OTPFieldPrimitive.Separator
      data-slot="input-otp-separator"
      className={cn("flex shrink-0 items-center text-tb-ink-muted", className)}
      {...props}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="size-4"
        >
          <path d="M4 8h8" />
        </svg>
      )}
    </OTPFieldPrimitive.Separator>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
