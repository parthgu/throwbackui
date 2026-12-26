import { Field, FieldDescription, FieldLabel } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";

export default function InputField() {
  return (
    <Field className="max-w-xs">
      <FieldLabel>Display name</FieldLabel>
      <Input autoComplete="nickname" placeholder="Sam" />
      <FieldDescription>Everyone in your team sees this.</FieldDescription>
    </Field>
  );
}
