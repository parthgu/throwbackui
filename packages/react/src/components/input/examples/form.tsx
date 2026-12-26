"use client";

import { useState } from "react";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import { Field, FieldError, FieldLabel } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";

export default function InputForm() {
  const [email, setEmail] = useState("");

  return (
    <Form
      className="flex w-full max-w-xs flex-col items-start gap-4"
      onFormSubmit={(values) => setEmail(String(values.email))}
    >
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" required autoComplete="email" placeholder="sam@example.com" />
        <FieldError match="valueMissing">
          Enter your email address.
        </FieldError>
        <FieldError match="typeMismatch">
          Enter a full address, like sam@example.com.
        </FieldError>
      </Field>
      <Button type="submit">Join the list</Button>
      <p role="status" className="text-sm text-tb-ink-muted">
        {email ? `Done. We will write to ${email}.` : "One email a month."}
      </p>
    </Form>
  );
}
