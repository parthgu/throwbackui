"use client";

import { Checkbox } from "@throwbackui/react/checkbox";
import { Field, FieldContent, FieldDescription, FieldLabel } from "@throwbackui/react/field";

export default function CheckboxDescription() {
  return (
    <Field name="digest" orientation="horizontal" className="max-w-sm">
      <Checkbox />
      <FieldContent>
        <FieldLabel>Weekly summary</FieldLabel>
        <FieldDescription>One email every Monday with what changed in your projects.</FieldDescription>
      </FieldContent>
    </Field>
  );
}
