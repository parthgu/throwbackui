import { Field, FieldDescription, FieldLabel } from "@throwbackui/react/field";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@throwbackui/react/input-otp";

export default function InputOTPBasic() {
  return (
    <Field className="w-fit">
      <FieldLabel>Code</FieldLabel>
      <InputOTP maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription>We sent it to your phone.</FieldDescription>
    </Field>
  );
}
