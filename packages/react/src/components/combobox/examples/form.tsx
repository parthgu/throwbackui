"use client";

import { useState } from "react";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@throwbackui/react/combobox";
import { Field, FieldDescription, FieldError, FieldLabel } from "@throwbackui/react/field";

const zones = [
  { value: "America/Bogota", label: "Bogotá" },
  { value: "Africa/Cairo", label: "Cairo" },
  { value: "Europe/Lisbon", label: "Lisbon" },
  { value: "Africa/Nairobi", label: "Nairobi" },
  { value: "Asia/Seoul", label: "Seoul" },
  { value: "America/Toronto", label: "Toronto" },
];

export default function ComboboxForm() {
  const [sent, setSent] = useState("");

  return (
    <Form
      className="flex w-full max-w-xs flex-col items-start gap-5"
      onFormSubmit={({ zone }) => setSent(`Saved ${zone}.`)}
    >
      <Field name="zone">
        <FieldLabel>Time zone</FieldLabel>
        <Combobox items={zones} required>
          <ComboboxInput placeholder="Search for a city" showClear />
          <ComboboxContent>
            <ComboboxEmpty>No cities found.</ComboboxEmpty>
            <ComboboxList>
              {(zone: (typeof zones)[number]) => (
                <ComboboxItem key={zone.value} value={zone}>
                  {zone.label}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <FieldDescription>Reminders are sent in this time zone.</FieldDescription>
        <FieldError match="valueMissing">Pick a city from the list.</FieldError>
      </Field>
      <Button type="submit">Save</Button>
      <p role="status" className="min-h-5 text-sm text-tb-ink-muted">
        {sent}
      </p>
    </Form>
  );
}
