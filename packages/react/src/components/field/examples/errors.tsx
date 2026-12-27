"use client";

import { useState } from "react";
import { Field, FieldError, FieldGroup, FieldLabel } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";

export default function FieldErrors() {
  const [password, setPassword] = useState("sunshine");
  const errors = [
    password.length < 12 ? { message: "Use at least 12 characters." } : undefined,
    /\d/.test(password) ? undefined : { message: "Add a number." },
  ].filter(Boolean);

  return (
    <FieldGroup className="max-w-xs">
      <Field name="site" validationMode="onBlur">
        <FieldLabel>Website</FieldLabel>
        <Input type="url" defaultValue="https://example.com" />
        <FieldError match="typeMismatch" role="alert">
          Start the address with https://
        </FieldError>
      </Field>
      <Field data-invalid={errors.length > 0}>
        <FieldLabel htmlFor="new-password">New password</FieldLabel>
        <Input
          id="new-password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-invalid={errors.length > 0}
        />
        <FieldError errors={errors} />
      </Field>
    </FieldGroup>
  );
}
