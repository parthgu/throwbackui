"use client";

import * as React from "react";
import { Field as FieldPrimitive } from "@base-ui/react/field";
import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { useFormReset } from "@/registry/throwbackui/hooks/use-form-reset";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

/** The Field a part is in. Base UI's parts only work inside one, and shadcn's also work outside. */
const FieldContext = React.createContext<{ name?: string } | null>(null);
/** Lets a Field tell the label around it that the two are a choice card. */
const CardContext = React.createContext<{ current: boolean } | null>(null);

/** Groups related fields under one legend. `disabled` disables every Field inside. */
function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return (
    <FieldsetPrimitive.Root
      data-slot="field-set"
      className={cn(
        "flex w-full min-w-0 flex-col gap-5 tracking-(--tb-tracking) has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className,
      )}
      {...props}
    />
  );
}

/** Names a FieldSet. Put it first. */
function FieldLegend({
  className,
  variant = "legend",
  ...props
}: React.ComponentProps<"legend"> & {
  /** `label` is the size of a field label, for a small set or one inside another. */
  variant?: "legend" | "label";
}) {
  // A real legend, and not Base UI's, because Base UI would also name a radio group inside with it.
  // Screen readers would then say it twice.
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "mb-3 leading-snug font-medium text-tb-ink has-[+[data-slot=field-description]]:mb-1 data-[variant=label]:text-base data-[variant=legend]:text-lg",
        className,
      )}
      {...props}
    />
  );
}

/** Stacks fields. Its width decides when `responsive` fields change layout. */
function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex w-full flex-col gap-5 data-[slot=checkbox-group]:gap-3",
        className,
      )}
      {...props}
    />
  );
}

const fieldVariants = cva(
  // A checkbox or radio button lines up with the first line of its label.
  "group/field relative flex w-full min-w-0 tracking-(--tb-tracking) has-[>:is([role=checkbox],[role=radio])]:items-start [&>:is([role=checkbox],[role=radio])]:mt-[0.0625rem]",
  {
    variants: {
      /** Horizontal puts the label beside the control. Responsive does so once its FieldGroup is wide enough. */
      orientation: {
        vertical:
          "flex-col gap-1.5 has-[>[data-slot=checkbox-group]]:gap-2.5 has-[>[data-slot=radio-group]]:gap-2.5 *:data-[slot=select-trigger]:w-full",
        horizontal:
          "flex-row items-center gap-x-2.5 has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto",
        responsive:
          "flex-col gap-1.5 @max-md/field-group:*:data-[slot=select-trigger]:w-full @md/field-group:flex-row @md/field-group:*:w-auto @md/field-group:items-center @md/field-group:gap-x-4 @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  },
);

const isOn = (flag?: boolean | "true" | "false") => flag !== undefined && String(flag) !== "false";

/** One control with its label, help text and error. */
function Field({
  className,
  orientation = "vertical",
  name,
  "data-invalid": dataInvalid,
  "data-disabled": dataDisabled,
  invalid,
  dirty,
  touched,
  actionsRef,
  validate,
  validationMode,
  validationDebounceTime,
  disabled,
  ref,
  ...props
}: Omit<FieldPrimitive.Root.Props, "className"> &
  VariantProps<typeof fieldVariants> & {
    className?: string;
    /** The same as `invalid`, for code written for shadcn/ui. */
    "data-invalid"?: boolean | "true" | "false";
    /** The same as `disabled`, for code written for shadcn/ui. */
    "data-disabled"?: boolean | "true" | "false";
  }) {
  // Takes the error away as well.
  const [key, resetRef] = useFormReset(ref, (field) => "invalid" in field.dataset);
  const parent = React.use(FieldContext);
  const card = React.use(CardContext);
  React.useLayoutEffect(() => {
    if (card) card.current = true;
  }, [card]);

  const shared = {
    ref: resetRef,
    "data-slot": "field",
    "data-orientation": orientation,
    className: cn(fieldVariants({ orientation }), className),
    disabled: disabled ?? isOn(dataDisabled),
    ...props,
  };
  // A field with a name has one value, so a field inside it is one choice of a group.
  const isChoice = Boolean(parent?.name) && !name;
  const context = React.useMemo(() => ({ name: name ?? parent?.name }), [name, parent?.name]);

  return (
    <FieldContext value={context}>
      {isChoice ? (
        <FieldPrimitive.Item {...(shared as FieldPrimitive.Item.Props)} />
      ) : (
        <FieldPrimitive.Root
          key={key}
          {...{ name, dirty, touched, actionsRef, validate, validationMode, validationDebounceTime }}
          invalid={invalid ?? isOn(dataInvalid)}
          {...shared}
        />
      )}
    </FieldContext>
  );
}

/** Puts a label and its help text in one column, beside the control. */
function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn("group/field-content flex min-w-0 flex-1 flex-col gap-0.5", className)}
      {...props}
    />
  );
}

/**
 * Labels the control in the same field. Pressing it focuses or switches the control. Put a whole
 * Field inside it to make a choice card.
 */
