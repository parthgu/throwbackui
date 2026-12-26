"use client";

import { useState } from "react";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import { Checkbox } from "@throwbackui/react/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";
import { RadioGroup, RadioGroupItem } from "@throwbackui/react/radio-group";
import { Textarea } from "@throwbackui/react/textarea";

export default function FieldForm() {
  const [sent, setSent] = useState("");

  return (
    <Form
      aria-label="Report a problem"
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSent(`Sent “${data.get("subject")}” as ${data.get("urgency")}.`);
      }}
    >
      <FieldGroup>
        <Field name="subject">
          <FieldLabel>Subject</FieldLabel>
          <Input required placeholder="Exports stop halfway" autoComplete="off" />
          <FieldError match="valueMissing">Write a short subject.</FieldError>
        </Field>
        <Field
          name="details"
          validate={(value) => (String(value).length < 10 ? "Write at least 10 characters." : null)}
        >
          <FieldLabel>What happened?</FieldLabel>
          <Textarea />
          <FieldDescription>Say what you did and what you saw.</FieldDescription>
          <FieldError />
        </Field>
        <Field name="urgency">
          <FieldTitle>How urgent is it?</FieldTitle>
          <RadioGroup required>
            <Field orientation="horizontal">
              <RadioGroupItem value="blocking" />
              <FieldLabel className="font-normal">I can’t work</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem value="annoying" />
              <FieldLabel className="font-normal">I found a way around it</FieldLabel>
            </Field>
          </RadioGroup>
          <FieldError match="valueMissing">Choose one.</FieldError>
        </Field>
        <Field name="copy" orientation="horizontal">
          <Checkbox value="yes" defaultChecked />
          <FieldLabel className="font-normal">Email me a copy</FieldLabel>
        </Field>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <Button type="submit">Send report</Button>
          <p role="status" className="min-w-0 text-sm wrap-anywhere">
            {sent}
          </p>
        </div>
      </FieldGroup>
    </Form>
  );
}
