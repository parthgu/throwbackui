"use client";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";

export default function FieldResponsive() {
  return (
    <FieldGroup className="max-w-xl">
      <Field name="display-name" orientation="responsive">
        <FieldContent>
          <FieldLabel>Display name</FieldLabel>
          <FieldDescription>Shown next to your comments.</FieldDescription>
        </FieldContent>
        <Input defaultValue="Ada Lovelace" className="@md/field-group:w-64" />
      </Field>
      <Field name="team" orientation="responsive">
        <FieldContent>
          <FieldLabel>Team</FieldLabel>
          <FieldDescription>Leave it empty if you work alone.</FieldDescription>
        </FieldContent>
        <Input className="@md/field-group:w-64" />
      </Field>
    </FieldGroup>
  );
}
