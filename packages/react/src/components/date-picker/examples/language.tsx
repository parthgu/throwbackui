"use client";

import { Field } from "@base-ui/react/field";
import { DatePicker } from "@throwbackui/react/date-picker";
import { de } from "react-day-picker/locale/de";

export default function DatePickerLanguage() {
  return (
    <Field.Root validationMode="onBlur" lang="de" className="flex w-full max-w-xs flex-col gap-1.5">
      <Field.Label className="w-fit font-medium">Liefertermin</Field.Label>
      <DatePicker
        name="delivery"
        locale={de}
        messages={{
          choose: "Datum wählen",
          invalid: "Bitte das Datum als TT.MM.JJJJ schreiben.",
          unavailable: "Dieser Tag ist nicht verfügbar.",
        }}
      />
      <Field.Error className="text-sm text-tb-danger" />
    </Field.Root>
  );
}
