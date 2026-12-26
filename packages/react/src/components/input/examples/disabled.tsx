import { Field, FieldDescription, FieldLabel } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";

export default function InputDisabled() {
  return (
    <Field disabled className="max-w-xs">
      <FieldLabel>Plan</FieldLabel>
      <Input defaultValue="Team, 12 seats" />
      <FieldDescription>Only the owner can change this.</FieldDescription>
    </Field>
  );
}
