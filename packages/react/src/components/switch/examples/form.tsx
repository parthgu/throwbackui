"use client";

import { useState } from "react";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import { Field, FieldContent, FieldDescription, FieldLabel } from "@throwbackui/react/field";
import { Switch } from "@throwbackui/react/switch";

export default function SwitchForm() {
  const [saved, setSaved] = useState("");

  return (
    <Form
      className="flex w-full max-w-xs flex-col items-start gap-5"
      onFormSubmit={(values) => setSaved(values.public ? "Anyone can see it." : "Only you can see it.")}
    >
      <Field name="public" orientation="horizontal">
        <FieldContent>
          <FieldLabel>Public profile</FieldLabel>
          <FieldDescription>Your name and photo, without your email.</FieldDescription>
        </FieldContent>
        <Switch />
      </Field>
      <Button type="submit" variant="secondary">
        Save
      </Button>
      <p role="status" className="min-h-5 text-sm text-tb-ink-muted">
        {saved}
      </p>
    </Form>
  );
}
