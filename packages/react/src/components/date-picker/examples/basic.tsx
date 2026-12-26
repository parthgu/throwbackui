import { DatePicker } from "@throwbackui/react/date-picker";
import { Field, FieldLabel } from "@throwbackui/react/field";

export default function DatePickerBasic() {
  return (
    <Field className="max-w-xs">
      <FieldLabel>Due date</FieldLabel>
      <DatePicker name="due" />
    </Field>
  );
}
