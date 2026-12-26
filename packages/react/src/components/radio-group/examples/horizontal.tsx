"use client";

import { Field, FieldLabel, FieldTitle } from "@throwbackui/react/field";
import { RadioGroup, RadioGroupItem } from "@throwbackui/react/radio-group";

const sizes = ["Small", "Medium", "Large"];

export default function RadioGroupHorizontal() {
  return (
    <Field name="size" className="w-fit">
      <FieldTitle>Size</FieldTitle>
      <RadioGroup defaultValue="Medium" className="flex flex-wrap gap-x-6">
        {sizes.map((size) => (
          <Field key={size} orientation="horizontal" className="w-fit">
            <RadioGroupItem value={size} />
            <FieldLabel className="font-normal">{size}</FieldLabel>
          </Field>
        ))}
      </RadioGroup>
    </Field>
  );
}
