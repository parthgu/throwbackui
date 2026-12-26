"use client";

import { useState } from "react";
import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import { DatePicker } from "@throwbackui/react/date-picker";
import { Input } from "@throwbackui/react/input";

export default function DatePickerForm() {
  const [sent, setSent] = useState("");

  return (
    <Form
      validationMode="onBlur"
      className="flex w-full max-w-xs flex-col items-start gap-5"
      onFormSubmit={(values) => setSent(`${values.name} is booked for ${values.visit}.`)}
    >
      <Field.Root name="name" className="flex w-full flex-col gap-1.5">
        <Field.Label className="w-fit font-medium">Name</Field.Label>
        <Input required placeholder="Ada Moreno" autoComplete="off" />
        <Field.Error className="text-sm text-tb-danger">Write your name.</Field.Error>
      </Field.Root>
      <Field.Root name="visit" className="flex w-full flex-col gap-1.5">
        <Field.Label className="w-fit font-medium">Day of your visit</Field.Label>
        <DatePicker required />
        <Field.Description className="text-sm text-tb-ink-muted">
          We are open every day.
        </Field.Description>
        <Field.Error className="text-sm text-tb-danger" />
      </Field.Root>
      <div className="flex flex-col items-start gap-3">
        <Button type="submit">Book the visit</Button>
        <p role="status" className="text-sm text-tb-ink-muted">
          {sent}
        </p>
      </div>
    </Form>
  );
}
