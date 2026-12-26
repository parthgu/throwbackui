"use client";

import { DatePicker } from "@throwbackui/react/date-picker";
import { Field, FieldError, FieldLabel } from "@throwbackui/react/field";

const day = new Date(2026, 11, 25);

export default function DatePickerStates() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <Field disabled>
        <FieldLabel>Disabled</FieldLabel>
        <DatePicker defaultValue={day} />
      </Field>
      <Field>
        <FieldLabel>Read only</FieldLabel>
        <DatePicker readOnly defaultValue={day} />
      </Field>
      <Field invalid>
        <FieldLabel>With an error</FieldLabel>
        <DatePicker defaultValue={day} />
        <FieldError match>
          We are closed that day.
        </FieldError>
      </Field>
    </div>
  );
}
