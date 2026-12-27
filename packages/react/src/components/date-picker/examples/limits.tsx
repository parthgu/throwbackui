"use client";

import { DatePicker } from "@throwbackui/react/date-picker";
import { Field, FieldDescription, FieldError, FieldLabel } from "@throwbackui/react/field";

export default function DatePickerLimits() {
  return (
    <Field validationMode="onBlur" className="max-w-xs">
      <FieldLabel>First day at work</FieldLabel>
      <DatePicker
        name="start"
        defaultMonth={new Date(2027, 0)}
        disabled={[{ before: new Date(2027, 0, 4) }, { dayOfWeek: [0, 6] }]}
        messages={{ unavailable: "Pick a weekday from January 4, 2027." }}
      />
      <FieldDescription>Any weekday from January 4, 2027.</FieldDescription>
      <FieldError role="alert" />
    </Field>
  );
}
