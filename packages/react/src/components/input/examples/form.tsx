"use client";

import { useState } from "react";
import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import { Input } from "@throwbackui/react/input";

export default function InputForm() {
  const [email, setEmail] = useState("");

  return (
    <Form
      className="flex w-full max-w-xs flex-col items-start gap-4"
      onFormSubmit={(values) => setEmail(String(values.email))}
    >
      <Field.Root name="email" className="flex w-full flex-col gap-1.5">
        <Field.Label className="w-fit font-medium">Email</Field.Label>
        <Input type="email" required autoComplete="email" placeholder="sam@example.com" />
        <Field.Error match="valueMissing" className="text-sm text-tb-danger">
          Enter your email address.
        </Field.Error>
        <Field.Error match="typeMismatch" className="text-sm text-tb-danger">
          Enter a full address, like sam@example.com.
        </Field.Error>
      </Field.Root>
      <Button type="submit">Join the list</Button>
      <p role="status" className="text-sm text-tb-ink-muted">
        {email ? `Done. We will write to ${email}.` : "One email a month."}
      </p>
    </Form>
  );
}
