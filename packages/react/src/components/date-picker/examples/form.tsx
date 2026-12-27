"use client";

import { useState } from "react";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import { DatePicker } from "@throwbackui/react/date-picker";
import { Field, FieldDescription, FieldError, FieldLabel } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";

export default function DatePickerForm() {
  const [sent, setSent] = useState("");

  return (
    <Form
      validationMode="onBlur"
      className="flex w-full max-w-xs flex-col items-start gap-5"
      onFormSubmit={(values) => setSent(`${values.name} is booked for ${values.visit}.`)}
    >
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input required placeholder="Ada Moreno" autoComplete="off" />
        <FieldError match="valueMissing">Write your name.</FieldError>
      </Field>
      <Field name="visit">
        <FieldLabel>Day of your visit</FieldLabel>
        <DatePicker required />
        <FieldDescription>We are open every day.</FieldDescription>
        <FieldError role="alert" />
      </Field>
      <div className="flex flex-col items-start gap-3">
        <Button type="submit">Book the visit</Button>
        <p role="status" className="text-sm text-tb-ink-muted">
          {sent}
        </p>
      </div>
    </Form>
  );
}
