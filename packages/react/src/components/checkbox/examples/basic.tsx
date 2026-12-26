"use client";

import { Checkbox } from "@throwbackui/react/checkbox";
import { Field, FieldLabel } from "@throwbackui/react/field";

export default function CheckboxBasic() {
  return (
    <Field name="remember" orientation="horizontal" className="w-fit">
      <Checkbox defaultChecked />
      <FieldLabel className="font-normal">Keep me signed in</FieldLabel>
    </Field>
  );
}
