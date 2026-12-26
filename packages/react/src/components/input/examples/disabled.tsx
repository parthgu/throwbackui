import { Field } from "@base-ui/react/field";
import { Input } from "@throwbackui/react/input";

export default function InputDisabled() {
  return (
    <Field.Root disabled className="flex w-full max-w-xs flex-col gap-1.5">
      <Field.Label className="w-fit font-medium">Plan</Field.Label>
      <Input defaultValue="Team, 12 seats" />
      <Field.Description className="text-sm text-tb-ink-muted">
        Only the owner can change this.
      </Field.Description>
    </Field.Root>
  );
}
