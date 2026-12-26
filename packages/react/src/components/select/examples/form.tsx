"use client";

import { useState } from "react";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import { Field, FieldError, FieldLabel, FieldTitle } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@throwbackui/react/select";

const roles = [
  { value: "viewer", label: "Can view" },
  { value: "editor", label: "Can edit" },
  { value: "admin", label: "Can manage everything" },
];

export default function SelectForm() {
  const [sent, setSent] = useState("");

  return (
    <Form
      className="flex w-full max-w-md flex-col items-start gap-5"
      onFormSubmit={({ email, role }) => setSent(`Invited ${email} as ${role}.`)}
    >
      <div className="grid w-full gap-4 sm:grid-cols-2">
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input required type="email" placeholder="maya@example.com" autoComplete="off" />
          <FieldError match="valueMissing">Enter an email address.</FieldError>
          <FieldError match="typeMismatch">This address isn’t complete.</FieldError>
        </Field>
        <Field name="role">
          <FieldTitle>Role</FieldTitle>
          <Select items={roles} required>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Pick a role" />
            </SelectTrigger>
            <SelectContent>
              {roles.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError match="valueMissing">Pick a role.</FieldError>
        </Field>
      </div>
      <Button type="submit">Send invite</Button>
      <p role="status" className="min-h-5 text-sm text-tb-ink-muted">
        {sent}
      </p>
    </Form>
  );
}
