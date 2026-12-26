"use client";

import { useState } from "react";
import { Field, FieldLabel } from "@throwbackui/react/field";
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldScrubArea,
} from "@throwbackui/react/number-field";

export default function NumberFieldScrub() {
  const [width, setWidth] = useState<number | null>(120);

  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <Field>
        <NumberField value={width} onValueChange={setWidth} min={40} max={280} className="flex flex-col gap-1.5">
          <NumberFieldScrubArea>
            <FieldLabel>Width</FieldLabel>
          </NumberFieldScrubArea>
          <NumberFieldGroup>
            <NumberFieldInput />
          </NumberFieldGroup>
        </NumberField>
      </Field>
      <div
        className="h-12 max-w-full rounded-(--tb-radius-field) border border-tb-ring bg-tb-soft"
        style={{ width: width ?? 40 }}
      />
    </div>
  );
}
