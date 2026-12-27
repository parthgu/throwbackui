"use client";

import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import { Button } from "@/registry/throwbackui/ui/button";

type PromptInputContextValue = {
  text: string;
  setText: (text: string) => void;
  busy: boolean;
  disabled: boolean;
  canSend: boolean;
  setFiles: React.Dispatch<React.SetStateAction<number>>;
  onStop?: () => void;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
};

const PromptInputContext = React.createContext<PromptInputContextValue | null>(null);

function usePromptInput() {
  const context = React.useContext(PromptInputContext);
  if (!context) throw new Error("The parts of PromptInput have to be inside <PromptInput>.");
  return context;
}

/**
 * The form that contains the text and the buttons. Use `value` to fill in a suggestion or a
 * saved draft.
 */
function PromptInput({
  className,
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  status = "ready",
  onStop,
  disabled = false,
  onReset,
  onClick,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit" | "defaultValue"> & {
  /** The controlled text. Use it with `onValueChange`. */
  value?: string;
  /** The initial text, when uncontrolled. */
  defaultValue?: string;
  /** Called when the text changes, and with an empty string after sending. */
  onValueChange?: (value: string) => void;
  /**
   * Called when the user sends a message. The text is only empty if there is an attachment. The
   * text then clears and keeps focus.
   */
  onSubmit?: (text: string, event: React.SubmitEvent<HTMLFormElement>) => void;
  /** The status of the response. Sending is disabled while it is `submitted` or `streaming`. */
  status?: "ready" | "submitted" | "streaming" | "error";
  /** Called when the user stops the response. Without it, a spinner is shown instead of the stop button. */
  onStop?: () => void;
  /** Disables the textarea and the send button. */
  disabled?: boolean;
}) {
  const [ownText, setOwnText] = React.useState(defaultValue);
  const [files, setFiles] = React.useState(0);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const text = value ?? ownText;
  const busy = status === "submitted" || status === "streaming";
  const canSend = files > 0 || text.trim() !== "";

  function setText(next: string) {
    setOwnText(next);
    onValueChange?.(next);
  }

  return (
    <PromptInputContext value={{ text, setText, busy, disabled, canSend, setFiles, onStop, textareaRef }}>
      <form
        data-slot="prompt-input"
        data-status={status}
        data-disabled={disabled ? "" : undefined}
        className={cn(
          // The corners share a center with the round button inside.
          "flex w-full min-w-0 cursor-text flex-col rounded-[calc(var(--tb-radius-bubble)+8px)] border border-tb-edge-strong bg-tb-surface p-[7px] text-base tracking-(--tb-tracking) text-tb-ink transition-[border-color] duration-120 has-[textarea:focus-visible]:border-tb-ring has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-offset-1 has-[textarea:focus-visible]:outline-tb-ring has-[textarea[aria-invalid=true]]:border-tb-danger has-[textarea[aria-invalid=true]]:ring-1 has-[textarea[aria-invalid=true]]:ring-tb-danger has-[textarea[aria-invalid=true]:focus-visible]:outline-tb-danger data-disabled:cursor-not-allowed data-disabled:bg-tb-disabled data-disabled:text-tb-ink-muted motion-reduce:transition-none",
          className,
        )}
        onSubmit={(event) => {
          if (!canSend || busy || disabled) {
            event.preventDefault();
            return;
          }
          textareaRef.current?.focus();
          onSubmit?.(text, event);
          // With an `action`, the form sends itself, and React resets it when that is done.
          if (props.action) return;
          event.preventDefault();
          setText("");
        }}
        onReset={(event) => {
          onReset?.(event);
          if (!event.defaultPrevented) setText(defaultValue);
        }}
        onClick={(event) => {
          onClick?.(event);
          // The empty parts of the box act like the text area.
          const target = event.target as HTMLElement;
          if (target.matches("[data-slot^=prompt-input]:not(button)")) textareaRef.current?.focus();
        }}
        {...props}
      />
    </PromptInputContext>
  );
}

