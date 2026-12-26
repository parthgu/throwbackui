import { InputOTP, InputOTPGroup, InputOTPSlot } from "@throwbackui/react/input-otp";

export default function InputOTPDisabled() {
  return (
    <InputOTP maxLength={4} disabled defaultValue="2468" aria-label="PIN">
      <InputOTPGroup>
        {[0, 1, 2, 3].map((index) => (
          <InputOTPSlot key={index} index={index} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}
