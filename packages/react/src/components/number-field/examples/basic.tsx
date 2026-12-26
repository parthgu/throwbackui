import { Field, FieldLabel } from "@throwbackui/react/field";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@throwbackui/react/number-field";

export default function NumberFieldBasic() {
  return (
    <Field className="w-40">
      <FieldLabel>Guests</FieldLabel>
      <NumberField defaultValue={2} min={1} max={12}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}
