"use client";

import { useState } from "react";
import { Field, FieldError, FieldLabel } from "@throwbackui/react/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@throwbackui/react/input-group";
import { AtSignIcon } from "lucide-react";

export default function InputGroupError() {
  const [name, setName] = useState("ada moreno");
  const wrong = /\s/.test(name);

  return (
    <Field invalid={wrong} className="max-w-xs">
      <FieldLabel>Username</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <AtSignIcon />
        </InputGroupAddon>
        <InputGroupInput value={name} onChange={(event) => setName(event.target.value)} />
      </InputGroup>
      <FieldError match={wrong}>Remove the spaces.</FieldError>
    </Field>
  );
}
