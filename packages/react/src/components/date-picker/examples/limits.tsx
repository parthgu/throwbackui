"use client";

import { Field } from "@base-ui/react/field";
import { DatePicker } from "@throwbackui/react/date-picker";

export default function DatePickerLimits() {
  return (
    <Field.Root validationMode="onBlur" className="flex w-full max-w-xs flex-col gap-1.5">
      <Field.Label className="w-fit font-medium">First day at work</Field.Label>
      <DatePicker
        name="start"
        defaultMonth={new Date(2027, 0)}
        disabled={[{ before: new Date(2027, 0, 4) }, { dayOfWeek: [0, 6] }]}
        messages={{ unavailable: "Pick a weekday from January 4, 2027." }}
      />
      <Field.Description className="text-sm text-tb-ink-muted">
        Any weekday from January 4, 2027.
      </Field.Description>
      <Field.Error className="text-sm text-tb-danger" />
    </Field.Root>
  );
}
