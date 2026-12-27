"use client";

import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@throwbackui/react/alert";
import { Button } from "@throwbackui/react/button";
import { Field, FieldLabel } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";
import { CircleAlertIcon } from "lucide-react";

export default function AlertInForm() {
  const [failures, setFailures] = useState(0);

  return (
    <form
      className="grid w-full max-w-sm gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setFailures(failures + 1);
      }}
    >
      {failures > 0 && (
        // With a new key it is a new element, so it is read out again.
        <Alert key={failures} variant="destructive">
          <CircleAlertIcon aria-hidden="true" />
          <AlertTitle>You’re not signed in</AlertTitle>
          <AlertDescription>The email or the password is wrong.</AlertDescription>
        </Alert>
      )}
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" name="email" autoComplete="email" defaultValue="mina@example.com" />
      </Field>
      <Field>
        <FieldLabel>Password</FieldLabel>
        <Input type="password" name="password" autoComplete="current-password" />
      </Field>
      <Button type="submit">Sign in</Button>
    </form>
  );
}
