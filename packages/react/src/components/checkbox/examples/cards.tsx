"use client";

import { Checkbox, CheckboxGroup } from "@throwbackui/react/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@throwbackui/react/field";

export default function CheckboxCards() {
  return (
    <Field name="extras" className="max-w-sm">
      <FieldTitle>Extras</FieldTitle>
      <CheckboxGroup defaultValue={["backup"]} className="gap-2">
        <FieldLabel>
          <Field orientation="horizontal">
            <Checkbox value="backup" />
            <FieldContent>
              <FieldTitle>Daily backup</FieldTitle>
              <FieldDescription>Kept for 30 days.</FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
        <FieldLabel>
          <Field orientation="horizontal">
            <Checkbox value="support" />
            <FieldContent>
              <FieldTitle>Phone support</FieldTitle>
              <FieldDescription>Weekdays from nine to five.</FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
      </CheckboxGroup>
    </Field>
  );
}