function FieldLabel({ className, id, htmlFor, ...props }: React.ComponentProps<"label">) {
  const inField = React.use(FieldContext) !== null;
  // Whether a Field is inside is only known once it has rendered, and its effect runs before this one.
  const cardRef = React.useRef(false);
  const [card, setCard] = React.useState<boolean>();
  React.useLayoutEffect(() => setCard(cardRef.current), []);

  const shared = {
    "data-slot": "field-label",
    className: cn(
      "group/field-label peer/field-label flex w-fit gap-2 text-base leading-snug font-medium tracking-(--tb-tracking) text-tb-ink data-disabled:text-tb-ink-muted",
      // The choice card
      "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:cursor-pointer has-[>[data-slot=field]]:rounded-(--tb-radius-field) has-[>[data-slot=field]]:border has-[>[data-slot=field]]:border-tb-edge has-[>[data-slot=field]]:bg-tb-surface has-[>[data-slot=field]]:transition-[background-color,border-color] has-[>[data-slot=field]]:duration-120 has-[>[data-slot=field]]:select-none motion-reduce:has-[>[data-slot=field]]:transition-none *:data-[slot=field]:p-3.5",
      "has-[>[data-slot=field]]:not-has-data-disabled:hover:border-tb-edge-strong has-[>[data-slot=field]]:has-data-checked:border-tb-ring has-[>[data-slot=field]]:has-data-checked:bg-tb-soft has-[>[data-slot=field]]:not-has-data-disabled:has-data-checked:hover:border-tb-ring",
      "has-[>[data-slot=field]]:has-data-disabled:cursor-not-allowed has-[>[data-slot=field]]:has-data-disabled:bg-tb-disabled has-[>[data-slot=field]]:has-data-disabled:text-tb-ink-muted",
      // The ring goes around the card, and not around the small control as well.
      "has-[>[data-slot=field]]:has-[[role]:focus-visible]:outline-2 has-[>[data-slot=field]]:has-[[role]:focus-visible]:outline-offset-3 has-[>[data-slot=field]]:has-[[role]:focus-visible]:outline-tb-ring [&>[data-slot=field]_[role]:focus-visible]:outline-none",
      "forced-colors:has-[>[data-slot=field]]:has-data-checked:border-[Highlight]",
      className,
    ),
    ...props,
  };

  return (
    <CardContext value={cardRef}>
      {inField ? (
        // A card labels only the field inside it. An empty id keeps Base UI from using the card to
        // name the group around it.
        <FieldPrimitive.Label
          {...shared}
          id={card === false ? id : ""}
          {...(card || htmlFor ? { htmlFor } : null)}
        />
      ) : (
        <label id={id} htmlFor={htmlFor} {...shared} />
      )}
    </CardContext>
  );
}

/**
 * Looks like a label and names the control for screen readers, but is not a `<label>`. Use it in a
 * choice card, and for a radio group, a checkbox group or a slider.
 */
function FieldTitle({ className, ...props }: React.ComponentProps<"div">) {
  const inField = React.use(FieldContext) !== null;
  const inCard = React.use(CardContext) !== null;
  const shared = {
    "data-slot": "field-label",
    className: cn(
      "flex w-fit items-center gap-2 text-base leading-snug font-medium tracking-(--tb-tracking) text-tb-ink data-disabled:text-tb-ink-muted",
      className,
    ),
    ...props,
  };
  if (!inField) return <div {...shared} />;

  // In a card, the label around it already reacts to being pressed.
  const leaveToLabel = inCard
    ? (event: { preventBaseUIHandler: () => void }) => event.preventBaseUIHandler()
    : undefined;
  return (
    <FieldPrimitive.Label
      nativeLabel={false}
      render={<div {...shared} />}
      onClick={leaveToLabel}
      onPointerDown={leaveToLabel}
    />
  );
}

/** Help text. Inside a field, screen readers read it with the control. */
function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  const Part = React.use(FieldContext) ? FieldPrimitive.Description : "p";
  return (
    <Part
      data-slot="field-description"
      className={cn(
        "text-start text-sm leading-normal font-normal tracking-(--tb-tracking) text-tb-ink-muted [&>a]:text-tb-link [&>a]:underline [&>a]:underline-offset-4",
        className,
      )}
      {...props}
    />
  );
}

/** A line between fields, with optional text in the middle. */
function FieldSeparator({ children, className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role={children ? undefined : "separator"}
      data-slot="field-separator"
      data-content={Boolean(children)}
      className={cn(
        "flex w-full items-center gap-3 text-sm tracking-(--tb-tracking) text-tb-ink-muted before:flex-1 before:border-t before:border-tb-line data-[content=true]:after:flex-1 data-[content=true]:after:border-t data-[content=true]:after:border-tb-line",
        className,
      )}
      {...props}
    >
      {children ? <span data-slot="field-separator-content">{children}</span> : null}
    </div>
  );
}

/**
 * The error message. When empty, it shows Base UI's own message. With children or `errors` it
 * shows right away, unless `match` names the failed check it is for.
 */
function FieldError({
  className,
  children,
  errors,
  match,
  ...props
}: React.ComponentProps<"div"> &
  Pick<FieldPrimitive.Error.Props, "match"> & {
    /** Messages from a form library or a schema. Repeated ones are shown once. */
    errors?: Array<{ message?: string } | undefined>;
  }) {
  const inField = React.use(FieldContext) !== null;
  const messages = [...new Set(errors?.flatMap((error) => error?.message || []))];
  const content =
    children ||
    (messages.length > 1 ? (
      <ul>
        {messages.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    ) : (
      messages[0]
    ));

  const shared = {
    "data-slot": "field-error",
    className: cn(
      "text-start text-sm leading-normal font-normal tracking-(--tb-tracking) text-tb-danger [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-0.5 [&_ul]:ps-4",
      className,
    ),
    ...props,
    ...(content ? { children: content } : null),
  };
  // Inside a field the message describes the control, which gets focus. Outside, nothing would read it.
  if (!inField) return content ? <div role="alert" {...shared} /> : null;
  return <FieldPrimitive.Error match={match ?? (content ? true : undefined)} {...shared} />;
}

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
};
