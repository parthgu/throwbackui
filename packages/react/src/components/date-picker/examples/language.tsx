"use client";

import { DatePicker } from "@throwbackui/react/date-picker";
import { de } from "react-day-picker/locale/de";
import { Field, FieldError, FieldLabel } from "@throwbackui/react/field";

export default function DatePickerLanguage() {
  return (
    <Field validationMode="onBlur" lang="de" className="max-w-xs">
      <FieldLabel>Liefertermin</FieldLabel>
      <DatePicker
        name="delivery"
        locale={de}
        messages={{
          choose: "Datum wählen",
          invalid: "Bitte das Datum als TT.MM.JJJJ schreiben.",
          unavailable: "Dieser Tag ist nicht verfügbar.",
        }}
      />
      <FieldError role="alert" />
    </Field>
  );
}
