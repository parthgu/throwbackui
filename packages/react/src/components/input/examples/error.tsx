"use client";

import { useState } from "react";
import { Field } from "@base-ui/react/field";
import { Input } from "@throwbackui/react/input";

export default function InputError() {
  const [address, setAddress] = useState("My shop");
  const wrong = !/^[a-z0-9-]+$/.test(address);

  return (
    <Field.Root invalid={wrong} className="flex w-full max-w-xs flex-col gap-1.5">
      <Field.Label className="w-fit font-medium">Shop address</Field.Label>
      <Input value={address} onChange={(event) => setAddress(event.target.value)} />
      <Field.Error match={wrong} className="text-sm text-tb-danger">
        Use lowercase letters, numbers and dashes.
      </Field.Error>
    </Field.Root>
  );
}
