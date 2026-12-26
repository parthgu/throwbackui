import { Field } from "@base-ui/react/field";
import { Input } from "@throwbackui/react/input";

export default function InputFile() {
  return (
    <Field.Root className="flex w-full max-w-xs flex-col gap-1.5">
      <Field.Label className="w-fit font-medium">Receipt</Field.Label>
      <Input type="file" accept="image/*,.pdf" />
      <Field.Description className="text-sm text-tb-ink-muted">
        A photo or a PDF, up to 10 MB.
      </Field.Description>
    </Field.Root>
  );
}
