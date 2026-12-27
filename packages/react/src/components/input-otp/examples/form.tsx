"use client";

import { useState } from "react";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@throwbackui/react/field";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@throwbackui/react/input-otp";

export default function InputOTPForm() {
  const [wrong, setWrong] = useState(false);
  const [done, setDone] = useState(false);

  return (
    <Form
      className="flex flex-col items-start gap-5"
      onFormSubmit={({ code }) => {
        setWrong(code !== "2468");
        setDone(code === "2468");
      }}
    >
      <Field name="code" invalid={wrong}>
        <FieldLabel>PIN</FieldLabel>
        <InputOTP maxLength={4} required onChange={() => setWrong(false)}>
          <InputOTPGroup>
            {[0, 1, 2, 3].map((index) => (
              <InputOTPSlot key={index} index={index} />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <FieldDescription>In this example it is 2468.</FieldDescription>
        <FieldError match="valueMissing">Enter all 4 digits.</FieldError>
        <FieldError match="patternMismatch">Enter all 4 digits.</FieldError>
        {wrong && <FieldError role="alert">That PIN is wrong. Try again.</FieldError>}
      </Field>
      <Button type="submit">Unlock</Button>
      <p role="status" className="min-h-5 text-sm text-tb-ink-muted">
        {done && "Unlocked"}
      </p>
    </Form>
  );
}
