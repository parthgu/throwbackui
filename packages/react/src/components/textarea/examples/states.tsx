"use client";

import { Field, FieldError, FieldGroup, FieldLabel } from "@throwbackui/react/field";
import { Textarea } from "@throwbackui/react/textarea";

export default function TextareaStates() {
  return (
    <FieldGroup className="max-w-sm">
      <Field name="reason" invalid>
        <FieldLabel>Reason for the refund</FieldLabel>
        <Textarea defaultValue="Broken" />
        <FieldError>Tell us a little more, so we can find the order.</FieldError>
      </Field>
      <Field name="terms" disabled>
        <FieldLabel>Contract notes</FieldLabel>
        <Textarea defaultValue="Signed in March. Changes need both sides to agree." />
      </Field>
    </FieldGroup>
  );
}
