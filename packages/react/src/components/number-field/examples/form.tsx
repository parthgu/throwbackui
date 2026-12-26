"use client";

import { useState } from "react";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@throwbackui/react/field";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@throwbackui/react/number-field";

export default function NumberFieldForm() {
  const [sent, setSent] = useState("");

  return (
    <Form
      className="flex w-full max-w-xs flex-col items-start gap-5"
      onFormSubmit={({ seats }) => setSent(`Ordered ${seats} seats.`)}
    >
      <Field name="seats">
        <FieldLabel>Seats</FieldLabel>
        <NumberField required min={1} max={50}>
          <NumberFieldGroup>
            <NumberFieldDecrement />
            <NumberFieldInput placeholder="0" />
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>
        <FieldDescription>From 1 to 50.</FieldDescription>
        <FieldError match="valueMissing">Enter the number of seats.</FieldError>
      </Field>
      <Button type="submit">Order</Button>
      <p role="status" className="min-h-5 text-sm text-tb-ink-muted">
        {sent}
      </p>
    </Form>
  );
}