/** Grows with the text up to 12 lines, then scrolls. Change the limit with a `max-h-*` class. */
function PromptInputTextarea({
  className,
  ref,
  onChange,
  onKeyDown,
  disabled,
  id,
  ...props
}: Omit<React.ComponentProps<"textarea">, "value" | "defaultValue">) {
  const { text, setText, disabled: allDisabled, textareaRef } = usePromptInput();

  // Picks up text that was typed before React took the page over.
  React.useLayoutEffect(() => {
    const { value, defaultValue } = textareaRef.current!;
    if (value !== defaultValue) setText(value);
  }, []);

  return (
    // Through Base UI, so that a Field around it gives it a name and an error.
    <InputPrimitive
      id={id}
      value={text}
      disabled={disabled || allDisabled}
      render={
        <textarea
          ref={(element) => {
            textareaRef.current = element;
            if (typeof ref === "function") return ref(element);
            if (ref) ref.current = element;
          }}
          data-slot="prompt-input-textarea"
          rows={1}
          enterKeyHint="send"
          onChange={(event) => {
            onChange?.(event);
            setText(event.target.value);
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented || event.key !== "Enter" || event.shiftKey) return;
            // Enter also accepts a word in Japanese, Chinese or Korean. Safari only says so with 229.
            if (event.nativeEvent.isComposing || event.keyCode === 229) return;
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
          }}
          className={cn(
            "field-sizing-content max-h-77 min-h-11 w-full min-w-0 resize-none overflow-y-auto bg-transparent px-3 py-2.5 text-base wrap-break-word outline-none placeholder:text-tb-ink-muted placeholder:opacity-100 disabled:cursor-not-allowed",
            className,
          )}
          {...props}
        />
      }
    />
  );
}

/** The row of buttons under the text. */
function PromptInputFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="prompt-input-footer"
      className={cn("flex min-w-0 flex-wrap items-center gap-1.5", className)}
      {...props}
    />
  );
}

/** Sends the message. While a response is streaming, the same button stops it. */
function PromptInputSubmit({
  className,
  sendLabel = "Send",
  stopLabel = "Stop",
  disabled,
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "type" | "loading" | "children"> & {
  /** The name of the button for screen readers. */
  sendLabel?: string;
  /** Its name while a response is streaming. */
  stopLabel?: string;
}) {
  const { canSend, busy, disabled: allDisabled, onStop } = usePromptInput();
  const canStop = busy && onStop !== undefined;

  return (
    <Button
      type={canStop ? "button" : "submit"}
      size="icon"
      data-slot="prompt-input-submit"
      aria-label={canStop ? stopLabel : sendLabel}
      loading={busy && !canStop}
      disabled={disabled || allDisabled || (!busy && !canSend)}
      // It turns off the moment an answer ends, and focus has to survive that.
      focusableWhenDisabled
      onClick={(event) => {
        onClick?.(event);
        if (!canStop) return;
        // By the time the browser acts on this click, it can be a send button again.
        event.preventDefault();
        // The second half of a double click on send must not stop the answer.
        if (event.detail < 2) onStop();
      }}
      className={cn("ms-auto", className)}
      {...props}
    >
      {canStop ? <StopIcon /> : <SendIcon />}
    </Button>
  );
}

/** A list of files above the text. */
function PromptInputAttachments({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="prompt-input-attachments"
      className={cn("flex min-w-0 flex-wrap gap-1.5 px-1 pt-1", className)}
      {...props}
    />
  );
}

/** One file, with a button to remove it. */
function PromptInputAttachment({
  className,
  name,
  onRemove,
  removeLabel = `Remove ${name}`,
  children,
  ...props
}: React.ComponentProps<"li"> & {
  /** The name of the file. */
  name: string;
  /** Called when the user removes the file. Leave it out for a file that can't be removed. */
  onRemove?: () => void;
  /** The name of the remove button for screen readers. */
  removeLabel?: string;
}) {
  const { disabled, setFiles, textareaRef } = usePromptInput();
  React.useLayoutEffect(() => {
    setFiles((count) => count + 1);
    return () => setFiles((count) => count - 1);
  }, [setFiles]);

  return (
    <li
      data-slot="prompt-input-attachment"
      className={cn(
        "flex h-9 max-w-full min-w-0 cursor-default items-center gap-1.5 rounded-[calc(var(--tb-radius-bubble)-4px)] border border-tb-line bg-tb-canvas ps-3 pe-3 text-sm has-[button]:pe-1 sm:max-w-60 [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      {children}
      <span className="truncate" title={name}>
        {name}
      </span>
      {onRemove ? (
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label={removeLabel}
          disabled={disabled}
          onClick={() => {
            onRemove();
            // The button is about to disappear, and focus with it.
            textareaRef.current?.focus();
          }}
        >
          <RemoveIcon />
        </Button>
      ) : null}
    </li>
  );
}

function Icon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    />
  );
}

const SendIcon = () => (
  <Icon className="size-5">
    <path d="M8 13V3M3.75 7.25 8 3l4.25 4.25" />
  </Icon>
);
const StopIcon = () => (
  <Icon className="size-5" fill="currentColor" stroke="none">
    <rect x="3.5" y="3.5" width="9" height="9" rx="2" />
  </Icon>
);
const RemoveIcon = () => (
  <Icon>
    <path d="m4.5 4.5 7 7M11.5 4.5l-7 7" />
  </Icon>
);

export {
  PromptInput,
  PromptInputAttachments,
  PromptInputAttachment,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
};
