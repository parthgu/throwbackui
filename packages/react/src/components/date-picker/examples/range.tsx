"use client";

import { Field } from "@base-ui/react/field";
import { DatePicker } from "@throwbackui/react/date-picker";

export default function DatePickerRange() {
  return (
    <Field.Root className="flex w-full max-w-sm flex-col gap-1.5">
      <Field.Label className="w-fit font-medium">Your stay</Field.Label>
      <DatePicker
        mode="range"
        name="stay"
        defaultValue={{ from: new Date(2026, 11, 28), to: new Date(2027, 0, 6) }}
      />
    </Field.Root>
  );
}
