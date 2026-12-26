import { Field, FieldDescription, FieldLabel } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";

export default function InputFile() {
  return (
    <Field className="max-w-xs">
      <FieldLabel>Receipt</FieldLabel>
      <Input type="file" accept="image/*,.pdf" />
      <FieldDescription>A photo or a PDF, up to 10 MB.</FieldDescription>
    </Field>
  );
}
