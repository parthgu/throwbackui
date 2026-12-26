"use client";

import { useState } from "react";
import { Field, FieldLabel } from "@throwbackui/react/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@throwbackui/react/input-group";
import { EyeIcon, EyeOffIcon } from "lucide-react";

export default function InputGroupButtons() {
  const [shown, setShown] = useState(false);
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState("");

  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <Field>
        <FieldLabel>Password</FieldLabel>
        <InputGroup>
          <InputGroupInput
            type={shown ? "text" : "password"}
            defaultValue="correct horse"
            autoComplete="current-password"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon-sm"
              aria-label="Show password"
              aria-pressed={shown}
              onClick={() => setShown(!shown)}
            >
              {shown ? <EyeOffIcon /> : <EyeIcon />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel>Discount code</FieldLabel>
        <InputGroup>
          <InputGroupInput value={code} onChange={(event) => setCode(event.target.value)} placeholder="SPRING" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="sm"
              variant="secondary"
              disabled={!code.trim()}
              onClick={() => setApplied(code.trim())}
            >
              Apply
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <p role="status" className="min-h-5 text-sm text-tb-ink-muted">
          {applied && `${applied} was applied.`}
        </p>
      </Field>
    </div>
  );
}
