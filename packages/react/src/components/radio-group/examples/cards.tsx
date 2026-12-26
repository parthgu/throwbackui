"use client";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@throwbackui/react/field";
import { RadioGroup, RadioGroupItem } from "@throwbackui/react/radio-group";

export default function RadioGroupCards() {
  return (
    <Field name="shipping" className="max-w-sm">
      <FieldTitle>Shipping</FieldTitle>
      <RadioGroup defaultValue="standard" className="gap-2">
        <FieldLabel>
          <Field orientation="horizontal">
            <RadioGroupItem value="standard" />
            <FieldContent>
              <FieldTitle>Standard</FieldTitle>
              <FieldDescription>Free, in three to five days.</FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
        <FieldLabel>
          <Field orientation="horizontal">
            <RadioGroupItem value="express" />
            <FieldContent>
              <FieldTitle>Express</FieldTitle>
              <FieldDescription>$12, by the end of tomorrow.</FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
      </RadioGroup>
    </Field>
  );
}
