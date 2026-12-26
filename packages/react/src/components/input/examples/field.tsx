import { Field } from "@base-ui/react/field";
import { Input } from "@throwbackui/react/input";

export default function InputField() {
  return (
    <Field.Root className="flex w-full max-w-xs flex-col gap-1.5">
      <Field.Label className="w-fit font-medium">Display name</Field.Label>
      <Input autoComplete="nickname" placeholder="Sam" />
      <Field.Description className="text-sm text-tb-ink-muted">
        Everyone in your team sees this.
      </Field.Description>
    </Field.Root>
  );
}
