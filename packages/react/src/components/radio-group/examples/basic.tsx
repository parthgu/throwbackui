"use client";

import { Field, FieldLabel, FieldTitle } from "@throwbackui/react/field";
import { RadioGroup, RadioGroupItem } from "@throwbackui/react/radio-group";

export default function RadioGroupBasic() {
  return (
    <Field name="visibility" className="w-fit">
      <FieldTitle>Who can see this?</FieldTitle>
      <RadioGroup defaultValue="team">
        <Field orientation="horizontal">
          <RadioGroupItem value="me" />
          <FieldLabel className="font-normal">Only me</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="team" />
          <FieldLabel className="font-normal">My team</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="everyone" />
          <FieldLabel className="font-normal">Anyone with the link</FieldLabel>
        </Field>
      </RadioGroup>
    </Field>
  );
}
