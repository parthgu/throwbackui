"use client";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@throwbackui/react/field";
import { RadioGroup, RadioGroupItem } from "@throwbackui/react/radio-group";

const plans = [
  { value: "solo", title: "Solo", text: "One person and up to three projects." },
  { value: "team", title: "Team", text: "Ten people, shared projects and comments." },
  { value: "company", title: "Company", text: "Talk to us to turn this on.", disabled: true },
];

export default function FieldChoiceCards() {
  return (
    <FieldSet className="max-w-sm">
      <FieldLegend variant="label">Plan</FieldLegend>
      <RadioGroup name="plan" defaultValue="team" className="gap-2">
        {plans.map(({ value, title, text, disabled }) => (
          <FieldLabel key={value}>
            <Field orientation="horizontal" disabled={disabled}>
              <FieldContent>
                <FieldTitle>{title}</FieldTitle>
                <FieldDescription>{text}</FieldDescription>
              </FieldContent>
              <RadioGroupItem value={value} />
            </Field>
          </FieldLabel>
        ))}
      </RadioGroup>
    </FieldSet>
  );
}
