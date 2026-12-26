"use client";

import { useState } from "react";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import { Field, FieldDescription, FieldTitle } from "@throwbackui/react/field";
import { Slider } from "@throwbackui/react/slider";

export default function SliderForm() {
  const [saved, setSaved] = useState("");

  return (
    <Form
      className="flex w-full max-w-xs flex-col items-start gap-5"
      onFormSubmit={(values) => setSaved(`Reminds you ${values.minutes} minutes before.`)}
    >
      <Field name="minutes">
        <FieldTitle>Remind me early</FieldTitle>
        <Slider defaultValue={15} max={60} step={5} />
        <FieldDescription>Up to an hour before each meeting.</FieldDescription>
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
