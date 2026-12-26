"use client";

import { DatePicker } from "@throwbackui/react/date-picker";
import { Field, FieldLabel } from "@throwbackui/react/field";

export default function DatePickerRange() {
  return (
    <Field className="max-w-sm">
      <FieldLabel>Your stay</FieldLabel>
      <DatePicker
        mode="range"
        name="stay"
        defaultValue={{ from: new Date(2026, 11, 28), to: new Date(2027, 0, 6) }}
      />
    </Field>
  );
}
