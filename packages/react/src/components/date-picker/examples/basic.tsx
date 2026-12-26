import { Field } from "@base-ui/react/field";
import { DatePicker } from "@throwbackui/react/date-picker";

export default function DatePickerBasic() {
  return (
    <Field.Root className="flex w-full max-w-xs flex-col gap-1.5">
      <Field.Label className="w-fit font-medium">Due date</Field.Label>
      <DatePicker name="due" />
    </Field.Root>
  );
}
