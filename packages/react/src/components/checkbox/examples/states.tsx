"use client";

import { Checkbox } from "@throwbackui/react/checkbox";
import { Field, FieldContent, FieldError, FieldGroup, FieldLabel } from "@throwbackui/react/field";

export default function CheckboxStates() {
  return (
    <FieldGroup data-slot="checkbox-group" className="max-w-xs">
      <Field orientation="horizontal">
        <Checkbox indeterminate />
        <FieldLabel className="font-normal">Some files are chosen</FieldLabel>
      </Field>
      <Field orientation="horizontal" disabled>
        <Checkbox />
        <FieldLabel className="font-normal">Not on your plan</FieldLabel>
      </Field>
      <Field orientation="horizontal" disabled>
        <Checkbox defaultChecked />
        <FieldLabel className="font-normal">Always on</FieldLabel>
      </Field>
      <Field orientation="horizontal" invalid>
        <Checkbox />
        <FieldContent>
          <FieldLabel className="font-normal">I agree to the terms</FieldLabel>
          <FieldError>Agree to the terms to go on.</FieldError>
        </FieldContent>
      </Field>
    </FieldGroup>
  );
}
