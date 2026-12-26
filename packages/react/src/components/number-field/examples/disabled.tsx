import { Field, FieldDescription, FieldLabel } from "@throwbackui/react/field";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@throwbackui/react/number-field";

export default function NumberFieldDisabled() {
  return (
    <Field disabled className="w-56">
      <FieldLabel>Seats</FieldLabel>
      <NumberField defaultValue={5}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription>Your plan has a fixed number of seats.</FieldDescription>
    </Field>
  );
}
