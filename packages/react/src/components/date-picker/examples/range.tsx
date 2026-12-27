"use client";

import { DatePicker } from "@throwbackui/react/date-picker";
import { Field, FieldError, FieldLabel } from "@throwbackui/react/field";

export default function DatePickerRange() {
  return (
    <Field validationMode="onBlur" className="max-w-sm">
      <FieldLabel>Your stay</FieldLabel>
      <DatePicker
        mode="range"
        name="stay"
        defaultValue={{ from: new Date(2026, 11, 28), to: new Date(2027, 0, 6) }}
      />
      <FieldError role="alert" />
    </Field>
  );
}
