"use client";

import { Field, FieldError, FieldGroup, FieldLabel, FieldTitle } from "@throwbackui/react/field";
import { RadioGroup, RadioGroupItem } from "@throwbackui/react/radio-group";

export default function RadioGroupStates() {
  return (
    <FieldGroup className="max-w-xs gap-8">
      <Field name="time" invalid>
        <FieldTitle>Pickup time</FieldTitle>
        <RadioGroup>
          <Field orientation="horizontal">
            <RadioGroupItem value="morning" />
            <FieldLabel className="font-normal">Morning</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="afternoon" />
            <FieldLabel className="font-normal">Afternoon</FieldLabel>
          </Field>
        </RadioGroup>
        <FieldError>Choose a time first.</FieldError>
      </Field>
      <Field name="payment">
        <FieldTitle>Payment</FieldTitle>
        <RadioGroup defaultValue="card">
          <Field orientation="horizontal">
            <RadioGroupItem value="card" />
            <FieldLabel className="font-normal">Card</FieldLabel>
          </Field>
          <Field orientation="horizontal" disabled>
            <RadioGroupItem value="invoice" />
            <FieldLabel className="font-normal">Invoice, for companies only</FieldLabel>
          </Field>
        </RadioGroup>
      </Field>
    </FieldGroup>
  );
}
