"use client";

import { useState } from "react";
import { Field, FieldError, FieldLabel } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";

export default function InputError() {
  const [address, setAddress] = useState("My shop");
  const wrong = !/^[a-z0-9-]+$/.test(address);

  return (
    <Field invalid={wrong} className="max-w-xs">
      <FieldLabel>Shop address</FieldLabel>
      <Input value={address} onChange={(event) => setAddress(event.target.value)} />
      <FieldError match={wrong}>
        Use lowercase letters, numbers and dashes.
      </FieldError>
    </Field>
  );
}
