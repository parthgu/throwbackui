"use client";

import { InputOTP, InputOTPGroup, InputOTPSlot } from "@throwbackui/react/input-otp";

export default function InputOTPLetters() {
  return (
    <InputOTP
      maxLength={5}
      validationType="alphanumeric"
      normalizeValue={(value) => value.toUpperCase()}
      aria-label="Invite code"
    >
      <InputOTPGroup>
        {[0, 1, 2, 3, 4].map((index) => (
          <InputOTPSlot key={index} index={index} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}
