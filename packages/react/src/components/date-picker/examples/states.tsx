"use client";

import { Field } from "@base-ui/react/field";
import { DatePicker } from "@throwbackui/react/date-picker";

const day = new Date(2026, 11, 25);

export default function DatePickerStates() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <Field.Root disabled className="flex flex-col gap-1.5">
        <Field.Label className="w-fit font-medium">Disabled</Field.Label>
        <DatePicker defaultValue={day} />
      </Field.Root>
      <Field.Root className="flex flex-col gap-1.5">
        <Field.Label className="w-fit font-medium">Read only</Field.Label>
        <DatePicker readOnly defaultValue={day} />
      </Field.Root>
      <Field.Root invalid className="flex flex-col gap-1.5">
        <Field.Label className="w-fit font-medium">With an error</Field.Label>
        <DatePicker defaultValue={day} />
        <Field.Error match className="text-sm text-tb-danger">
          We are closed that day.
        </Field.Error>
      </Field.Root>
    </div>
  );
}
