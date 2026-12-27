import { DatePicker } from "@throwbackui/react/date-picker";
import { Field, FieldError, FieldLabel } from "@throwbackui/react/field";

export default function DatePickerBasic() {
  return (
    <Field validationMode="onBlur" className="max-w-xs">
      <FieldLabel>Due date</FieldLabel>
      <DatePicker name="due" />
      <FieldError role="alert" />
    </Field>
  );
}
