"use client";

import { Field } from "@base-ui/react/field";
import { DatePicker } from "@throwbackui/react/date-picker";

export default function DatePickerBirthday() {
  return (
    <Field.Root className="flex w-full max-w-xs flex-col gap-1.5">
      <Field.Label className="w-fit font-medium">Date of birth</Field.Label>
      <DatePicker
        name="birthday"
        captionLayout="dropdown"
        startMonth={new Date(1916, 0)}
        endMonth={new Date(2026, 11)}
        defaultMonth={new Date(1990, 0)}
      />
    </Field.Root>
  );
}
