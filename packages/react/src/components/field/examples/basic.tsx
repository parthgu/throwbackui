"use client";

import { Field, FieldDescription, FieldLabel } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";

export default function FieldBasic() {
  return (
    <Field name="email" className="max-w-xs">
      <FieldLabel>Email</FieldLabel>
      <Input type="email" autoComplete="email" placeholder="you@example.com" />
      <FieldDescription>We only use it to send receipts.</FieldDescription>
    </Field>
  );
}
