"use client";

import { DatePicker } from "@throwbackui/react/date-picker";
import { Field, FieldError, FieldLabel } from "@throwbackui/react/field";

export default function DatePickerBirthday() {
  return (
    <Field validationMode="onBlur" className="max-w-xs">
      <FieldLabel>Date of birth</FieldLabel>
      <DatePicker
        name="birthday"
        captionLayout="dropdown"
        startMonth={new Date(1916, 0)}
        endMonth={new Date(2026, 11)}
        defaultMonth={new Date(1990, 0)}
      />
      <FieldError role="alert" />
    </Field>
  );
}
