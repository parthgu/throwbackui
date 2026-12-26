import { Field, FieldLabel } from "@throwbackui/react/field";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@throwbackui/react/number-field";

export default function NumberFieldFormat() {
  return (
    <div className="grid w-full max-w-md gap-5 sm:grid-cols-2">
      <Field>
        <FieldLabel>Budget</FieldLabel>
        <NumberField
          defaultValue={1200}
          min={0}
          step={50}
          locale="en-US"
          format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
        >
          <NumberFieldGroup>
            <NumberFieldInput />
            <NumberFieldDecrement />
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>
      </Field>
      <Field>
        <FieldLabel>Weight</FieldLabel>
        <NumberField
          defaultValue={2.5}
          min={0}
          step={0.5}
          locale="en-US"
          format={{ style: "unit", unit: "kilogram" }}
        >
          <NumberFieldGroup>
            <NumberFieldInput />
            <NumberFieldDecrement />
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>
      </Field>
    </div>
  );
}
