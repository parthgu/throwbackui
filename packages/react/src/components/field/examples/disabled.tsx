"use client";

import { Checkbox } from "@throwbackui/react/checkbox";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";

export default function FieldDisabled() {
  return (
    <FieldGroup className="max-w-xs">
      <Field name="workspace" disabled>
        <FieldLabel>Workspace</FieldLabel>
        <Input defaultValue="Design team" />
        <FieldDescription>Only an owner can rename it.</FieldDescription>
      </Field>
      <Field name="public" orientation="horizontal" disabled>
        <Checkbox defaultChecked />
        <FieldLabel className="font-normal">Anyone can join</FieldLabel>
      </Field>
    </FieldGroup>
  );
}
